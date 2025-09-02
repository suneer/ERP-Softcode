import axios from "axios";

const baseURL = import.meta.env.VITE_API_BASE_URL || "/erp/api";

const api = axios.create({ baseURL });

// Always attach Tenant/Branch headers
api.interceptors.request.use((config) => {
  config.headers = config.headers || {};
  config.headers.Tenant = "admin";
  config.headers.Branch = "1";
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
