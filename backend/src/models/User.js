import { query } from '../config/database.js';
import bcrypt from 'bcryptjs';

/**
 * User model - Handles all user-related database operations
 */
class User {
  /**
   * Create a new user
   * @param {Object} userData - User data object
   * @returns {Promise<Object>} Created user object (without password)
   */
  static async create({ email, password, fullName }) {
    const passwordHash = await bcrypt.hash(password, 10);
    
    const result = await query(
      `INSERT INTO users (email, password_hash, full_name) 
       VALUES ($1, $2, $3) 
       RETURNING id, email, full_name, created_at, email_verified, is_active`,
      [email, passwordHash, fullName]
    );
    
    return result.rows[0];
  }

  /**
   * Find user by email
   * @param {string} email - User email
   * @returns {Promise<Object|null>} User object or null
   */
  static async findByEmail(email) {
    const result = await query(
      'SELECT * FROM users WHERE email = $1',
      [email]
    );
    
    return result.rows[0] || null;
  }

  /**
   * Find user by ID
   * @param {number} id - User ID
   * @returns {Promise<Object|null>} User object or null
   */
  static async findById(id) {
    const result = await query(
      'SELECT id, email, full_name, created_at, updated_at, email_verified, is_active, last_login FROM users WHERE id = $1',
      [id]
    );
    
    return result.rows[0] || null;
  }

  /**
   * Verify user password
   * @param {string} plainPassword - Plain text password
   * @param {string} hashedPassword - Hashed password from database
   * @returns {Promise<boolean>} True if password matches
   */
  static async verifyPassword(plainPassword, hashedPassword) {
    return bcrypt.compare(plainPassword, hashedPassword);
  }

  /**
   * Update user last login timestamp
   * @param {number} userId - User ID
   * @returns {Promise<void>}
   */
  static async updateLastLogin(userId) {
    await query(
      'UPDATE users SET last_login = CURRENT_TIMESTAMP WHERE id = $1',
      [userId]
    );
  }

  /**
   * Update user email verification status
   * @param {number} userId - User ID
   * @returns {Promise<void>}
   */
  static async verifyEmail(userId) {
    await query(
      'UPDATE users SET email_verified = TRUE WHERE id = $1',
      [userId]
    );
  }

  /**
   * Update user profile
   * @param {number} userId - User ID
   * @param {Object} updates - Fields to update
   * @returns {Promise<Object>} Updated user object
   */
  static async update(userId, updates) {
    const allowedFields = ['full_name', 'email'];
    const updateFields = [];
    const values = [];
    let paramCount = 1;

    for (const [key, value] of Object.entries(updates)) {
      if (allowedFields.includes(key)) {
        updateFields.push(`${key} = $${paramCount}`);
        values.push(value);
        paramCount++;
      }
    }

    if (updateFields.length === 0) {
      throw new Error('No valid fields to update');
    }

    values.push(userId);
    const result = await query(
      `UPDATE users SET ${updateFields.join(', ')} 
       WHERE id = $${paramCount} 
       RETURNING id, email, full_name, created_at, updated_at, email_verified, is_active`,
      values
    );

    return result.rows[0];
  }

  /**
   * Deactivate user account
   * @param {number} userId - User ID
   * @returns {Promise<void>}
   */
  static async deactivate(userId) {
    await query(
      'UPDATE users SET is_active = FALSE WHERE id = $1',
      [userId]
    );
  }
}

export default User;
