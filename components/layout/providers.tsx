// =============================================================================
// Vouch — Client providers
// Must be a client component since it uses hooks and browser APIs.
// Wraps the app in QueryClient and validates stored auth token on mount.
// =============================================================================

'use client';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useEffect, useRef } from 'react';
import { useAuthStore } from '@/store/auth';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60_000,
      retry: 1,
    },
  },
});

/**
 * Validates the stored access token on mount.
 * If valid, hydrates user + streamer state.
 * If invalid or expired, clears auth state silently.
 */
function AuthInitializer() {
  const loadMe = useAuthStore((s) => s.loadMe);
  const accessToken = useAuthStore((s) => s.accessToken);
  const initialized = useRef(false);

  useEffect(() => {
    if (!initialized.current && accessToken) {
      initialized.current = true;
      void loadMe();
    }
  }, [accessToken, loadMe]);

  return null;
}

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthInitializer />
      {children}
    </QueryClientProvider>
  );
}