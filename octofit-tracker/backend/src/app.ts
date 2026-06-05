import express from 'express';
import statusRouter from './routes/statusRoutes.js';

const app = express();

app.use(express.json());
app.use('/', statusRouter);

export default app;
