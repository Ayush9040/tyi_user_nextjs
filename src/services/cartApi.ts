import axios from 'axios';
import { toast } from 'react-hot-toast';

const BASE_URL = 'https://tyi-test.theyogainstitute.org/v2/ecom-api/v1/cart';

// Shared function to get token
export const getAuthToken = () => {
  if (typeof window === 'undefined') return null;
  // Prioritize accessToken as per requirements
  return localStorage.getItem('accessToken') || 
         localStorage.getItem('authorizationToken') || 
         localStorage.getItem('AuthorizationToken');
};

// Create axios instance
const cartAxios = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor for Auth and 401 handling
cartAxios.interceptors.request.use((config) => {
  const token = getAuthToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

cartAxios.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // 6. Error Handling
      toast.error('Session expired. Please login again.', { id: 'session-expired' });
      if (typeof window !== 'undefined') {
        const currentPath = window.location.pathname;
        window.location.href = `/sign-in?returnUrl=${encodeURIComponent(currentPath)}`;
      }
    }
    return Promise.reject(error);
  }
);

export interface CartItemPayload {
  productId: string;
  productVariantId?: string;
  quantity: number;
}

export interface ApiCart {
  _id: string;
  items: any[];
  total?: number;
}

export const getActiveCart = async (): Promise<ApiCart | null> => {
  const token = getAuthToken();
  if (!token) return null;

  try {
    const response = await cartAxios.get('/activeCart');
    const result = response.data;
    if (result && result.success && result.data) {
      return result.data;
    }
    return null;
  } catch (error: any) {
    // 400 = "No active cart found", 404 = not found — both mean no cart
    if (error.response?.status === 400 || error.response?.status === 404) {
      console.log('No active cart found, will create a new one.');
      return null;
    }
    throw error;
  }
};

export const createCart = async (items: CartItemPayload[]): Promise<ApiCart> => {
  const response = await cartAxios.post('', { items });
  if (response.data?.success && response.data?.data) {
    return response.data.data;
  }
  return response.data;
};

export const updateCart = async (cartId: string, items: CartItemPayload[]): Promise<ApiCart> => {
  const response = await cartAxios.put(`/${cartId}`, { items });
  if (response.data?.success && response.data?.data) {
    return response.data.data;
  }
  return response.data;
};
