import mongoose, { Schema, Document, Model } from 'mongoose';
import { IUser } from './userModel.js';

export interface IActivity extends Document {
  userId: IUser['_id'];
  activityType: string;
  duration: number;
  date: Date;
}

const activitySchema: Schema<IActivity> = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    activityType: {
      type: String,
      required: true,
      trim: true,
    },
    duration: {
      type: Number,
      required: true,
      min: 0,
    },
    date: {
      type: Date,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

const Activity: Model<IActivity> =
  mongoose.models.Activity || mongoose.model<IActivity>('Activity', activitySchema);

export default Activity;
