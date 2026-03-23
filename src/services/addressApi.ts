import axios from 'axios';
import { getAuthToken } from './cartApi';

const AUTH_BASE_DOMAIN = 'https://tyi-test.theyogainstitute.org';

const addressAxios = axios.create({
  baseURL: AUTH_BASE_DOMAIN,
});

addressAxios.interceptors.request.use((config) => {
  const token = getAuthToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const fetchUserAddress = async (userId: string) => {
  try {
    const response = await addressAxios.get(`/auth-api/v2/address/user/${userId}`);
    if (response.data && response.data.success) {
      return response.data.data;
    }
    return null;
  } catch (error) {
    console.error('Error fetching user address:', error);
    return null;
  }
};
