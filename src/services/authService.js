
import api from './api';

const authService = {
  // Register User
  register: async (data) => {
    const response = await api.post('/auth/register', data);
    return response.data;
  },

  // Login User
  login: async (data) => {
    const response = await api.post('/auth/login', data);
    return response.data;
  },

  // Get Logged-in User
  getMe: async () => {
    const response = await api.get('/auth/me');
    return response.data;
  },

  // Logout User
  logout: async () => {
    const response = await api.post('/auth/logout');

    localStorage.removeItem('ems_token');
    localStorage.removeItem('ems_user');

    return response.data;
  },
};

export default authService;
