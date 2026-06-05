import { Router } from 'express';
import { getRecommendationForUser } from '../controllers/recommendationController.js';

const router = Router();

router.get('/:userId', getRecommendationForUser);

export default router;
