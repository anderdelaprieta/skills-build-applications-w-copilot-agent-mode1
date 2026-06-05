import mongoose from 'mongoose';
import app from './app.js';

const PORT = process.env.PORT ?? '4000';
const MONGO_URI = process.env.MONGO_URI ?? 'mongodb://localhost:27017/octofit';

mongoose.set('strictQuery', false);

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log('Connected to MongoDB');
    app.listen(Number(PORT), () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((error: Error) => {
    console.error('MongoDB connection error:', error);
    process.exit(1);
  });
