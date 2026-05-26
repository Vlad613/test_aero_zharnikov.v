import bcrypt from 'bcrypt';
import { User } from '../../models';
import { AppError } from '../../utils/errors';
import { detectIdType } from '../../utils/validators';
import { createSession } from './token.service';

const SALT_ROUNDS = 10;

export async function signup(identifier: string, password: string) {
  const idType = detectIdType(identifier);
  if (!idType) {
    throw new AppError('Invalid identifier. Must be a valid email or phone number.', 400);
  }

  const existing = await User.findOne({ where: { identifier } });
  if (existing) {
    throw new AppError('User already exists', 409);
  }

  const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);
  const user = await User.create({
    identifier,
    id_type: idType,
    password: hashedPassword,
  });

  return createSession(user.id);
}

export async function signin(identifier: string, password: string) {
  const user = await User.findOne({ where: { identifier } });
  if (!user) {
    throw new AppError('Invalid credentials', 401);
  }

  const valid = await bcrypt.compare(password, user.password);
  if (!valid) {
    throw new AppError('Invalid credentials', 401);
  }

  return createSession(user.id);
}
