// Support either VITE_API_URL or VITE_API_BASE_URL; default to localhost backend for dev
const MY_URL = import.meta.env.VITE_API_URL || import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';
const API_KEY = import.meta.env.VITE_API_KEY || '';

export { MY_URL, API_KEY };
