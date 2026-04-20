// =============================================================================
// Vouch — API client
// Thin wrapper around fetch for communicating with vouch-backend.
// Attaches Authorization header automatically when a token is provided.
// Throws VouchApiError on non-2xx responses so callers can handle gracefully.
// =============================================================================

import type {
  ApiError,
  LoginPayload,
  LoginResponse,
  MeResponse,
  SignupPayload,
} from '@/types';

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3001';

/**
 * Typed error thrown when the backend returns a non-2xx response.
 * Consumers should catch this and map to user-facing messages.
 */
export class VouchApiError extends Error {
  constructor(
    public readonly status: number,
    public readonly code: string,
    message: string,
    public readonly details?: ApiError['details'],
  ) {
    super(message);
    this.name = 'VouchApiError';
  }
}

/**
 * Core request helper. All API calls go through this function.
 */
async function request<T>(
  path: string,
  options: RequestInit & { token?: string } = {},
): Promise<T> {
  const { token, ...fetchOptions } = options;

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(fetchOptions.headers as Record<string, string>),
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const res = await fetch(`${API_URL}${path}`, {
    ...fetchOptions,
    headers,
  });

  let body: unknown;
  try {
    body = await res.json();
  } catch {
    body = null;
  }

  if (!res.ok) {
    const err = body as ApiError;
    throw new VouchApiError(
      res.status,
      err?.code ?? 'UNKNOWN',
      err?.error ?? 'An unexpected error occurred',
      err?.details,
    );
  }

  return body as T;
}

// =============================================================================
// Auth endpoints
// =============================================================================

export const authApi = {
  signup: (payload: SignupPayload) =>
    request<{ message: string; streamer: MeResponse['streamer'] }>('/auth/signup', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  login: (payload: LoginPayload) =>
    request<LoginResponse>('/auth/login', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  me: (token: string) =>
    request<MeResponse>('/auth/me', { token }),

  logout: (token: string) =>
    request<{ message: string }>('/auth/logout', {
      method: 'POST',
      token,
    }),
};