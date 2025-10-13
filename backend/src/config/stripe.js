import Stripe from 'stripe';
import dotenv from 'dotenv';

dotenv.config();

/**
 * Stripe configuration
 * Handles payment processing and subscription management
 */
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: '2023-10-16',
});

export default stripe;
