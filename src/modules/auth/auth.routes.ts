import { Router } from 'express';
import { signupHandler, signinHandler, refreshHandler, infoHandler, logoutHandler } from './auth.controller';
import { authMiddleware } from '../../middleware/auth.middleware';

const router = Router();

router.post('/signup', signupHandler);
router.post('/signin', signinHandler);
router.post('/signin/new_token', refreshHandler);
router.get('/info', authMiddleware, infoHandler);
router.get('/logout', authMiddleware, logoutHandler);

export default router;
