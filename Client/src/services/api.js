import axios from 'axios';
import { toast } from 'react-hot-toast';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
});

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const message = error.response?.data?.message || 'Something went wrong. Please try again.';
    
    // Don't show toast for chat errors as we handle them locally with retry buttons
    const isChatRequest = error.config.url.includes('/chat');
    
    if (!isChatRequest) {
      toast.error(message, {
        id: 'api-error', // Prevent multiple toasts for the same error
        duration: 4000,
        style: {
          background: '#fff',
          color: '#ef4444',
          fontWeight: '500',
          borderRadius: '12px',
          boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
        },
      });
    }
    
    return Promise.reject(error);
  }
);

export const getProducts = () => api.get('/inventory/products');
export const getCategories = () => api.get('/inventory/categories');
export const getInventorySummary = () => api.get('/inventory/summary');
export const sendChatMessage = (message) => api.post('/chat', { message });

export default api;

