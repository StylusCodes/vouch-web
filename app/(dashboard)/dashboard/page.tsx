// =============================================================================
// Vouch — Dashboard home page
// Shows verification status and the three-step onboarding checklist.
// Stats cards are placeholders until integrations and deals are built.
// =============================================================================

'use client';

import Link from 'next/link';
import {
  ShieldCheck,
  ShieldAlert,
  Tv2,
  Link2,
  Handshake,
  ArrowRight,
} from 'lucide-react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useAuthStore } from '@/store/auth';

const onboardingSteps = [
  {
    icon: Tv2,
    title: 'Connect your channels',
    description:
      'Link your Kick or Twitch account to verify your streaming identity and start audience tracking.',
    href: '/dashboard/profile',
    cta: 'Connect channels',
  },
  {
    icon: Link2,
    title: 'Connect affiliate APIs',
    description:
      'Add your casino affiliate API keys. We pull your historical stats directly — no screenshots needed.',
    href: '/dashboard/stats',
    cta: 'Add integrations',
  },
  {
    icon: Handshake,
    title: 'Browse open deals',
    description:
      'Once verified, apply to deals posted by casinos. Your stats speak for themselves.',
    href: '/dashboard/deals',
    cta: 'Browse deals',
  },
];

const overviewStats = [
  { label: 'Connected casinos', value: '0' },
  { label: 'Deals completed', value: '0' },
  { label: 'Avg authenticity score', value: '—' },
  { label: 'Reviews received', value: '0' },
];

const tierBadgeVariant = {
  unverified: 'secondary',
  verified: 'default',
  premium: 'destructive',
} as const;

export default function DashboardPage() {
  const streamer = useAuthStore((s) => s.streamer);
  const isVerified = streamer?.tier !== 'unverified';

  return (
    <div className="p-8">

      {/* ------------------------------------------------------------------ */}
      {/* Page header                                                         */}
      {/* ------------------------------------------------------------------ */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">
          {streamer ? `Welcome back, ${streamer.displayName}` : 'Dashboard'}
        </h1>
        <p className="mt-1 text-muted-foreground">
          {isVerified
            ? 'Your profile is verified. You can apply to deals.'
            : 'Complete the steps below to get your profile verified.'}
        </p>
      </div>

      {/* ------------------------------------------------------------------ */}
      {/* Verification status banner                                          */}
      {/* ------------------------------------------------------------------ */}
      <div
        className={`mb-8 flex items-center gap-4 rounded-xl border p-6 ${
          isVerified
            ? 'border-green-500/30 bg-green-500/10'
            : 'border-yellow-500/30 bg-yellow-500/10'
        }`}
      >
        {isVerified ? (
          <ShieldCheck className="h-8 w-8 shrink-0 text-green-500" />
        ) : (
          <ShieldAlert className="h-8 w-8 shrink-0 text-yellow-500" />
        )}
        <div>
          <div className="flex items-center gap-2">
            <p className="font-semibold">
              {isVerified ? 'Profile verified' : 'Profile not yet verified'}
            </p>
            {streamer && (
              <Badge
                variant={tierBadgeVariant[streamer.tier]}
                className="capitalize"
              >
                {streamer.tier}
              </Badge>
            )}
          </div>
          <p className="mt-0.5 text-sm text-muted-foreground">
            {isVerified
              ? 'Your affiliate stats and audience are confirmed. Casinos can see your verified profile.'
              : 'Connect your channels and affiliate APIs to unlock deal access and get your Vouch badge.'}
          </p>
        </div>
      </div>

      {/* ------------------------------------------------------------------ */}
      {/* Onboarding steps (shown until verified)                             */}
      {/* ------------------------------------------------------------------ */}
      {!isVerified && (
        <div className="mb-10">
          <h2 className="mb-4 text-lg font-semibold">Get verified in 3 steps</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {onboardingSteps.map((step, i) => (
              <Card key={step.title} className="border-border/60">
                <CardHeader>
                  <div className="mb-2 flex items-center gap-3">
                    <div className="flex h-7 w-7 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                      {i + 1}
                    </div>
                    <step.icon className="h-5 w-5 text-muted-foreground" />
                  </div>
                  <CardTitle className="text-base">{step.title}</CardTitle>
                  <CardDescription className="text-xs leading-relaxed">
                    {step.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button size="sm" variant="outline" asChild className="w-full">
                    <Link href={step.href}>
                      {step.cta}
                      <ArrowRight className="ml-2 h-3 w-3" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* ------------------------------------------------------------------ */}
      {/* Stats overview                                                      */}
      {/* ------------------------------------------------------------------ */}
      <div>
        <h2 className="mb-4 text-lg font-semibold">Overview</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {overviewStats.map((stat) => (
            <Card key={stat.label} className="border-border/60">
              <CardHeader className="pb-2">
                <CardDescription className="text-xs">{stat.label}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold">{stat.value}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

    </div>
  );
}