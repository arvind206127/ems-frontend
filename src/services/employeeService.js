import api from './api';

const employeeService = {
  getAll: (params) => api.get('/employees', { params }),
  getMyProfile: () => api.get('/employees/me'),
  updateMyProfile: (data) => api.put('/employees/me', data),
  getById: (id) => api.get(`/employees/${id}`),
  create: (data) => api.post('/employees', data),
  update: (id, data) => api.put(`/employees/${id}`, data),
  delete: (id) => api.delete(`/employees/${id}`),
};

export default employeeService;
