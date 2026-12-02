import { env } from '@/shared/config/env';

import { ApiError, type ProblemDetails } from '@/shared/api/http/apiError';

import { getAccessToken } from '@/shared/auth/authSession';

import { emitUnauthorized } from '@/shared/auth/authEvents';

export type BodyType<T> = T;

export type ErrorType<T> = ApiError & {
  problem?: T;
};

interface RequestOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';

  params?: Record<string, string | number | boolean | null | undefined>;

  body?: unknown;

  headers?: HeadersInit;

  signal?: AbortSignal;

  responseType?: string;
}

function buildUrl(path: string, params?: RequestOptions['params']): string {
  const url = new URL(path, `${env.apiUrl}/`);

  if (!params) {
    return url.toString();
  }

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null) {
      url.searchParams.set(key, String(value));
    }
  });

  return url.toString();
}

async function readResponse(response: Response): Promise<unknown> {
  if (response.status === 204 || response.status === 205) {
    return undefined;
  }

  const contentType = response.headers.get('content-type');

  if (
    contentType?.includes('application/json') ||
    contentType?.includes('application/problem+json')
  ) {
    return response.json();
  }

  return response.text();
}

export async function apiClient<T>(path: string, options: RequestOptions): Promise<T> {
  const url = buildUrl(path, options.params);

  const headers = new Headers(options.headers);

  const accessToken = getAccessToken();

  if (accessToken) {
    headers.set('Authorization', `Bearer ${accessToken}`);
  }

  if (options.body !== undefined && !(options.body instanceof FormData)) {
    headers.set('Content-Type', 'application/json');
  }

  headers.set('Accept', 'application/json');

  const response = await fetch(url, {
    method: options.method ?? 'GET',

    headers,

    body:
      options.body === undefined
        ? undefined
        : options.body instanceof FormData
          ? options.body
          : typeof options.body === 'string'
            ? options.body
            : JSON.stringify(options.body),

    signal: options.signal,
  });

  const data = await readResponse(response);

  if (response.status === 401 && accessToken) {
    emitUnauthorized();
  }

  if (!response.ok) {
    const problem =
      typeof data === 'object' && data !== null ? (data as ProblemDetails) : undefined;

    let fallbackMessage = `La solicitud falló con estado ${response.status}.`;

    if (response.status === 401) {
      fallbackMessage = 'Tu sesión expiró. Inicia sesión nuevamente.';
    }

    if (response.status === 403) {
      fallbackMessage = 'No tienes permisos para realizar esta acción.';
    }

    const message = problem?.detail ?? problem?.title ?? fallbackMessage;

    throw new ApiError(response.status, message, problem);
  }

  return {
    data,
    status: response.status,
    headers: response.headers,
  } as T;
}
