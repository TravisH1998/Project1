import express from 'express';
import authRoutes from './auth.js';
import subscriptionRoutes from './subscription.js';
import aiRoutes from './ai.js';

const router = express.Router();

/**
 * API routes configuration
 */

// Health check endpoint
router.get('/health', (req, res) => {
  res.json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || 'development'
  });
});

// API documentation endpoint
router.get('/', (req, res) => {
  res.json({
    message: 'AI-Powered SaaS API',
    version: '1.0.0',
    endpoints: {
      auth: {
        register: 'POST /api/auth/register',
        login: 'POST /api/auth/login',
        profile: 'GET /api/auth/me',
        updateProfile: 'PUT /api/auth/profile'
      },
      subscription: {
        plans: 'GET /api/subscription/plans',
        current: 'GET /api/subscription',
        checkout: 'POST /api/subscription/checkout',
        cancel: 'POST /api/subscription/cancel',
        webhook: 'POST /api/subscription/webhook'
      },
      ai: {
        createTask: 'POST /api/ai/tasks',
        getTasks: 'GET /api/ai/tasks',
        getTask: 'GET /api/ai/tasks/:id',
        getStats: 'GET /api/ai/stats'
      }
    }
  });
});

// Mount route modules
router.use('/auth', authRoutes);
router.use('/subscription', subscriptionRoutes);
router.use('/ai', aiRoutes);

export default router;
