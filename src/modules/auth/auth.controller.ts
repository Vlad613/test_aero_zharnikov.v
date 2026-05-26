import { Request, Response, NextFunction } from 'express';
import { signup, signin } from './auth.service';
import { refreshTokens, invalidateSession } from './token.service';
import { AppError } from '../../utils/errors';

export async function signupHandler(req: Request, res: Response, next: NextFunction) {
  try {
    const { id, password } = req.body;
    if (!id || !password) {
      throw new AppError('id and password are required', 400);
    }
    const tokens = await signup(id, password);
    res.status(201).json(tokens);
  } catch (err) {
    next(err);
  }
}

export async function signinHandler(req: Request, res: Response, next: NextFunction) {
  try {
    const { id, password } = req.body;
    if (!id || !password) {
      throw new AppError('id and password are required', 400);
    }
    const tokens = await signin(id, password);
    res.json(tokens);
  } catch (err) {
    next(err);
  }
}

export async function refreshHandler(req: Request, res: Response, next: NextFunction) {
  try {
    const { refreshToken } = req.body;
    if (!refreshToken) {
      throw new AppError('refreshToken is required', 400);
    }
    const tokens = await refreshTokens(refreshToken);
    res.json(tokens);
  } catch (err) {
    next(err);
  }
}

export async function infoHandler(req: Request, res: Response, _next: NextFunction) {
  res.json({ id: (req as any).userId });
}

export async function logoutHandler(req: Request, res: Response, next: NextFunction) {
  try {
    await invalidateSession((req as any).sessionId);
    res.json({ message: 'Logged out successfully' });
  } catch (err) {
    next(err);
  }
}
