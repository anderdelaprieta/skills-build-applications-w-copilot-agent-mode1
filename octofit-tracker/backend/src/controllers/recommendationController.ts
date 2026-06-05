import { Request, Response } from 'express';
import mongoose from 'mongoose';
import Activity from '../models/activityModel.js';
import User from '../models/userModel.js';

const getRecommendation = (userFitnessLevel: string, totalDuration: number, activityTypes: string[]) => {
  const activityCount = activityTypes.length;
  const hasStrength = activityTypes.some((type) => /strength|weights|resistance/i.test(type));
  const hasCardio = activityTypes.some((type) => /cardio|run|bike|cycle|swim|walk/i.test(type));

  if (totalDuration < 120) {
    return 'Do more cardio and light endurance workouts to build consistency.';
  }

  if (!hasStrength) {
    return 'Add strength training to your routine to balance your fitness.';
  }

  if (totalDuration >= 120 && totalDuration < 300) {
    return 'Keep up the cardio and introduce more strength training.';
  }

  if (userFitnessLevel === 'beginner') {
    return 'Focus on consistent moderate workouts and recovery.';
  }

  return 'Increase strength training and include recovery sessions for long-term progress.';
};

export const getRecommendationForUser = async (req: Request, res: Response) => {
  const { userId } = req.params;

  if (!mongoose.isValidObjectId(userId)) {
    return res.status(400).json({ error: 'A valid userId is required' });
  }

  try {
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    const activities = await Activity.find({ userId });
    if (activities.length === 0) {
      return res.json({ recommendation: 'Start with light cardio sessions and mobility work.' });
    }

    const totalDuration = activities.reduce((sum, activity) => sum + activity.duration, 0);
    const activityTypes = activities.map((activity) => activity.activityType);
    const recommendation = getRecommendation(user.fitnessLevel, totalDuration, activityTypes);

    return res.json({ recommendation, totalDuration, activityCount: activities.length });
  } catch (error) {
    return res.status(500).json({ error: 'Failed to generate recommendation' });
  }
};
