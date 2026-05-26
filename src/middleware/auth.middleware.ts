import { Request, Response, NextFunction } from 'express';
import { verifyAccessToken } from '../modules/auth/token.service';
import { Session } from '../models';
import { AppError } from '../utils/errors';

export async function authMiddleware(req: Request, _res: Response, next: NextFunction) {
  try {
    const header = req.headers.authorization;
    if (!header || !header.startsWith('Bearer ')) {
      throw new AppError('Authorization token is required', 401);
    }

    const token = header.split(' ')[1];
    const payload = verifyAccessToken(token);

    const session = await Session.findByPk(payload.sessionId);
    if (!session || !session.is_active) {
      throw new AppError('Session is no longer active', 401);
    }

    (req as any).userId = payload.userId;
    (req as any).sessionId = payload.sessionId;
    next();
  } catch (err: any) {
    if (err.name === 'JsonWebTokenError' || err.name === 'TokenExpiredError') {
      next(new AppError('Invalid or expired token', 401));
    } else {
      next(err);
    }
  }
}
