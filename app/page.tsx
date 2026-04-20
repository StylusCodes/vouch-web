// =============================================================================
// Vouch — Marketing landing page
// Public-facing homepage. Server component — no auth required.
// =============================================================================

import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  ShieldCheck,
  BarChart3,
  FileCheck,
  Star,
  Zap,
  Lock,
} from 'lucide-react';

const features = [
  {
    icon: ShieldCheck,
    title: 'Verified Identity',
    description:
      'Streamers connect Kick, Twitch, and their crypto wallet. Every profile is cryptographically proven.',
  },
  {
    icon: BarChart3,
    title: 'Real Affiliate Stats',
    description:
      'Historical performance pulled directly from casino affiliate APIs. No screenshots. No claims. Just verified numbers.',
  },
  {
    icon: Zap,
    title: 'Audience Authenticity',
    description:
      "Viewbot detection using chat patterns, account ages, and cross-streamer graph analysis. Know what you're buying.",
  },
  {
    icon: FileCheck,
    title: 'Signed Delivery Reports',
    description:
      'Every completed deal generates a cryptographically signed report. Promised vs delivered. Auditable forever.',
  },
  {
    icon: Star,
    title: 'Mutual Reviews',
    description:
      'Post-deal reviews tied to verified delivery data. Casino and streamer reputation built from real transactions.',
  },
  {
    icon: Lock,
    title: 'No Money Handling',
    description:
      'We verify everything. You pay each other directly. No custody risk, no escrow disputes, no platform in the middle.',
  },
];

const stats = [
  { label: 'Verified Streamers', value: 'Coming Soon' },
  { label: 'Casino Integrations', value: 'Coming Soon' },
  { label: 'Deals Tracked', value: 'Coming Soon' },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">

      {/* ------------------------------------------------------------------ */}
      {/* Navigation                                                          */}
      {/* ------------------------------------------------------------------ */}
      <nav className="border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-6 w-6 text-primary" />
            <span className="text-xl font-bold tracking-tight">Vouch</span>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="ghost" asChild>
              <Link href="/login">Sign in</Link>
            </Button>
            <Button asChild>
              <Link href="/signup">Get verified</Link>
            </Button>
          </div>
        </div>
      </nav>

      {/* ------------------------------------------------------------------ */}
      {/* Hero                                                                */}
      {/* ------------------------------------------------------------------ */}
      <section className="container mx-auto px-4 py-24 text-center">
        <Badge variant="secondary" className="mb-6">
          Beta — Invite only
        </Badge>
        <h1 className="mx-auto mb-6 max-w-3xl text-5xl font-bold tracking-tight sm:text-6xl">
          The trust layer for{' '}
          <span className="text-primary">crypto casino streaming</span>
        </h1>
        <p className="mx-auto mb-10 max-w-2xl text-lg text-muted-foreground">
          Casinos get verified streamers with proven audiences and real affiliate
          history. Streamers get fair deals based on what they actually deliver.
          Everyone gets proof.
        </p>
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <Button size="lg" asChild>
            <Link href="/signup">Apply as a streamer</Link>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <Link href="/signup?role=casino">List your casino</Link>
          </Button>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* Stats bar                                                           */}
      {/* ------------------------------------------------------------------ */}
      <section className="border-y border-border/40 bg-muted/30">
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl font-bold">{stat.value}</div>
                <div className="mt-1 text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* Features                                                            */}
      {/* ------------------------------------------------------------------ */}
      <section className="container mx-auto px-4 py-24">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl">
            Built for the honest operators
          </h2>
          <p className="mx-auto max-w-2xl text-muted-foreground">
            Every feature exists because a scammer found a gap. We close the gaps.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <Card key={feature.title} className="border-border/60">
              <CardHeader>
                <feature.icon className="mb-2 h-8 w-8 text-primary" />
                <CardTitle className="text-lg">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* CTA                                                                 */}
      {/* ------------------------------------------------------------------ */}
      <section className="border-t border-border/40 bg-muted/30">
        <div className="container mx-auto px-4 py-24 text-center">
          <h2 className="mb-4 text-3xl font-bold tracking-tight">
            Ready to get verified?
          </h2>
          <p className="mb-8 text-muted-foreground">
            Connect your affiliate APIs. Prove your numbers. Get better deals.
          </p>
          <Button size="lg" asChild>
            <Link href="/signup">Create your Vouch profile</Link>
          </Button>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* Footer                                                              */}
      {/* ------------------------------------------------------------------ */}
      <footer className="border-t border-border/40">
        <div className="container mx-auto flex flex-col items-center justify-between gap-4 px-4 py-8 sm:flex-row">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <ShieldCheck className="h-4 w-4" />
            <span>Vouch — Verification and reputation for crypto casino streamers</span>
          </div>
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Vouch. All rights reserved.
          </p>
        </div>
      </footer>

    </div>
  );
}
