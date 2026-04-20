// =============================================================================
// Vouch — Shared TypeScript types
// Consumed by the API client, auth store, and all components.
// =============================================================================

export interface User {
  id: string;
  email: string;
}

export interface Streamer {
  id: string;
  displayName: string;
  slug: string;
  tier: 'unverified' | 'verified' | 'premium';
  status: 'pending' | 'active' | 'suspended' | 'banned';
  bio: string | null;
  avatarUrl: string | null;
  walletAddress: string | null;
  walletVerifiedAt: string | null;
  createdAt: string;
}

export interface AuthState {
  user: User | null;
  streamer: Streamer | null;
  accessToken: string | null;
  isLoading: boolean;
  isAuthenticated: boolean;
}

export interface ApiError {
  error: string;
  code: string;
  details?: { path: string; message: string }[];
}

export interface SignupPayload {
  email: string;
  password: string;
  displayName: string;
  slug: string;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface LoginResponse {
  accessToken: string;
  refreshToken: string;
  expiresAt: number;
  user: User;
}

export interface MeResponse {
  user: User;
  streamer: Streamer | null;
}