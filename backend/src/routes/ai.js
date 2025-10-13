import express from 'express';
import {
  createTask,
  getTask,
  getTasks,
  getStats
} from '../controllers/aiController.js';
import { authenticate } from '../middleware/auth.js';
import { requireActiveSubscription } from '../middleware/subscription.js';
import { validateAITask } from '../middleware/validation.js';

const router = express.Router();

/**
 * AI automation routes
 * All routes require authentication and active subscription
 */

router.use(authenticate);
router.use(requireActiveSubscription);

router.post('/tasks', validateAITask, createTask);
router.get('/tasks', getTasks);
router.get('/tasks/:id', getTask);
router.get('/stats', getStats);

export default router;
