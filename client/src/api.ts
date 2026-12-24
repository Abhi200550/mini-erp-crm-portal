import axios from 'axios';

import { API_BASE_URL } from './config';
export { API_BASE_URL };

const api = axios.create({
  baseURL: API_BASE_URL,
});

// Request interceptor to attach JWT token if available
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default api;
