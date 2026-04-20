// =============================================================================
// Vouch — Dashboard layout
// Protects all /dashboard/* routes. Unauthenticated users are redirected
// to /login. Renders the sidebar navigation for authenticated users.
// =============================================================================

'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  ShieldCheck,
  LayoutDashboard,
  BarChart3,
  Handshake,
  Star,
  LogOut,
  User,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { useAuthStore } from '@/store/auth';

const navItems = [
  { href: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/dashboard/stats', icon: BarChart3, label: 'My Stats' },
  { href: '/dashboard/deals', icon: Handshake, label: 'Deals' },
  { href: '/dashboard/reviews', icon: Star, label: 'Reviews' },
  { href: '/dashboard/profile', icon: User, label: 'Profile' },
];

const tierBadgeVariant = {
  unverified: 'secondary',
  verified: 'default',
  premium: 'destructive',
} as const;

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const isLoading = useAuthStore((s) => s.isLoading);
  const streamer = useAuthStore((s) => s.streamer);
  const logout = useAuthStore((s) => s.logout);

  // Redirect unauthenticated users to login
  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push('/login');
    }
  }, [isAuthenticated, isLoading, router]);

  // Show loading state while auth is being initialized
  if (isLoading || !isAuthenticated) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-muted-foreground">Loading...</p>
      </div>
    );
  }

  const handleLogout = async () => {
    await logout();
    router.push('/');
  };

  return (
    <div className="flex min-h-screen bg-background">

      {/* ------------------------------------------------------------------ */}
      {/* Sidebar                                                             */}
      {/* ------------------------------------------------------------------ */}
      <aside className="flex w-64 flex-col border-r border-border/40 bg-muted/20">

        {/* Logo */}
        <div className="flex h-16 items-center gap-2 border-b border-border/40 px-6">
          <ShieldCheck className="h-5 w-5 text-primary" />
          <span className="font-bold tracking-tight">Vouch</span>
        </div>

        {/* User info */}
        {streamer && (
          <div className="border-b border-border/40 px-6 py-4">
            <div className="flex items-center justify-between gap-2">
              <div className="min-w-0">
                <p className="truncate text-sm font-medium">{streamer.displayName}</p>
                <p className="truncate text-xs text-muted-foreground">@{streamer.slug}</p>
              </div>
              <Badge
                variant={tierBadgeVariant[streamer.tier]}
                className="shrink-0 capitalize text-xs"
              >
                {streamer.tier}
              </Badge>
            </div>
          </div>
        )}

        {/* Navigation */}
        <nav className="flex-1 space-y-1 px-3 py-4">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
            >
              <item.icon className="h-4 w-4 shrink-0" />
              {item.label}
            </Link>
          ))}
        </nav>

        <Separator />

        {/* Sign out */}
        <div className="p-3">
          <Button
            variant="ghost"
            className="w-full justify-start gap-3 text-muted-foreground"
            onClick={handleLogout}
          >
            <LogOut className="h-4 w-4" />
            Sign out
          </Button>
        </div>

      </aside>

      {/* ------------------------------------------------------------------ */}
      {/* Main content area                                                   */}
      {/* ------------------------------------------------------------------ */}
      <main className="flex-1 overflow-auto">
        {children}
      </main>

    </div>
  );
}