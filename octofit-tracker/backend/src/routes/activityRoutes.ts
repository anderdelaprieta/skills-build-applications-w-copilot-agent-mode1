import { Router } from 'express';
import { createActivity, getActivitiesByUser } from '../controllers/activityController.js';

const router = Router();

router.post('/', createActivity);
router.get('/:userId', getActivitiesByUser);

export default router;
