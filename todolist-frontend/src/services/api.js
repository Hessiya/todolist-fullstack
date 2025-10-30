import axios from 'axios';

// Create axios instance with base configuration
const api = axios.create({
  baseURL: 'http://localhost:5000/api',  // Your backend URL
  headers: {
    'Content-Type': 'application/json'
  }
});

// Add request interceptor to attach token to every request
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// API functions for user authentication
export const signup = (userData) => {
  return api.post('/users/signup', userData);
};

export const login = (credentials) => {
  return api.post('/users/login', credentials);
};

// API functions for tasks
export const getTasks = () => {
  return api.get('/tasks');
};

export const getTaskById = (id) => {
  return api.get(`/tasks/${id}`);
};

export const createTask = (taskData) => {
  return api.post('/tasks', taskData);
};

export const updateTask = (id, taskData) => {
  return api.patch(`/tasks/${id}`, taskData);
};

export const deleteTask = (id) => {
  return api.delete(`/tasks/${id}`);
};

export default api;
