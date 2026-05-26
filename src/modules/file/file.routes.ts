import { Router } from 'express';
import { authMiddleware } from '../../middleware/auth.middleware';
import { upload } from '../../config/multer';
import {
  uploadHandler,
  listHandler,
  getOneHandler,
  downloadHandler,
  updateHandler,
  deleteHandler,
} from './file.controller';

const router = Router();

router.use(authMiddleware);

router.post('/upload', upload.single('file'), uploadHandler);
router.get('/list', listHandler);
router.get('/download/:id', downloadHandler);
router.get('/:id', getOneHandler);
router.put('/update/:id', upload.single('file'), updateHandler);
router.delete('/delete/:id', deleteHandler);

export default router;
