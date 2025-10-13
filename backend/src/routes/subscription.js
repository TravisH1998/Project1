import express from 'express';
import {
  getPlans,
  getSubscription,
  createCheckoutSession,
  handleWebhook,
  cancelSubscription
} from '../controllers/subscriptionController.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

/**
 * Subscription routes
 */

// Public routes
router.get('/plans', getPlans);
router.post('/webhook', express.raw({ type: 'application/json' }), handleWebhook);

// Protected routes
router.get('/', authenticate, getSubscription);
router.post('/checkout', authenticate, createCheckoutSession);
router.post('/cancel', authenticate, cancelSubscription);

export default router;
