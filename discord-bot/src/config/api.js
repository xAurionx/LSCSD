import axios from 'axios';
import dotenv from 'dotenv';

dotenv.config();

const API_BASE_URL = process.env.API_BASE_URL || 'http://localhost:5241/api';

// Cliente Axios configurado
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

// Interceptor para agregar token si existe
apiClient.interceptors.request.use(
  (config) => {
    if (process.env.API_KEY) {
      config.headers.Authorization = `Bearer ${process.env.API_KEY}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Interceptor para manejar errores
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);

// API Methods
export const api = {
  // Usuarios
  users: {
    getByDiscordId: (discordId) => apiClient.get(`/users/discord/${discordId}`),
    getById: (id) => apiClient.get(`/users/${id}`),
    getAll: () => apiClient.get('/users'),
    update: (id, data) => apiClient.put(`/users/${id}`, data),
  },

  // Personajes
  characters: {
    getByUserId: (userId) => apiClient.get(`/characters/user/${userId}`),
    getById: (id) => apiClient.get(`/characters/${id}`),
    getAll: () => apiClient.get('/characters'),
  },

  // Reportes
  reports: {
    create: (data) => apiClient.post('/reports', data),
    getById: (id) => apiClient.get(`/reports/${id}`),
    getAll: () => apiClient.get('/reports'),
    update: (id, data) => apiClient.put(`/reports/${id}`, data),
  },

  // Noticias
  news: {
    getLatest: (count = 5) => apiClient.get(`/news?limit=${count}`),
    getById: (id) => apiClient.get(`/news/${id}`),
    create: (data) => apiClient.post('/news', data),
  },

  // Armas perdidas
  lostWeapons: {
    create: (data) => apiClient.post('/lostweapons', data),
    getAll: () => apiClient.get('/lostweapons'),
    getById: (id) => apiClient.get(`/lostweapons/${id}`),
  },

  // Licencias de armas
  firearmLicenses: {
    getByCharacterId: (characterId) => apiClient.get(`/firearmLicenses/character/${characterId}`),
    getAll: () => apiClient.get('/firearmLicenses'),
    create: (data) => apiClient.post('/firearmLicenses', data),
  },

  // Formularios dinámicos
  forms: {
    getAll: (query) => apiClient.get('/dynamicforms', { params: query }),
    getById: (id) => apiClient.get(`/dynamicforms/${id}`),
    submit: (data) => apiClient.post('/dynamicforms/submit', data),
    getSubmissions: (formId) => apiClient.get(`/dynamicforms/${formId}/submissions`),
    getDashboardStats: () => apiClient.get('/dynamicforms/dashboard/statistics'),
  },
};

export default api;
