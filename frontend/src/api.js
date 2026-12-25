import axios from 'axios';

// The backend address comes from the VITE_API_URL environment variable.
// If it is not set, we fall back to the local development server.
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

// A shared axios instance. Every request made with `api` automatically
// starts with `${API_URL}/api`, so pages only need to write e.g. '/assignments'.
const api = axios.create({
  baseURL: `${API_URL}/api`
});

export default api;
