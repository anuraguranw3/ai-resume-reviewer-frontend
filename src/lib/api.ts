import axios, { isAxiosError } from "axios";


export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? "http://localhost:3000",
  timeout: 60_000, 
});

type TokenGetter = () => Promise<String | null>;
let tokenGetter: TokenGetter | null = null;

export const setTokenGetter = (fn: TokenGetter) => {
  tokenGetter = fn;
};

api.interceptors.request.use(async (config) => {
  const token = await tokenGetter?.();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export function getErrorMessage(error: unknown): string {
  if (isAxiosError(error)) {
    if (error.code === "ECONNABORTED") {
      return "The request timed out. Please try again.";
    }
    if (!error.message) {
      return "Can't reach the server. Check your connection.";
    }
    return error.response.data?.message ?? "Something went wrong. Please try again.";
  }
  return "Something went wrong. Please try again.";
}