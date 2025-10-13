/**
 * Request validation middleware
 * Validates incoming request data
 */

/**
 * Validate email format
 * @param {string} email - Email to validate
 * @returns {boolean} True if valid
 */
const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

/**
 * Validate password strength
 * @param {string} password - Password to validate
 * @returns {boolean} True if valid
 */
const isStrongPassword = (password) => {
  // At least 8 characters, 1 uppercase, 1 lowercase, 1 number
  return password.length >= 8 && 
         /[A-Z]/.test(password) && 
         /[a-z]/.test(password) && 
         /[0-9]/.test(password);
};

/**
 * Validate user registration data
 */
export const validateRegistration = (req, res, next) => {
  const { email, password, fullName } = req.body;

  const errors = [];

  if (!email || !isValidEmail(email)) {
    errors.push('Valid email is required');
  }

  if (!password || !isStrongPassword(password)) {
    errors.push('Password must be at least 8 characters with uppercase, lowercase, and number');
  }

  if (!fullName || fullName.trim().length < 2) {
    errors.push('Full name is required (minimum 2 characters)');
  }

  if (errors.length > 0) {
    return res.status(400).json({ 
      error: 'Validation failed',
      details: errors 
    });
  }

  next();
};

/**
 * Validate login data
 */
export const validateLogin = (req, res, next) => {
  const { email, password } = req.body;

  const errors = [];

  if (!email || !isValidEmail(email)) {
    errors.push('Valid email is required');
  }

  if (!password) {
    errors.push('Password is required');
  }

  if (errors.length > 0) {
    return res.status(400).json({ 
      error: 'Validation failed',
      details: errors 
    });
  }

  next();
};

/**
 * Validate AI task creation
 */
export const validateAITask = (req, res, next) => {
  const { taskType, inputData } = req.body;

  const errors = [];
  const validTaskTypes = ['content_generation', 'data_analysis', 'text_summarization', 'code_generation'];

  if (!taskType || !validTaskTypes.includes(taskType)) {
    errors.push(`Task type must be one of: ${validTaskTypes.join(', ')}`);
  }

  if (!inputData || typeof inputData !== 'object') {
    errors.push('Input data must be a valid object');
  }

  if (errors.length > 0) {
    return res.status(400).json({ 
      error: 'Validation failed',
      details: errors 
    });
  }

  next();
};
