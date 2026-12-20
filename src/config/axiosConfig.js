import axios from "axios";

/**
 * Dev: always use "/" so Vite proxies /api to the backend (works on mobile LAN IP).
 * Prod: VITE_API_URL points at the deployed API.
 */
const rawApiUrl = import.meta.env.VITE_API_URL;
const API_URL = import.meta.env.DEV
  ? "/"
  : rawApiUrl === undefined || rawApiUrl === "" || rawApiUrl === "/"
    ? "/"
    : String(rawApiUrl).replace(/\/$/, "");

const axiosInstance = axios.create({
  baseURL: API_URL,
  withCredentials: true,
});

const AUTH_TOKEN_KEY = "authToken";

axiosInstance.interceptors.request.use((config) => {
  try {
    const token = localStorage.getItem(AUTH_TOKEN_KEY);
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  } catch {
    /* ignore */
  }
  return config;
});

export { AUTH_TOKEN_KEY };
export default axiosInstance;