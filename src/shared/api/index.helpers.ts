import type { AxiosRequestConfig } from "axios";

import { env } from "@/shared/config/env";

const JSON_HEADERS = {
  Accept: "application/json",
  "Content-Type": "application/json",
} as const;

const API_CLIENT_TIMEOUT = 30_000;

export function getBrowserApiConfig() {
  return {
    baseURL: env.NEXT_PUBLIC_API_URL,
    headers: JSON_HEADERS,
    timeout: API_CLIENT_TIMEOUT,
  };
}

export async function getApiRequestConfig(config: AxiosRequestConfig) {
  if (typeof window !== "undefined") {
    return config;
  }

  const { serverEnv } = await import("@/shared/config/server-env");

  return {
    ...config,
    baseURL: serverEnv.API_URL,
    headers: {
      ...JSON_HEADERS,
      ...config.headers,
      "X-API-Key": serverEnv.API_KEY,
    },
  };
}
