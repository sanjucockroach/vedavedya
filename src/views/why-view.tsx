'use client';

import { ArrowRight, SearchCheck, ShieldAlert, Target } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Reveal } from '@/components/custom/reveal';
import { useApp } from '@/lib/store';
import { FOUNDER } from '@/data/site';
import {
  FRAMEWORK,
  TRAP_INTRO,
  TRAP_PILLARS,
  WHAT_CHANGES,
  WHY_DIFFERENT,
} from '@/data/framework';

export function WhyView() {
  const setView = useApp((s) => s.setView);

  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <Reveal y={16}>
        <p className="eyebrow text-gold-ink">Decision-Making Under Uncertainty</p>
        <h1 className="mt-3 max-w-3xl font-serif text-[clamp(1.9rem,4.4vw,3rem)] font-semibold leading-[1.1]">
          You know the content. You still can&rsquo;t convert it into marks.
        </h1>
        <div className="gold-rule mt-4" />
        <div className="mt-6">
          <Button className="h-10" onClick={() => setView('demo')}>
            See How Veda Vedya Thinks Differently
            <ArrowRight className="ml-1.5 h-4 w-4" aria-hidden />
          </Button>
        </div>
      </Reveal>

      {/* The gap */}
      <Reveal y={16}>
        <section aria-label="The knowledge-judgment gap" className="mt-12 max-w-3xl">
          <h2 className="font-serif text-[clamp(1.5rem,3.2vw,2.1rem)] font-semibold leading-tight">
            Why intelligent students keep failing UPSC Prelims
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
            Most preparation systems give students more content — more notes, more videos, more
            tests, and more revision cycles. But UPSC Prelims is not solved by content alone. It
            tests judgment under uncertainty, option elimination, trap recognition, and the ability
            to convert knowledge into decisions.
          </p>
          <p className="mt-4 font-serif text-xl italic leading-snug">
            The gap between knowledge and judgment is what Veda Vedya is built to close.
          </p>
        </section>
      </Reveal>

      {/* Founder strip */}
      <Reveal y={16}>
        <section
          aria-label="The founder"
          className="mt-12 flex flex-col gap-6 rounded-2xl bg-primary p-7 text-primary-foreground sm:flex-row sm:items-center sm:p-9"
        >
          <div
            aria-hidden
            className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-primary-foreground/10 font-serif text-2xl font-semibold text-gold ring-2 ring-gold/60"
          >
            {FOUNDER.initials}
          </div>
          <div>
            <p className="font-serif text-xl font-semibold">{FOUNDER.name}</p>
            <p className="mt-0.5 text-[13.5px] text-primary-foreground/70">{FOUNDER.role}</p>
            <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.14em] text-gold">
              {FOUNDER.credentials}
            </p>
            <p className="mt-3 max-w-2xl text-[14px] leading-relaxed text-primary-foreground/85">
              Clinical medicine and civil services preparation share a core demand: judgment with
              incomplete information. Veda Vedya translates that decision-making discipline into
              UPSC preparation — training how you think, not only what you read.
            </p>
            <p className="mt-3 font-serif text-lg italic text-gold">
              We don&rsquo;t just teach subjects. We build decision-making architecture.
            </p>
          </div>
        </section>
      </Reveal>

      {/* Five layers */}
      <section aria-label="The five-layer framework" className="mt-16">
        <Reveal y={16}>
          <div className="text-center">
            <p className="eyebrow text-gold-ink">The framework</p>
            <h2 className="mx-auto mt-3 max-w-2xl font-serif text-[clamp(1.6rem,3.6vw,2.4rem)] font-semibold">
              Every layer moves the student from passive learning to active judgment
            </h2>
            <div className="gold-rule mx-auto mt-5" />
          </div>
        </Reveal>
        <Reveal group gap={110} className="mt-8 space-y-4">
          {FRAMEWORK.map((layer) => (
            <div
              key={layer.n}
              className="flex flex-col gap-3 rounded-xl border border-border bg-card p-6 sm:flex-row sm:items-start sm:gap-6"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary font-serif text-lg font-semibold text-primary-foreground ring-1 ring-gold/50">
                {layer.n}
              </span>
              <div>
                <h3 className="font-serif text-lg font-semibold">{layer.title}</h3>
                <p className="mt-1.5 text-[14px] leading-relaxed text-muted-foreground">{layer.line}</p>
              </div>
            </div>
          ))}
        </Reveal>
      </section>

      {/* Trap architecture */}
      <section aria-label="Trap architecture" className="mt-16">
        <Reveal y={16}>
          <div className="rounded-2xl border border-gold/50 bg-secondary/10 p-8 sm:p-10">
            <p className="eyebrow text-gold-ink">UPSC Prelims Analysis</p>
            <h2 className="mt-3 max-w-3xl font-serif text-[clamp(1.5rem,3.2vw,2.1rem)] font-semibold leading-tight">
              {TRAP_INTRO.title}
            </h2>
            <p className="mt-3 max-w-3xl text-[14.5px] leading-relaxed text-muted-foreground">
              {TRAP_INTRO.body}
            </p>
            <div className="mt-6 flex flex-wrap gap-2.5">
              {TRAP_PILLARS.map((pillar) => (
                <span
                  key={pillar}
                  className="rounded-full border border-gold/60 bg-card px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-foreground"
                >
                  {pillar}
                </span>
              ))}
            </div>
            <p className="mt-6 max-w-3xl text-[14.5px] leading-relaxed text-muted-foreground">
              {TRAP_INTRO.close}
            </p>
          </div>
        </Reveal>
        <Reveal group gap={110} className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: SearchCheck, label: TRAP_PILLARS[0] },
            { icon: Target, label: TRAP_PILLARS[1] },
            { icon: ArrowRight, label: TRAP_PILLARS[2] },
            { icon: ShieldAlert, label: TRAP_PILLARS[3] },
          ].map(({ icon: Icon, label }) => (
            <div key={label} className="flex items-center gap-3 rounded-xl bg-card p-4 border border-border">
              <Icon className="h-5 w-5 shrink-0 text-gold-ink" aria-hidden />
              <p className="font-mono text-[12px] uppercase tracking-[0.12em]">{label}</p>
            </div>
          ))}
        </Reveal>
      </section>

      {/* What changes */}
      <section aria-label="What changes in the student" className="mt-16">
        <Reveal y={16}>
          <div className="text-center">
            <p className="eyebrow text-gold-ink">What changes in the student</p>
            <h2 className="mx-auto mt-3 max-w-2xl font-serif text-[clamp(1.6rem,3.6vw,2.4rem)] font-semibold">
              One system built for UPSC conversion
            </h2>
          </div>
        </Reveal>
        <Reveal group gap={110} className="mt-8 max-w-3xl space-y-3">
          {WHAT_CHANGES.map((change, i) => (
            <div
              key={change}
              className="flex items-center gap-4 rounded-xl border border-border bg-card p-5"
            >
              <span className="font-mono text-sm font-medium text-gold-ink">
                {String(i + 1).padStart(2, '0')}
              </span>
              <p className="font-serif text-[1.05rem] leading-snug">{change}</p>
            </div>
          ))}
        </Reveal>
        <Reveal y={14}>
          <div className="mt-8 text-center">
            <Button size="lg" className="h-11" onClick={() => setView('courses')}>
              Explore Courses
            </Button>
          </div>
        </Reveal>
      </section>

      {/* Free to explore */}
      <Reveal y={16}>
        <section
          aria-label="Free to explore"
          className="mt-14 rounded-2xl bg-primary p-8 text-center text-primary-foreground sm:p-10"
        >
          <p className="eyebrow text-gold">Free to explore</p>
          <h2 className="mx-auto mt-3 max-w-2xl font-serif text-[clamp(1.5rem,3.2vw,2.1rem)] font-semibold leading-tight">
            Try free previews on the platform first — build trust before you enroll.
          </h2>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button size="lg" variant="secondary" className="h-11" onClick={() => setView('courses')}>
              Explore the Free Kit
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="h-11 border border-gold/70 bg-transparent text-primary-foreground hover:bg-primary-foreground/10"
              onClick={() => setView('dna')}
            >
              Open Today&rsquo;s Analysis
            </Button>
          </div>
        </section>
      </Reveal>

      {/* Why different */}
      <Reveal y={16}>
        <section aria-label="Why Veda Vedya is different" className="mt-14 max-w-3xl">
          <h2 className="font-serif text-[clamp(1.5rem,3.2vw,2.1rem)] font-semibold leading-tight">
            {WHY_DIFFERENT.title}
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">{WHY_DIFFERENT.body}</p>
          <p className="mt-4 font-serif text-xl italic text-gold-ink">{WHY_DIFFERENT.line}</p>
          <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">{WHY_DIFFERENT.close}</p>
          <p className="mt-5 font-mono text-[12px] uppercase tracking-[0.16em] text-muted-foreground">
            — {WHY_DIFFERENT.signature}
          </p>
        </section>
      </Reveal>
    </div>
  );
}
