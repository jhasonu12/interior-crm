import axios from "axios";
import { MY_URL, API_KEY } from "../config";

// build base API url (ensure no trailing slash)
const base = (MY_URL || "http://localhost:5000").replace(/\/+$/, "");
const apiBase = base + "/api";

// Create axios instance
const axiosInstance = axios.create({
  baseURL: apiBase,
  timeout: 10000,
});

// debug log to help diagnose wrong base URLs
try { console.debug && console.debug('[crm api] baseURL ->', apiBase); } catch (e) {}

// request interceptor: attach token + optional api key
axiosInstance.interceptors.request.use(
  (config) => {
    try {
      const token = localStorage.getItem("token");
      if (token) config.headers = { ...config.headers, Authorization: `Bearer ${token}` };
      if (API_KEY) config.headers = { ...config.headers, "x-api-key": API_KEY };
    } catch (e) {
      // ignore localStorage errors in some test environments
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// response interceptor: central error handling
axiosInstance.interceptors.response.use(
  (res) => res,
  (error) => {
    // keep existing behavior: handle auth and show alerts when available
    if (error.response?.status === 401) {
      try { localStorage.removeItem('token'); } catch(e) {}
      if (window && window.location && window.location.pathname !== '/login') {
        import('sweetalert2').then(Swal => {
          Swal.default.fire({ title: 'Session Expired', text: 'Your session has expired. Please log in again.', icon: 'warning' })
            .then(()=> window.location.href = '/login');
        });
      }
    }
    // other statuses can be handled similarly if desired
    return Promise.reject(error);
  }
);

const api = {
  get: (url, params = {}, cfg = {}) => axiosInstance.get(url, { params, ...cfg }),
  post: (url, data = {}, cfg = {}) => axiosInstance.post(url, data, { ...cfg }),
  put: (url, data = {}, cfg = {}) => axiosInstance.put(url, data, { ...cfg }),
  delete: (url, cfg = {}) => axiosInstance.delete(url, { ...cfg }),
};

export default api;
