import openai from '../config/openai.js';
import AITask from '../models/AITask.js';
import { asyncHandler } from '../middleware/errorHandler.js';
import { getPlanLimits } from '../middleware/subscription.js';

/**
 * AI Controller
 * Handles AI-powered automation tasks
 */

/**
 * Create and process AI task
 * POST /api/ai/tasks
 */
export const createTask = asyncHandler(async (req, res) => {
  const { taskType, inputData } = req.body;
  const userId = req.user.id;

  // Get user's plan limits
  const planType = req.user.subscription?.planType || 'free';
  const limits = getPlanLimits(planType);

  // Check if user has exceeded monthly limit (simplified check)
  const stats = await AITask.getStats(userId);
  const currentMonth = new Date().getMonth();
  
  // This is a simplified check - in production, you'd want to track monthly usage more precisely
  if (limits.aiTasksPerMonth !== -1 && stats.total_tasks >= limits.aiTasksPerMonth) {
    return res.status(429).json({
      error: 'Limit exceeded',
      message: `You have reached your monthly limit of ${limits.aiTasksPerMonth} AI tasks. Please upgrade your plan.`,
      currentUsage: stats.total_tasks,
      limit: limits.aiTasksPerMonth
    });
  }

  // Create task in database
  const task = await AITask.create({
    userId,
    taskType,
    inputData,
    status: 'processing'
  });

  // Process task asynchronously
  processAITask(task.id, taskType, inputData, limits.maxTokensPerTask)
    .catch(error => {
      console.error('Error processing AI task:', error);
      AITask.update(task.id, {
        status: 'failed',
        errorMessage: error.message
      });
    });

  res.status(202).json({
    message: 'Task created and processing',
    task: {
      id: task.id,
      taskType: task.task_type,
      status: task.status,
      createdAt: task.created_at
    }
  });
});

/**
 * Get task by ID
 * GET /api/ai/tasks/:id
 */
export const getTask = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const userId = req.user.id;

  const task = await AITask.findById(id);

  if (!task) {
    return res.status(404).json({
      error: 'Task not found',
      message: 'The requested task does not exist'
    });
  }

  // Ensure user owns the task
  if (task.user_id !== userId) {
    return res.status(403).json({
      error: 'Access denied',
      message: 'You do not have permission to access this task'
    });
  }

  res.json({
    task: {
      id: task.id,
      taskType: task.task_type,
      status: task.status,
      inputData: task.input_data,
      outputData: task.output_data,
      tokensUsed: task.tokens_used,
      errorMessage: task.error_message,
      createdAt: task.created_at,
      completedAt: task.completed_at
    }
  });
});

/**
 * Get user's tasks
 * GET /api/ai/tasks
 */
export const getTasks = asyncHandler(async (req, res) => {
  const userId = req.user.id;
  const limit = parseInt(req.query.limit) || 20;
  const offset = parseInt(req.query.offset) || 0;

  const tasks = await AITask.findByUserId(userId, limit, offset);

  res.json({
    tasks: tasks.map(task => ({
      id: task.id,
      taskType: task.task_type,
      status: task.status,
      tokensUsed: task.tokens_used,
      createdAt: task.created_at,
      completedAt: task.completed_at
    })),
    pagination: {
      limit,
      offset,
      total: tasks.length
    }
  });
});

/**
 * Get task statistics
 * GET /api/ai/stats
 */
export const getStats = asyncHandler(async (req, res) => {
  const userId = req.user.id;
  const stats = await AITask.getStats(userId);

  res.json({
    stats: {
      totalTasks: parseInt(stats.total_tasks) || 0,
      completedTasks: parseInt(stats.completed_tasks) || 0,
      failedTasks: parseInt(stats.failed_tasks) || 0,
      pendingTasks: parseInt(stats.pending_tasks) || 0,
      totalTokensUsed: parseInt(stats.total_tokens_used) || 0
    }
  });
});

/**
 * Process AI task using OpenAI
 * @param {number} taskId - Task ID
 * @param {string} taskType - Type of task
 * @param {Object} inputData - Input data
 * @param {number} maxTokens - Maximum tokens allowed
 */
