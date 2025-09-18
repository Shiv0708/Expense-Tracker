import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000'; // Change if your backend runs elsewhere

// Create an axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
});

// Attach JWT token to requests if available
api.interceptors.request.use(config => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;