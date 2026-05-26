import path from 'path';
import fs from 'fs';
import { File } from '../../models';
import { AppError } from '../../utils/errors';

const UPLOADS_DIR = path.join(__dirname, '../../../uploads');

export async function createFile(userId: number, file: Express.Multer.File) {
  const ext = path.extname(file.originalname);
  return File.create({
    user_id: userId,
    original_name: file.originalname,
    extension: ext,
    mime_type: file.mimetype,
    size: file.size,
    storage_name: file.filename,
  });
}

export async function listFiles(page: number, listSize: number) {
  const offset = (page - 1) * listSize;
  const { rows, count } = await File.findAndCountAll({
    limit: listSize,
    offset,
    order: [['id', 'ASC']],
  });
  return { files: rows, total: count, page, listSize };
}

export async function getFileById(id: number) {
  const file = await File.findByPk(id);
  if (!file) {
    throw new AppError('File not found', 404);
  }
  return file;
}

export async function getFilePath(id: number): Promise<{ filePath: string; originalName: string }> {
  const file = await getFileById(id);
  const filePath = path.join(UPLOADS_DIR, file.storage_name);
  if (!fs.existsSync(filePath)) {
    throw new AppError('File not found on disk', 404);
  }
  return { filePath, originalName: file.original_name };
}

export async function updateFile(id: number, newFile: Express.Multer.File) {
  const file = await getFileById(id);

  const oldPath = path.join(UPLOADS_DIR, file.storage_name);
  if (fs.existsSync(oldPath)) {
    fs.unlinkSync(oldPath);
  }

  const ext = path.extname(newFile.originalname);
  file.original_name = newFile.originalname;
  file.extension = ext;
  file.mime_type = newFile.mimetype;
  file.size = newFile.size;
  file.storage_name = newFile.filename;
  file.upload_date = new Date();
  await file.save();

  return file;
}

export async function deleteFile(id: number) {
  const file = await getFileById(id);

  const filePath = path.join(UPLOADS_DIR, file.storage_name);
  if (fs.existsSync(filePath)) {
    fs.unlinkSync(filePath);
  }

  await file.destroy();
}
