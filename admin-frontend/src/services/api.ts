import axios from 'axios';

const API_URL = 'http://localhost:3000';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authAPI = {
  login: (username: string, password: string) =>
    api.post('/auth/login', { username, password }),
  register: (username: string, email: string, password: string) =>
    api.post('/auth/register', { username, email, password }),
};

export const usersAPI = {
  getAll: () => api.get('/users'),
  getOne: (id: string) => api.get(`/users/${id}`),
  create: (data: any) => api.post('/users', data),
  update: (id: string, data: any) => api.patch(`/users/${id}`, data),
  delete: (id: string) => api.delete(`/users/${id}`),
};

export const charactersAPI = {
  getAll: () => api.get('/characters'),
  getByUserId: (userId: string) => api.get(`/characters?userId=${userId}`),
  getOne: (id: string) => api.get(`/characters/${id}`),
  create: (data: any) => api.post('/characters', data),
  update: (id: string, data: any) => api.patch(`/characters/${id}`, data),
  delete: (id: string) => api.delete(`/characters/${id}`),
};

export const itemsAPI = {
  getAll: () => api.get('/items'),
  getOne: (id: string) => api.get(`/items/${id}`),
  create: (data: any) => api.post('/items', data),
  update: (id: string, data: any) => api.patch(`/items/${id}`, data),
  delete: (id: string) => api.delete(`/items/${id}`),
};

export const inventoryAPI = {
  getByCharacterId: (characterId: string) =>
    api.get(`/inventory/character/${characterId}`),
  addItem: (characterId: string, data: any) =>
    api.post(`/inventory/character/${characterId}/items`, data),
  updateItem: (characterId: string, itemId: string, data: any) =>
    api.patch(`/inventory/character/${characterId}/items/${itemId}`, data),
  removeItem: (characterId: string, itemId: string) =>
    api.delete(`/inventory/character/${characterId}/items/${itemId}`),
};

export default api;
