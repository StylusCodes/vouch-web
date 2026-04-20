// =============================================================================
// Vouch — Signup page
// Streamer self-registration. Validates client-side before hitting the API.
// On success, redirects to /login with a success message.
// =============================================================================

'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { toast } from 'sonner';
import { ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { useAuthStore } from '@/store/auth';
import { VouchApiError } from '@/lib/api';

export default function SignupPage() {
  const router = useRouter();
  const signup = useAuthStore((s) => s.signup);
  const isLoading = useAuthStore((s) => s.isLoading);

  const [form, setForm] = useState({
    email: '',
    password: '',
    displayName: '',
    slug: '',
  });
  const [error, setError] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      // Auto-sanitize slug as the user types
      [name]: name === 'slug'
        ? value.toLowerCase().replace(/[^a-z0-9_-]/g, '')
        : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    // Client-side slug length validation
    if (form.slug.length < 3) {
      setError('Handle must be at least 3 characters.');
      return;
    }

    try {
      await signup(form);
      toast.success('Account created! Please sign in.');
      router.push('/login');
    } catch (err) {
      if (err instanceof VouchApiError) {
        if (err.code === 'VALIDATION_ERROR' && err.details) {
          setError(err.details.map((d) => d.message).join('. '));
        } else {
          setError(err.message);
        }
      } else {
        setError('Something went wrong. Please try again.');
      }
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="w-full max-w-md">

        {/* Logo */}
        <div className="mb-8 flex items-center justify-center gap-2">
          <ShieldCheck className="h-8 w-8 text-primary" />
          <span className="text-2xl font-bold">Vouch</span>
        </div>

        <Card>
          <CardHeader className="text-center">
            <CardTitle>Create your profile</CardTitle>
            <CardDescription>
              Connect your affiliate APIs after signup to get verified
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">

              <div className="space-y-2">
                <Label htmlFor="displayName">Display name</Label>
                <Input
                  id="displayName"
                  name="displayName"
                  placeholder="FunkTazer"
                  value={form.displayName}
                  onChange={handleChange}
                  required
                  disabled={isLoading}
                  autoComplete="name"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="slug">
                  Your handle{' '}
                  <span className="text-xs text-muted-foreground">
                    vouch.gg/s/{form.slug || 'yourhandle'}
                  </span>
                </Label>
                <Input
                  id="slug"
                  name="slug"
                  placeholder="yourhandle"
                  value={form.slug}
                  onChange={handleChange}
                  required
                  disabled={isLoading}
                  autoComplete="off"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={handleChange}
                  required
                  disabled={isLoading}
                  autoComplete="email"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  name="password"
                  type="password"
                  placeholder="12+ characters"
                  value={form.password}
                  onChange={handleChange}
                  required
                  minLength={12}
                  disabled={isLoading}
                  autoComplete="new-password"
                />
              </div>

              {error && (
                <div className="rounded-lg bg-destructive/10 p-3 text-sm text-destructive">
                  {error}
                </div>
              )}

              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading ? 'Creating account...' : 'Create account'}
              </Button>

              <p className="text-center text-sm text-muted-foreground">
                Already have an account?{' '}
                <Link href="/login" className="text-primary hover:underline">
                  Sign in
                </Link>
              </p>

            </form>
          </CardContent>
        </Card>

      </div>
    </div>
  );
}