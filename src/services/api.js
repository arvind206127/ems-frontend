
import axios from 'axios';

// Backend API URL (normalize trailing slashes and ensure /api suffix)
const rawApiUrl = (
  import.meta.env.VITE_API_URL ||
  'https://ems-backend-1-xbx7.onrender.com/api'
)
  .trim()
  .replace(/\/+$/, '');

const API_URL = rawApiUrl.endsWith('/api') ? rawApiUrl : `${rawApiUrl}/api`;

// Axios Instance
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true,
});

// Request Interceptor
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('ems_token');

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response Interceptor
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (
      error.response?.status === 401 &&
      !window.location.pathname.includes('/login')
    ) {
      localStorage.removeItem('ems_token');
      localStorage.removeItem('ems_user');

      window.location.href = '/login';
    }

    return Promise.reject(error);
  }
);

export default api;
