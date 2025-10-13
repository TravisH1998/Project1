import stripe from '../config/stripe.js';
import Subscription from '../models/Subscription.js';
import { asyncHandler } from '../middleware/errorHandler.js';

/**
 * Subscription controller
 * Handles Stripe billing and subscription management
 */

// Pricing configuration
const PRICING_PLANS = {
  starter: {
    name: 'Starter',
    priceId: process.env.STRIPE_STARTER_PRICE_ID || 'price_starter',
    amount: 2900, // $29.00
    features: ['100 AI tasks/month', '5,000 tokens/task', 'Email support']
  },
  professional: {
    name: 'Professional',
    priceId: process.env.STRIPE_PRO_PRICE_ID || 'price_professional',
    amount: 9900, // $99.00
    features: ['1,000 AI tasks/month', '20,000 tokens/task', 'Priority support', 'API access']
  },
  enterprise: {
    name: 'Enterprise',
    priceId: process.env.STRIPE_ENTERPRISE_PRICE_ID || 'price_enterprise',
    amount: 29900, // $299.00
    features: ['Unlimited AI tasks', 'Unlimited tokens', 'Dedicated support', 'Custom integrations']
  }
};

/**
 * Get available pricing plans
 * GET /api/subscription/plans
 */
export const getPlans = asyncHandler(async (req, res) => {
  res.json({
    plans: PRICING_PLANS
  });
});

/**
 * Get user's current subscription
 * GET /api/subscription
 */
export const getSubscription = asyncHandler(async (req, res) => {
  const subscription = await Subscription.findByUserId(req.user.id);

  if (!subscription) {
    return res.json({
      subscription: {
        planType: 'free',
        status: 'active',
        message: 'You are on the free plan'
      }
    });
  }

  res.json({
    subscription: {
      planType: subscription.plan_type,
      status: subscription.status,
      currentPeriodStart: subscription.current_period_start,
      currentPeriodEnd: subscription.current_period_end,
      cancelAtPeriodEnd: subscription.cancel_at_period_end
    }
  });
});

/**
 * Create checkout session for subscription
 * POST /api/subscription/checkout
 */
export const createCheckoutSession = asyncHandler(async (req, res) => {
  const { planType } = req.body;

  if (!PRICING_PLANS[planType]) {
    return res.status(400).json({
      error: 'Invalid plan',
      message: 'Please select a valid subscription plan'
    });
  }

  const plan = PRICING_PLANS[planType];

  // Get or create Stripe customer
  let subscription = await Subscription.findByUserId(req.user.id);
  let customerId = subscription?.stripe_customer_id;

  if (!customerId) {
    const customer = await stripe.customers.create({
      email: req.user.email,
      metadata: {
        userId: req.user.id.toString()
      }
    });
    customerId = customer.id;
  }

  // Create checkout session
  const session = await stripe.checkout.sessions.create({
    customer: customerId,
    mode: 'subscription',
    payment_method_types: ['card'],
    line_items: [
      {
        price: plan.priceId,
        quantity: 1
      }
    ],
    success_url: `${process.env.FRONTEND_URL}/dashboard?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${process.env.FRONTEND_URL}/pricing`,
    metadata: {
      userId: req.user.id.toString(),
      planType
    }
  });

  res.json({
    sessionId: session.id,
    url: session.url
  });
});

/**
 * Handle Stripe webhook events
 * POST /api/subscription/webhook
 */
export const handleWebhook = asyncHandler(async (req, res) => {
  const sig = req.headers['stripe-signature'];
  let event;

  try {
    event = stripe.webhooks.constructEvent(
      req.body,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET
    );
  } catch (err) {
    console.error('Webhook signature verification failed:', err.message);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  // Handle different event types
  switch (event.type) {
    case 'checkout.session.completed':
      await handleCheckoutCompleted(event.data.object);
      break;
    
    case 'customer.subscription.updated':
      await handleSubscriptionUpdated(event.data.object);
      break;
    
    case 'customer.subscription.deleted':
      await handleSubscriptionDeleted(event.data.object);
      break;

    case 'invoice.payment_failed':
      await handlePaymentFailed(event.data.object);
      break;

    default:
      console.log(`Unhandled event type: ${event.type}`);
  }

  res.json({ received: true });
});

/**
 * Cancel subscription
 * POST /api/subscription/cancel
 */
export const cancelSubscription = asyncHandler(async (req, res) => {
  const subscription = await Subscription.findByUserId(req.user.id);

  if (!subscription || !subscription.stripe_subscription_id) {
    return res.status(404).json({
      error: 'No active subscription',
      message: 'You do not have an active subscription to cancel'
    });
  }

  // Cancel at period end in Stripe
  await stripe.subscriptions.update(subscription.stripe_subscription_id, {
    cancel_at_period_end: true
  });

  // Update in database
  await Subscription.cancelAtPeriodEnd(req.user.id);

  res.json({
    message: 'Subscription will be canceled at the end of the billing period',
    subscription: {
      cancelAtPeriodEnd: true,
      currentPeriodEnd: subscription.current_period_end
    }
  });
});

// Helper functions for webhook handlers

async function handleCheckoutCompleted(session) {
  const userId = parseInt(session.metadata.userId);
  const planType = session.metadata.planType;

  const subscription = await stripe.subscriptions.retrieve(session.subscription);

  await Subscription.upsert({
    userId,
    stripeCustomerId: session.customer,
    stripeSubscriptionId: session.subscription,
    planType,
    status: subscription.status,
    currentPeriodStart: new Date(subscription.current_period_start * 1000),
    currentPeriodEnd: new Date(subscription.current_period_end * 1000),
    cancelAtPeriodEnd: false
  });
}

async function handleSubscriptionUpdated(subscription) {
  const existingSubscription = await Subscription.findByStripeCustomerId(subscription.customer);
  
  if (existingSubscription) {
    await Subscription.upsert({
      userId: existingSubscription.user_id,
      stripeCustomerId: subscription.customer,
      stripeSubscriptionId: subscription.id,
      planType: existingSubscription.plan_type,
      status: subscription.status,
      currentPeriodStart: new Date(subscription.current_period_start * 1000),
      currentPeriodEnd: new Date(subscription.current_period_end * 1000),
      cancelAtPeriodEnd: subscription.cancel_at_period_end
    });
  }
}

async function handleSubscriptionDeleted(subscription) {
  const existingSubscription = await Subscription.findByStripeCustomerId(subscription.customer);
  
  if (existingSubscription) {
    await Subscription.updateStatus(existingSubscription.user_id, 'canceled');
  }
}

async function handlePaymentFailed(invoice) {
  const existingSubscription = await Subscription.findByStripeCustomerId(invoice.customer);
  
  if (existingSubscription) {
    await Subscription.updateStatus(existingSubscription.user_id, 'past_due');
  }
}
