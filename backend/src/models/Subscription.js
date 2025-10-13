import { query } from '../config/database.js';

/**
 * Subscription model - Handles subscription-related database operations
 */
class Subscription {
  /**
   * Create or update subscription
   * @param {Object} subscriptionData - Subscription data
   * @returns {Promise<Object>} Subscription object
   */
  static async upsert({
    userId,
    stripeCustomerId,
    stripeSubscriptionId,
    planType,
    status,
    currentPeriodStart,
    currentPeriodEnd,
    cancelAtPeriodEnd = false
  }) {
    const result = await query(
      `INSERT INTO subscriptions 
       (user_id, stripe_customer_id, stripe_subscription_id, plan_type, status, 
        current_period_start, current_period_end, cancel_at_period_end)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
       ON CONFLICT (user_id) 
       DO UPDATE SET
         stripe_customer_id = EXCLUDED.stripe_customer_id,
         stripe_subscription_id = EXCLUDED.stripe_subscription_id,
         plan_type = EXCLUDED.plan_type,
         status = EXCLUDED.status,
         current_period_start = EXCLUDED.current_period_start,
         current_period_end = EXCLUDED.current_period_end,
         cancel_at_period_end = EXCLUDED.cancel_at_period_end,
         updated_at = CURRENT_TIMESTAMP
       RETURNING *`,
      [userId, stripeCustomerId, stripeSubscriptionId, planType, status, 
       currentPeriodStart, currentPeriodEnd, cancelAtPeriodEnd]
    );

    return result.rows[0];
  }

  /**
   * Find subscription by user ID
   * @param {number} userId - User ID
   * @returns {Promise<Object|null>} Subscription object or null
   */
  static async findByUserId(userId) {
    const result = await query(
      'SELECT * FROM subscriptions WHERE user_id = $1',
      [userId]
    );

    return result.rows[0] || null;
  }

  /**
   * Find subscription by Stripe customer ID
   * @param {string} stripeCustomerId - Stripe customer ID
   * @returns {Promise<Object|null>} Subscription object or null
   */
  static async findByStripeCustomerId(stripeCustomerId) {
    const result = await query(
      'SELECT * FROM subscriptions WHERE stripe_customer_id = $1',
      [stripeCustomerId]
    );

    return result.rows[0] || null;
  }

  /**
   * Update subscription status
   * @param {number} userId - User ID
   * @param {string} status - New status
   * @returns {Promise<Object>} Updated subscription object
   */
  static async updateStatus(userId, status) {
    const result = await query(
      `UPDATE subscriptions 
       SET status = $1, updated_at = CURRENT_TIMESTAMP 
       WHERE user_id = $2 
       RETURNING *`,
      [status, userId]
    );

    return result.rows[0];
  }

  /**
   * Cancel subscription at period end
   * @param {number} userId - User ID
   * @returns {Promise<Object>} Updated subscription object
   */
  static async cancelAtPeriodEnd(userId) {
    const result = await query(
      `UPDATE subscriptions 
       SET cancel_at_period_end = TRUE, updated_at = CURRENT_TIMESTAMP 
       WHERE user_id = $1 
       RETURNING *`,
      [userId]
    );

    return result.rows[0];
  }

  /**
   * Get active subscriptions count by plan type
   * @returns {Promise<Array>} Array of plan counts
   */
  static async getActivePlanCounts() {
    const result = await query(
      `SELECT plan_type, COUNT(*) as count 
       FROM subscriptions 
       WHERE status = 'active' 
       GROUP BY plan_type`
    );

    return result.rows;
  }
}

export default Subscription;
