import express from 'express';
import statusRouter from './routes/statusRoutes.js';
import userRouter from './routes/userRoutes.js';
import activityRouter from './routes/activityRoutes.js';

const app = express();

app.use(express.json());
app.use('/', statusRouter);
app.use('/users', userRouter);
app.use('/activities', activityRouter);

export default app;
