import { Request, Response } from 'express';
import User from '../models/userModel.js';

const fitnessLevels = ['beginner', 'intermediate', 'advanced'] as const;

type FitnessLevel = (typeof fitnessLevels)[number];

const isFitnessLevel = (value: unknown): value is FitnessLevel =>
  typeof value === 'string' && fitnessLevels.includes(value as FitnessLevel);

export const createUser = async (req: Request, res: Response) => {
  const { name, age, fitnessLevel } = req.body;

  if (typeof name !== 'string' || name.trim().length === 0) {
    return res.status(400).json({ error: 'Name is required' });
  }

  if (typeof age !== 'number' || Number.isNaN(age) || age < 0) {
    return res.status(400).json({ error: 'Age must be a non-negative number' });
  }

  if (!isFitnessLevel(fitnessLevel)) {
    return res.status(400).json({ error: 'Fitness level must be beginner, intermediate, or advanced' });
  }

  try {
    const user = new User({
      name: name.trim(),
      age,
      fitnessLevel,
    });

    const createdUser = await user.save();
    return res.status(201).json(createdUser);
  } catch (error) {
    return res.status(500).json({ error: 'Failed to create user' });
  }
};

export const getUsers = async (_req: Request, res: Response) => {
  try {
    const users = await User.find().sort({ createdAt: -1 });
    return res.json(users);
  } catch (error) {
    return res.status(500).json({ error: 'Failed to retrieve users' });
  }
};
