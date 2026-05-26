import jwt, { SignOptions } from 'jsonwebtoken';
import crypto from 'crypto';
import { v4 as uuidv4 } from 'uuid';
import { Session } from '../../models';
import { AppError } from '../../utils/errors';

const JWT_SECRET = process.env.JWT_SECRET || 'default-secret';
const JWT_EXPIRES_IN = (process.env.JWT_EXPIRES_IN || '10m') as StringValue;

type StringValue = jwt.SignOptions extends { expiresIn?: infer T } ? Exclude<T, number | undefined> : string;

interface TokenPayload {
  userId: number;
  sessionId: number;
}

function hashToken(token: string): string {
  return crypto.createHash('sha256').update(token).digest('hex');
}

function generateAccessToken(payload: TokenPayload): string {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
}

function generateRefreshToken(): string {
  return uuidv4();
}

export function verifyAccessToken(token: string): TokenPayload {
  return jwt.verify(token, JWT_SECRET) as TokenPayload;
}

export async function createSession(userId: number) {
  const refreshToken = generateRefreshToken();
  const session = await Session.create({
    user_id: userId,
    refresh_token: hashToken(refreshToken),
  });

  const accessToken = generateAccessToken({
    userId,
    sessionId: session.id,
  });

  return { accessToken, refreshToken };
}

export async function refreshTokens(refreshToken: string) {
  const hash = hashToken(refreshToken);
  const session = await Session.findOne({
    where: { refresh_token: hash, is_active: true },
  });

  if (!session) {
    throw new AppError('Invalid or expired refresh token', 401);
  }

  const newRefreshToken = generateRefreshToken();
  session.refresh_token = hashToken(newRefreshToken);
  await session.save();

  const accessToken = generateAccessToken({
    userId: session.user_id,
    sessionId: session.id,
  });

  return { accessToken, refreshToken: newRefreshToken };
}

export async function invalidateSession(sessionId: number) {
  const session = await Session.findByPk(sessionId);
  if (session) {
    session.is_active = false;
    await session.save();
  }
}
