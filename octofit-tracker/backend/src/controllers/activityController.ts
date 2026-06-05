import { Request, Response } from 'express';
import mongoose from 'mongoose';
import Activity from '../models/activityModel.js';
import User from '../models/userModel.js';

export const createActivity = async (req: Request, res: Response) => {
  const { userId, activityType, duration, date } = req.body;

  if (typeof userId !== 'string' || !mongoose.isValidObjectId(userId)) {
    return res.status(400).json({ error: 'A valid userId is required' });
  }

  if (typeof activityType !== 'string' || activityType.trim().length === 0) {
    return res.status(400).json({ error: 'activityType is required' });
  }

  if (typeof duration !== 'number' || Number.isNaN(duration) || duration < 0) {
    return res.status(400).json({ error: 'duration must be a non-negative number' });
  }

  const activityDate = new Date(date);
  if (Number.isNaN(activityDate.getTime())) {
    return res.status(400).json({ error: 'date must be a valid date string' });
  }

  try {
    const existingUser = await User.findById(userId);
    if (!existingUser) {
      return res.status(404).json({ error: 'User not found' });
    }

    const activity = new Activity({
      userId,
      activityType: activityType.trim(),
      duration,
      date: activityDate,
    });

    const savedActivity = await activity.save();
    return res.status(201).json(savedActivity);
  } catch (error) {
    return res.status(500).json({ error: 'Failed to create activity' });
  }
};

export const getActivitiesByUser = async (req: Request, res: Response) => {
  const { userId } = req.params;

  if (!mongoose.isValidObjectId(userId)) {
    return res.status(400).json({ error: 'A valid userId is required' });
  }

  try {
    const activities = await Activity.find({ userId }).sort({ date: -1 });
    return res.json(activities);
  } catch (error) {
    return res.status(500).json({ error: 'Failed to retrieve activities' });
  }
};
