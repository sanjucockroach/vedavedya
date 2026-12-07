'use client';

import { ArrowRight, GraduationCap, Stethoscope } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Reveal } from '@/components/custom/reveal';
import { useApp } from '@/lib/store';
import { ABOUT_MISSION, FOUNDER, HOW_WE_WORK, LEARNING_APPROACH } from '@/data/site';
import { WHY_DIFFERENT } from '@/data/framework';

export function AboutView() {
  const setView = useApp((s) => s.setView);

  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <Reveal y={16}>
        <p className="eyebrow text-gold-ink">{ABOUT_MISSION.kicker}</p>
        <h1 className="mt-3 max-w-3xl font-serif text-[clamp(1.9rem,4.4vw,3rem)] font-semibold leading-[1.1]">
          {ABOUT_MISSION.title}
        </h1>
        <p className="mt-4 max-w-2xl font-serif text-xl italic leading-snug text-muted-foreground">
          {ABOUT_MISSION.line}
        </p>
        <div className="gold-rule mt-5" />
      </Reveal>

      {/* How we work */}
      <Reveal y={16}>
        <section aria-label="How we work" className="mt-12 max-w-3xl">
          <h2 className="font-serif text-[clamp(1.5rem,3.2vw,2.1rem)] font-semibold">How We Work</h2>
          <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">{HOW_WE_WORK.intro}</p>
          <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">{HOW_WE_WORK.body}</p>
          <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">{HOW_WE_WORK.focus}</p>
        </section>
      </Reveal>

      {/* Learning approach steps */}
      <section aria-label="The learning approach" className="mt-14">
        <Reveal y={16}>
          <div className="text-center">
            <p className="eyebrow text-gold-ink">The approach</p>
            <h2 className="mx-auto mt-3 max-w-2xl font-serif text-[clamp(1.5rem,3.2vw,2.1rem)] font-semibold">
              How a student moves through Veda Vedya
            </h2>
            <div className="gold-rule mx-auto mt-5" />
          </div>
        </Reveal>
        <Reveal group gap={110} className="mt-8 grid gap-5 sm:grid-cols-2">
          {LEARNING_APPROACH.map((step) => (
            <div key={step.n} className="rounded-xl border-t-2 border-t-gold bg-card p-6">
              <p className="font-mono text-[13px] font-medium text-gold-ink">{step.n}</p>
              <p className="mt-2.5 font-serif text-lg font-semibold">{step.title}</p>
              <p className="mt-1.5 text-[13.5px] leading-relaxed text-muted-foreground">{step.line}</p>
            </div>
          ))}
        </Reveal>
        <Reveal y={14}>
          <div className="mt-8 text-center">
            <Button variant="outline" className="h-10" onClick={() => setView('courses')}>
              Explore Published Courses
              <ArrowRight className="ml-1.5 h-4 w-4" aria-hidden />
            </Button>
          </div>
        </Reveal>
      </section>

      {/* Founder */}
      <Reveal y={16}>
        <section
          aria-label="The founder"
          className="mt-16 rounded-2xl bg-primary p-7 text-primary-foreground sm:p-10"
        >
          <p className="eyebrow text-gold">The Founder</p>
          <h2 className="mt-3 font-serif text-[clamp(1.5rem,3.2vw,2.1rem)] font-semibold">
            {FOUNDER.name}
          </h2>
          <p className="mt-1 text-[13.5px] text-primary-foreground/70">{FOUNDER.role}</p>
          <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.14em] text-gold">
            {FOUNDER.credentials}
          </p>
          <div className="mt-5 grid gap-6 md:grid-cols-2">
            <div className="space-y-4">
              <div className="flex gap-3">
                <Stethoscope className="mt-1 h-5 w-5 shrink-0 text-gold" aria-hidden />
                <p className="text-[14px] leading-relaxed text-primary-foreground/85">{FOUNDER.why}</p>
              </div>
              <div className="flex gap-3">
                <GraduationCap className="mt-1 h-5 w-5 shrink-0 text-gold" aria-hidden />
                <p className="text-[14px] leading-relaxed text-primary-foreground/85">{FOUNDER.bridge}</p>
              </div>
            </div>
            <div className="flex flex-col justify-between gap-4 rounded-xl border border-white/15 bg-white/5 p-6">
              <p className="text-[14px] leading-relaxed text-primary-foreground/90">{FOUNDER.approach}</p>
              <p className="font-serif text-lg italic text-gold">{WHY_DIFFERENT.signature}</p>
            </div>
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
          <div className="mt-6 flex flex-wrap gap-3">
            <Button className="h-10" onClick={() => setView('why')}>
              See the five-layer framework
              <ArrowRight className="ml-1.5 h-4 w-4" aria-hidden />
            </Button>
            <Button variant="outline" className="h-10" onClick={() => setView('contact')}>
              Reach the platform team
            </Button>
          </div>
        </section>
      </Reveal>
    </div>
  );
}
