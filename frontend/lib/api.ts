import axios from 'axios';

/**
 * API client configuration
 * Handles all HTTP requests to the backend API
 */

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Add authentication token to requests
 */
api.interceptors.request.use((config) => {
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});

/**
 * Handle response errors
 */
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Unauthorized - clear token and redirect to login
      if (typeof window !== 'undefined') {
        localStorage.removeItem('token');
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

export default api;

/**
 * Authentication API calls
 */
export const authApi = {
  register: (data: { email: string; password: string; fullName: string }) =>
    api.post('/auth/register', data),
  
  login: (data: { email: string; password: string }) =>
    api.post('/auth/login', data),
  
  getProfile: () =>
    api.get('/auth/me'),
  
  updateProfile: (data: { fullName: string }) =>
    api.put('/auth/profile', data),
};

/**
 * Subscription API calls
 */
export const subscriptionApi = {
  getPlans: () =>
    api.get('/subscription/plans'),
  
  getSubscription: () =>
    api.get('/subscription'),
  
  createCheckout: (planType: string) =>
    api.post('/subscription/checkout', { planType }),
  
  cancelSubscription: () =>
    api.post('/subscription/cancel'),
};

/**
 * AI Tasks API calls
 */
export const aiApi = {
  createTask: (data: { taskType: string; inputData: any }) =>
    api.post('/ai/tasks', data),
  
  getTasks: (params?: { limit?: number; offset?: number }) =>
    api.get('/ai/tasks', { params }),
  
  getTask: (id: string) =>
    api.get(`/ai/tasks/${id}`),
  
  getStats: () =>
    api.get('/ai/stats'),
};
