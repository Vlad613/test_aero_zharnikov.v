import { Request, Response, NextFunction } from 'express';
import { createFile, listFiles, getFileById, getFilePath, updateFile, deleteFile } from './file.service';
import { AppError } from '../../utils/errors';

export async function uploadHandler(req: Request, res: Response, next: NextFunction) {
  try {
    if (!req.file) {
      throw new AppError('File is required', 400);
    }
    const file = await createFile((req as any).userId, req.file);
    res.status(201).json(file);
  } catch (err) {
    next(err);
  }
}

export async function listHandler(req: Request, res: Response, next: NextFunction) {
  try {
    const page = Math.max(1, Number(req.query.page) || 1);
    const listSize = Math.max(1, Number(req.query.list_size) || 10);
    const result = await listFiles(page, listSize);
    res.json(result);
  } catch (err) {
    next(err);
  }
}

export async function getOneHandler(req: Request, res: Response, next: NextFunction) {
  try {
    const file = await getFileById(Number(req.params.id));
    res.json(file);
  } catch (err) {
    next(err);
  }
}

export async function downloadHandler(req: Request, res: Response, next: NextFunction) {
  try {
    const { filePath, originalName } = await getFilePath(Number(req.params.id));
    res.download(filePath, originalName);
  } catch (err) {
    next(err);
  }
}

export async function updateHandler(req: Request, res: Response, next: NextFunction) {
  try {
    if (!req.file) {
      throw new AppError('File is required', 400);
    }
    const file = await updateFile(Number(req.params.id), req.file);
    res.json(file);
  } catch (err) {
    next(err);
  }
}

export async function deleteHandler(req: Request, res: Response, next: NextFunction) {
  try {
    await deleteFile(Number(req.params.id));
    res.json({ message: 'File deleted successfully' });
  } catch (err) {
    next(err);
  }
}
