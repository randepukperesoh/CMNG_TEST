import axios, { isAxiosError, type AxiosRequestConfig } from "axios";

import { getApiRequestConfig, getBrowserApiConfig } from "./index.helpers";

const apiClient = axios.create(getBrowserApiConfig());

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
  const { data } = await apiClient.request<TResponse>(await getApiRequestConfig(config));

  return data;
}