async function processAITask(taskId, taskType, inputData, maxTokens) {
  try {
    let result;
    let tokensUsed = 0;

    switch (taskType) {
      case 'content_generation':
        result = await generateContent(inputData, maxTokens);
        tokensUsed = result.tokensUsed;
        break;

      case 'text_summarization':
        result = await summarizeText(inputData, maxTokens);
        tokensUsed = result.tokensUsed;
        break;

      case 'data_analysis':
        result = await analyzeData(inputData, maxTokens);
        tokensUsed = result.tokensUsed;
        break;

      case 'code_generation':
        result = await generateCode(inputData, maxTokens);
        tokensUsed = result.tokensUsed;
        break;

      default:
        throw new Error('Unsupported task type');
    }

    await AITask.update(taskId, {
      status: 'completed',
      outputData: result.output,
      tokensUsed
    });

  } catch (error) {
    await AITask.update(taskId, {
      status: 'failed',
      errorMessage: error.message
    });
    throw error;
  }
}

/**
 * Generate content using OpenAI
 */
async function generateContent(inputData, maxTokens) {
  const { prompt, temperature = 0.7 } = inputData;

  const completion = await openai.chat.completions.create({
    model: 'gpt-3.5-turbo',
    messages: [
      {
        role: 'system',
        content: 'You are a helpful assistant that generates high-quality content.'
      },
      {
        role: 'user',
        content: prompt
      }
    ],
    temperature,
    max_tokens: Math.min(maxTokens, 2000)
  });

  return {
    output: {
      content: completion.choices[0].message.content,
      model: completion.model
    },
    tokensUsed: completion.usage.total_tokens
  };
}

/**
 * Summarize text using OpenAI
 */
async function summarizeText(inputData, maxTokens) {
  const { text, length = 'medium' } = inputData;

  const lengthInstructions = {
    short: 'Provide a brief 2-3 sentence summary.',
    medium: 'Provide a comprehensive paragraph summary.',
    long: 'Provide a detailed summary with key points.'
  };

  const completion = await openai.chat.completions.create({
    model: 'gpt-3.5-turbo',
    messages: [
      {
        role: 'system',
        content: `You are a text summarization expert. ${lengthInstructions[length]}`
      },
      {
        role: 'user',
        content: `Summarize the following text:\n\n${text}`
      }
    ],
    temperature: 0.5,
    max_tokens: Math.min(maxTokens, 1000)
  });

  return {
    output: {
      summary: completion.choices[0].message.content,
      originalLength: text.length,
      model: completion.model
    },
    tokensUsed: completion.usage.total_tokens
  };
}

/**
 * Analyze data using OpenAI
 */
async function analyzeData(inputData, maxTokens) {
  const { data, analysisType = 'general' } = inputData;

  const completion = await openai.chat.completions.create({
    model: 'gpt-3.5-turbo',
    messages: [
      {
        role: 'system',
        content: 'You are a data analysis expert. Provide insights and patterns from the given data.'
      },
      {
        role: 'user',
        content: `Analyze this data and provide ${analysisType} insights:\n\n${JSON.stringify(data, null, 2)}`
      }
    ],
    temperature: 0.3,
    max_tokens: Math.min(maxTokens, 2000)
  });

  return {
    output: {
      analysis: completion.choices[0].message.content,
      model: completion.model
    },
    tokensUsed: completion.usage.total_tokens
  };
}

/**
 * Generate code using OpenAI
 */
async function generateCode(inputData, maxTokens) {
  const { description, language = 'javascript' } = inputData;

  const completion = await openai.chat.completions.create({
    model: 'gpt-3.5-turbo',
    messages: [
      {
        role: 'system',
        content: `You are an expert ${language} developer. Generate clean, well-commented code.`
      },
      {
        role: 'user',
        content: `Write ${language} code for: ${description}`
      }
    ],
    temperature: 0.2,
    max_tokens: Math.min(maxTokens, 2000)
  });

  return {
    output: {
      code: completion.choices[0].message.content,
      language,
      model: completion.model
    },
    tokensUsed: completion.usage.total_tokens
  };
}
