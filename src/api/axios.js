import axios from "axios";

const API_BASE = "http://localhost:5000/api";

// Safe fallback for browser mode
const safeStore =
  window.electronStore ?? {
    get: async () => null,
    set: async () => null,
    delete: async () => null,
  };

async function getToken() {
  return safeStore.get("authToken");
}

async function getRefreshToken() {
  return safeStore.get("refreshToken");
}

async function setToken(t) {
  return safeStore.set("authToken", t);
}

async function clearTokens() {
  await safeStore.delete("authToken");
  await safeStore.delete("refreshToken");
}

const axiosInstance = axios.create({
  baseURL: API_BASE,
});

// add Authorization token
axiosInstance.interceptors.request.use(async (config) => {
  const token = await getToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export default axiosInstance;
export { getToken, getRefreshToken, setToken, clearTokens };
