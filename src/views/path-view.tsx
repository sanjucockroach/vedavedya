'use client';

import { BadgeCheck, GraduationCap, Landmark, Wallet } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Reveal } from '@/components/custom/reveal';
import { useApp } from '@/lib/store';
import { COURSE_CATALOG } from '@/data/types';
import { BRAND } from '@/data/site';
import { AddToListButton } from '@/components/custom/cart-drawer';

export function PathView() {
  const { setView } = useApp();

  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <Reveal y={16}>
        <p className="font-mono text-[12px] uppercase tracking-[0.16em] text-gold-ink">
          Courses and fee structure
        </p>
        <h1 className="mt-3 max-w-2xl font-serif text-[clamp(1.9rem,4.4vw,3rem)] font-semibold leading-[1.1]">
          One academy, every examination — from the first free demo to the interview board
        </h1>
        <p className="mt-4 max-w-2xl text-[15.5px] leading-relaxed text-muted-foreground">
          Every programme is taught by Rohith Sir and the expert faculty team
          across the S.R. Nagar and Knowledge Park campuses, with a full test
          series, app-based digital material and small capped batches built
          into the rhythm. Start with the one-week free demo — online or offline.
        </p>
      </Reveal>

      {/* Programme cards */}
      <section aria-label="Programmes" className="mt-12">
        <Reveal group gap={120} as="ol" className="grid gap-6 lg:grid-cols-2">
          {COURSE_CATALOG.map((c, i) => (
            <li
              key={c.id}
              className="relative rounded-xl border border-border bg-card p-6"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary font-mono text-[12px] font-medium text-primary-foreground">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                    {c.mode}
                  </span>
                </div>
                {c.badge && (
                  <span className="rounded-full bg-gold/15 px-3 py-1 font-mono text-[11px] tracking-wide text-gold-ink">
                    {c.badge}
                  </span>
                )}
              </div>
              <h2 className="mt-4 font-serif text-xl font-semibold">{c.name}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{c.blurb}</p>
              <ul className="mt-4 space-y-1.5">
                {c.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2 text-[13.5px] leading-snug">
                    <BadgeCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-secondary" aria-hidden />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
                <p>
                  <span className="text-[15px] font-medium">{c.price}</span>
                  <span className="ml-1.5 font-mono text-[11px] text-muted-foreground">
                    {c.period}
                  </span>
                </p>
                <AddToListButton id={c.id} label="Add to list" />
              </div>
            </li>
          ))}
        </Reveal>
      </section>

      {/* Fee policy */}
      <Reveal className="mt-14 rounded-xl border border-border bg-muted/60 p-6 sm:p-8">
        <h2 className="flex items-center gap-2 font-serif text-xl font-semibold">
          <Wallet className="h-5 w-5 text-gold-ink" aria-hidden />
          How fees work here
        </h2>
        <div className="mt-4 grid gap-6 text-sm leading-relaxed text-muted-foreground sm:grid-cols-3">
          <div>
            <p className="font-medium text-foreground">Start with a free week</p>
            <p className="mt-1.5">
              One week of demo classes — online or offline — without paying a
              rupee. Sit through real teaching before you commit to a batch.
            </p>
          </div>
          <div>
            <p className="font-medium text-foreground">Listed fees, no surprises</p>
            <p className="mt-1.5">
              As listed: UPSC CSE (Prelims + Mains) ₹60,000 and TSPSC Group 1
              ₹25,000 for the regular 6-month programmes — the desk confirms
              the current schedule for every other track.
            </p>
          </div>
          <div>
            <p className="font-medium text-foreground">Batch plans mapped same day</p>
            <p className="mt-1.5">
              Share your goal, stage and preferred timing at the desk; a batch
              plan at S.R. Nagar or Knowledge Park is mapped for you the same
              day. Call{` ${BRAND.phone}`} (9 AM – 7 PM, Mon–Sat).
            </p>
          </div>
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button onClick={() => setView('contact')}>Book a counselling visit</Button>
          <Button variant="outline" onClick={() => setView('news')}>
            Sample the teaching in today&apos;s briefing
          </Button>
        </div>
      </Reveal>

      {/* Examination coverage strip */}
      <Reveal className="mt-10 rounded-xl border border-border bg-primary p-6 text-primary-foreground sm:p-8">
        <div className="flex items-center gap-2.5">
          <Landmark className="h-5 w-5 text-gold" aria-hidden />
          <h2 className="font-serif text-xl font-semibold">
            Every examination, two campuses
          </h2>
        </div>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-primary-foreground/85">
          Dedicated batches cover UPSC CSE and the state services of Telangana
          and Andhra Pradesh — plus other State PSC examinations — offline at
          S.R. Nagar or Knowledge Park, or online.
        </p>
        <ul className="mt-5 flex flex-wrap gap-2">
          {['UPSC CSE', 'TSPSC Group 1', 'APPSC Group 1 & 2', 'State PSC', 'Prelims', 'Mains', 'CSAT', 'Interview', 'Test Series', 'Mock Interview'].map((e) => (
            <li
              key={e}
              className="rounded-full border border-primary-foreground/25 bg-primary-foreground/10 px-3.5 py-1.5 font-mono text-[12px] tracking-wide"
            >
              {e}
            </li>
          ))}
        </ul>
        <div className="mt-6">
          <Button variant="secondary" onClick={() => setView('contact')}>
            Ask about a batch
          </Button>
        </div>
      </Reveal>
    </div>
  );
}
