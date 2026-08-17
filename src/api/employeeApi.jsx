// src/api/employeeApi.js
import axios from 'axios';

const API_BASE = 'http://172.17.133.83:8000/api';

const api = axios.create({
  baseURL: API_BASE,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const employeeApi = {
  // List all employees
  list: () => api.get('/employees/'),

  // Get single employee by id (query param)
  getOne: (id) => api.get('/employees/', { params: { id } }),

  // Create
  create: (data) => api.post('/employees/', data),

  // Update
  update: (id, data) => api.put('/employees/', data, { params: { id } }),

  // Delete
  delete: (id) => api.delete('/employees/', { params: { id } }),
};