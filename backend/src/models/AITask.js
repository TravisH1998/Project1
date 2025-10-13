import { query } from '../config/database.js';

/**
 * AITask model - Handles AI task database operations
 */
class AITask {
  /**
   * Create a new AI task
   * @param {Object} taskData - Task data
   * @returns {Promise<Object>} Created task object
   */
  static async create({ userId, taskType, inputData, status = 'pending' }) {
    const result = await query(
      `INSERT INTO ai_tasks (user_id, task_type, input_data, status)
       VALUES ($1, $2, $3, $4)
       RETURNING *`,
      [userId, taskType, JSON.stringify(inputData), status]
    );

    return result.rows[0];
  }

  /**
   * Find task by ID
   * @param {number} taskId - Task ID
   * @returns {Promise<Object|null>} Task object or null
   */
  static async findById(taskId) {
    const result = await query(
      'SELECT * FROM ai_tasks WHERE id = $1',
      [taskId]
    );

    return result.rows[0] || null;
  }

  /**
   * Get user tasks with pagination
   * @param {number} userId - User ID
   * @param {number} limit - Number of results
   * @param {number} offset - Offset for pagination
   * @returns {Promise<Array>} Array of task objects
   */
  static async findByUserId(userId, limit = 20, offset = 0) {
    const result = await query(
      `SELECT * FROM ai_tasks 
       WHERE user_id = $1 
       ORDER BY created_at DESC 
       LIMIT $2 OFFSET $3`,
      [userId, limit, offset]
    );

    return result.rows;
  }

  /**
   * Update task status and output
   * @param {number} taskId - Task ID
   * @param {Object} updates - Updates object
   * @returns {Promise<Object>} Updated task object
   */
  static async update(taskId, updates) {
    const { status, outputData, tokensUsed, errorMessage } = updates;
    
    const result = await query(
      `UPDATE ai_tasks 
       SET status = COALESCE($1, status),
           output_data = COALESCE($2, output_data),
           tokens_used = COALESCE($3, tokens_used),
           error_message = COALESCE($4, error_message),
           completed_at = CASE WHEN $1 IN ('completed', 'failed') THEN CURRENT_TIMESTAMP ELSE completed_at END
       WHERE id = $5
       RETURNING *`,
      [
        status,
        outputData ? JSON.stringify(outputData) : null,
        tokensUsed,
        errorMessage,
        taskId
      ]
    );

    return result.rows[0];
  }

  /**
   * Get task statistics for user
   * @param {number} userId - User ID
   * @returns {Promise<Object>} Task statistics
   */
  static async getStats(userId) {
    const result = await query(
      `SELECT 
         COUNT(*) as total_tasks,
         SUM(CASE WHEN status = 'completed' THEN 1 ELSE 0 END) as completed_tasks,
         SUM(CASE WHEN status = 'failed' THEN 1 ELSE 0 END) as failed_tasks,
         SUM(CASE WHEN status = 'pending' THEN 1 ELSE 0 END) as pending_tasks,
         SUM(tokens_used) as total_tokens_used
       FROM ai_tasks 
       WHERE user_id = $1`,
      [userId]
    );

    return result.rows[0];
  }

  /**
   * Delete old completed tasks
   * @param {number} daysOld - Days old threshold
   * @returns {Promise<number>} Number of deleted tasks
   */
  static async deleteOldTasks(daysOld = 90) {
    const result = await query(
      `DELETE FROM ai_tasks 
       WHERE status IN ('completed', 'failed') 
       AND created_at < CURRENT_TIMESTAMP - INTERVAL '${daysOld} days'
       RETURNING id`
    );

    return result.rowCount;
  }
}

export default AITask;
