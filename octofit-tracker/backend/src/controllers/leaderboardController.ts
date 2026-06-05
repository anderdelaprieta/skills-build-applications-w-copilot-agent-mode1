import { Request, Response } from 'express';
import Activity from '../models/activityModel.js';

export const getLeaderboard = async (_req: Request, res: Response) => {
  try {
    const leaderboard = await Activity.aggregate([
      {
        $group: {
          _id: '$userId',
          totalDuration: { $sum: '$duration' },
          activityCount: { $sum: 1 },
        },
      },
      { $sort: { totalDuration: -1 } },
      {
        $lookup: {
          from: 'users',
          localField: '_id',
          foreignField: '_id',
          as: 'user',
        },
      },
      { $unwind: '$user' },
      {
        $project: {
          _id: 0,
          userId: '$_id',
          totalDuration: 1,
          activityCount: 1,
          name: '$user.name',
          age: '$user.age',
          fitnessLevel: '$user.fitnessLevel',
        },
      },
    ]);

    return res.json(leaderboard);
  } catch (error) {
    return res.status(500).json({ error: 'Failed to retrieve leaderboard' });
  }
};
