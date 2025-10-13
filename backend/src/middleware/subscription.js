import Subscription from '../models/Subscription.js';

/**
 * Subscription-based access control middleware
 * Checks if user has required subscription tier
 */

// Plan limits configuration
const PLAN_LIMITS = {
  free: {
    aiTasksPerMonth: 10,
    maxTokensPerTask: 1000
  },
  starter: {
    aiTasksPerMonth: 100,
    maxTokensPerTask: 5000
  },
  professional: {
    aiTasksPerMonth: 1000,
    maxTokensPerTask: 20000
  },
  enterprise: {
    aiTasksPerMonth: -1, // Unlimited
    maxTokensPerTask: -1  // Unlimited
  }
};

/**
 * Check if user has active subscription
 */
export const requireActiveSubscription = async (req, res, next) => {
  try {
    const userId = req.user.id;
    
    const subscription = await Subscription.findByUserId(userId);
    
    if (!subscription) {
      // Create default free subscription
      await Subscription.upsert({
        userId,
        stripeCustomerId: null,
        stripeSubscriptionId: null,
        planType: 'free',
        status: 'active',
        currentPeriodStart: new Date(),
        currentPeriodEnd: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000) // 1 year
      });
      
      req.user.subscription = { planType: 'free', status: 'active' };
    } else {
      req.user.subscription = subscription;
    }

    // Check if subscription is active
    if (req.user.subscription.status !== 'active' && req.user.subscription.status !== 'trialing') {
      return res.status(403).json({
        error: 'Subscription required',
        message: 'Your subscription is not active. Please update your billing information.'
      });
    }

    next();
  } catch (error) {
    console.error('Subscription check error:', error);
    return res.status(500).json({
      error: 'Server error',
      message: 'Failed to verify subscription'
    });
  }
};

/**
 * Check if user's plan allows the requested action
 * @param {string} minPlan - Minimum required plan tier
 */
export const requirePlan = (minPlan) => {
  const planHierarchy = ['free', 'starter', 'professional', 'enterprise'];
  
  return async (req, res, next) => {
    const userPlan = req.user.subscription?.planType || 'free';
    const userPlanIndex = planHierarchy.indexOf(userPlan);
    const minPlanIndex = planHierarchy.indexOf(minPlan);

    if (userPlanIndex < minPlanIndex) {
      return res.status(403).json({
        error: 'Upgrade required',
        message: `This feature requires ${minPlan} plan or higher. Your current plan: ${userPlan}`,
        currentPlan: userPlan,
        requiredPlan: minPlan
      });
    }

    next();
  };
};

/**
 * Get plan limits for user
 */
export const getPlanLimits = (planType) => {
  return PLAN_LIMITS[planType] || PLAN_LIMITS.free;
};
