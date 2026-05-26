import express from 'express';
import cors from 'cors';
import authRoutes from './modules/auth/auth.routes';
import fileRoutes from './modules/file/file.routes';
import { errorMiddleware } from './middleware/error.middleware';

const app = express();

app.use(cors());
app.use(express.json());

app.use('/', authRoutes);
app.use('/file', fileRoutes);

app.use(errorMiddleware);

export default app;
