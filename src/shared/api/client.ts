import axios, { isAxiosError, type AxiosRequestConfig } from "axios";

import { env } from "@/shared/config/env";

export const apiClient = axios.create({
  baseURL: env.NEXT_PUBLIC_API_URL,
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
  timeout: 30_000,
});

apiClient.interceptors.response.use(
  (response) => response,
  (error: unknown) => {
    if (isAxiosError(error)) {
      return Promise.reject(error);
    }

    return Promise.reject(new Error("Unexpected API client error"));
  },
);

export async function apiRequest<TResponse>(config: AxiosRequestConfig) {
  const { data } = await apiClient.request<TResponse>(config);

  return data;
}
