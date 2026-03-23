import axios from 'axios';
import { getAuthToken } from './cartApi';

const BASE_URL = 'https://tyi-test.theyogainstitute.org/v2/ecom-api/v1/payment';

const paymentAxios = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

paymentAxios.interceptors.request.use((config) => {
  const token = getAuthToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export interface PaymentCartPayload {
  cartId: string;
  notes: {
    description: string;
    addressId: string;
  };
}

export const createPaymentOrder = async (payload: PaymentCartPayload) => {
  try {
    const response = await paymentAxios.post('/cart', payload);
    return response.data;
  } catch (error) {
    console.error('Error in createPaymentOrder:', error);
    throw error;
  }
};
