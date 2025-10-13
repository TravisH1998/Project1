/**
 * TypeScript type definitions
 */

export interface User {
  id: number;
  email: string;
  fullName: string;
  emailVerified: boolean;
  isActive: boolean;
  createdAt: string;
  lastLogin?: string;
}

export interface Subscription {
  planType: 'free' | 'starter' | 'professional' | 'enterprise';
  status: 'active' | 'canceled' | 'past_due' | 'trialing';
  currentPeriodStart?: string;
  currentPeriodEnd?: string;
  cancelAtPeriodEnd?: boolean;
}

export interface PricingPlan {
  name: string;
  priceId: string;
  amount: number;
  features: string[];
}

export interface AITask {
  id: number;
  taskType: string;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  inputData?: any;
  outputData?: any;
  tokensUsed?: number;
  errorMessage?: string;
  createdAt: string;
  completedAt?: string;
}

export interface TaskStats {
  totalTasks: number;
  completedTasks: number;
  failedTasks: number;
  pendingTasks: number;
  totalTokensUsed: number;
}
