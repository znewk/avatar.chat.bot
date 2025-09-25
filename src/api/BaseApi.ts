import axios from "axios";

export const instance = axios.create({
  baseURL: import.meta.env.VITE_IDENTITY_API_URL || "http://195.12.114.103/gateway",
  timeout: 60_000 * 30,
  headers: { "Content-Type": "application/json", Accept: "application/json" },
  // withCredentials убран, чтобы не слать куки
});

instance.interceptors.response.use(
  (response) => response,
  (error) => Promise.reject(error)
);
