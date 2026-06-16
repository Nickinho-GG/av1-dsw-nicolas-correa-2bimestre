import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:3001',
});

export const snackService = {
  getAll: () => api.get('/snacks'),
  getById: (id) => api.get(`/snacks/${id}`),
  create: (data) => api.post('/snacks', data),
  update: (id, data) => api.put(`/snacks/${id}`, data),
  delete: (id) => api.delete(`/snacks/${id}`),
  getByCategory: (categoria) => api.get(`/snacks/category/${categoria}`),
  search: (nome) => api.get(`/snacks/search/${nome}`),
};

export default api;
