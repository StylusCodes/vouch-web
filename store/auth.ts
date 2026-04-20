// =============================================================================
// Vouch — Auth store (Zustand)
// Manages authentication state across the entire app.
// The access token is persisted to localStorage so sessions survive refreshes.
// On mount, the stored token is validated against /auth/me and cleared if stale.
// =============================================================================

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { authApi, VouchApiError } from '@/lib/api';
import type { AuthState, LoginPayload, SignupPayload, Streamer, User } from '@/types';

interface AuthStore extends AuthState {
  signup: (payload: SignupPayload) => Promise<void>;
  login: (payload: LoginPayload) => Promise<void>;
  logout: () => Promise<void>;
  loadMe: () => Promise<void>;
  clearAuth: () => void;
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set, get) => ({
      // -------------------------------------------------------------------------
      // Initial state
      // -------------------------------------------------------------------------
      user: null,
      streamer: null,
      accessToken: null,
      isLoading: false,
      isAuthenticated: false,

      // -------------------------------------------------------------------------
      // signup: creates the account, does NOT log in.
      // Caller redirects to /login after success.
      // -------------------------------------------------------------------------
      signup: async (payload: SignupPayload) => {
        set({ isLoading: true });
        try {
          await authApi.signup(payload);
        } finally {
          set({ isLoading: false });
        }
      },

      // -------------------------------------------------------------------------
      // login: authenticates and then loads the full user profile.
      // -------------------------------------------------------------------------
      login: async (payload: LoginPayload) => {
        set({ isLoading: true });
        try {
          const data = await authApi.login(payload);
          set({
            accessToken: data.accessToken,
            user: data.user,
            isAuthenticated: true,
            isLoading: false,
          });
          // Load streamer profile immediately after login
          await get().loadMe();
        } catch (err) {
          set({ isLoading: false });
          throw err;
        }
      },

      // -------------------------------------------------------------------------
      // logout: revokes session server-side, always clears local state.
      // -------------------------------------------------------------------------
      logout: async () => {
        const { accessToken } = get();
        set({ isLoading: true });
        try {
          if (accessToken) {
            await authApi.logout(accessToken);
          }
        } catch (err) {
          // Don't block logout on API failure — token may already be expired
          console.warn('Logout API call failed (non-fatal):', err);
        } finally {
          get().clearAuth();
        }
      },

      // -------------------------------------------------------------------------
      // loadMe: validates the stored token and hydrates user + streamer state.
      // Called on app mount and after login.
      // -------------------------------------------------------------------------
      loadMe: async () => {
        const { accessToken } = get();
        if (!accessToken) return;
        try {
          const data = await authApi.me(accessToken);
          set({
            user: data.user as User,
            streamer: data.streamer as Streamer | null,
            isAuthenticated: true,
          });
        } catch (err) {
          // 401 means token is expired or revoked — clear everything
          if (err instanceof VouchApiError && err.status === 401) {
            get().clearAuth();
          }
        }
      },

      // -------------------------------------------------------------------------
      // clearAuth: resets all auth state.
      // -------------------------------------------------------------------------
      clearAuth: () => {
        set({
          user: null,
          streamer: null,
          accessToken: null,
          isAuthenticated: false,
          isLoading: false,
        });
      },
    }),
    {
      name: 'vouch-auth',
      // Only persist the token — user data is re-fetched from the API on mount
      // to ensure it is always fresh and not stale from a previous session
      partialize: (state) => ({ accessToken: state.accessToken }),
    },
  ),
);