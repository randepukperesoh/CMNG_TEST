import { type NextRequest } from "next/server";

import { serverEnv } from "@/shared/config/server-env";

type ProxyRouteContext = {
  params: Promise<{
    path: string[];
  }>;
};

const ALLOWED_GET_ROUTES = [
  /^api\/v1\/organizations$/,
  /^api\/v1\/organizations\/search$/,
  /^api\/v1\/organizations\/by-building\/\d+$/,
  /^api\/v1\/organizations\/by-activity\/\d+$/,
  /^api\/v1\/organizations\/by-activity\/search$/,
  /^api\/v1\/buildings\/search_area$/,
] as const;

const SAFE_RESPONSE_HEADERS = ["content-type"] as const;

export async function proxyGetRequest(request: NextRequest, context: ProxyRouteContext) {
  const { path } = await context.params;
  const backendPath = path.join("/");

  if (!isAllowedBackendPath(backendPath)) {
    return Response.json(
      {
        error: "Backend route is not allowed",
      },
      {
        status: 404,
      },
    );
  }

  const response = await fetch(getBackendUrl(backendPath, request.nextUrl.search), {
    cache: "no-store",
    headers: getBackendHeaders(),
    method: "GET",
  });

  return new Response(response.body, {
    headers: getResponseHeaders(response),
    status: response.status,
    statusText: response.statusText,
  });
}

function isAllowedBackendPath(path: string) {
  return ALLOWED_GET_ROUTES.some((route) => route.test(path));
}

function getBackendUrl(path: string, search: string) {
  const baseUrl = `${serverEnv.API_URL.replace(/\/$/, "")}/`;
  const url = new URL(path, baseUrl);

  url.search = search;

  return url;
}

function getBackendHeaders() {
  return {
    Accept: "application/json",
    "X-API-Key": serverEnv.API_KEY,
  };
}

function getResponseHeaders(response: Response) {
  const headers = new Headers();

  for (const header of SAFE_RESPONSE_HEADERS) {
    const value = response.headers.get(header);

    if (value) {
      headers.set(header, value);
    }
  }

  return headers;
}
