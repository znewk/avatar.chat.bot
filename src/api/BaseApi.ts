// src/api/BaseApi.ts
import axios from "axios";
import { toast } from "react-toastify";
import { store } from "../store/store";

export const instance = axios.create({
  baseURL: import.meta.env.VITE_IDENTITY_API_URL || "http://195.12.114.103/gateway",
  timeout: 60_000 * 30,
  headers: { "Content-Type": "application/json", Accept: "application/json" },
  withCredentials: true,
});

instance.interceptors.request.use((config) => {
  const token = store.userStore.user.token;
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

instance.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error?.response?.status === 401) {
      toast("Время сессии истекло. Войдите в систему.", { type: "warning" });
      await store.userStore.logout();
    }
    return Promise.reject(error); // <— ключевая фиксация
  }
);
