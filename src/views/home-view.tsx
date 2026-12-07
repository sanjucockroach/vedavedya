'use client';

import { ArrowRight, Quote, Globe2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Reveal } from '@/components/custom/reveal';
import { HeroCanvas } from '@/components/custom/hero-canvas';
import { useApp } from '@/lib/store';
import { BRAND, KNOW_HOW, PROBLEM_QUOTES, TRIANGLE } from '@/data/site';
import { FRAMED } from '@/data/framework';
import { COURSES, inr } from '@/data/courses';
import { DNA_EDITIONS, THOUGHT_EDITIONS, DHATU_EDITIONS } from '@/data/editions';

const dna = DNA_EDITIONS.find((e) => e.latest) ?? DNA_EDITIONS[0];
const thought = THOUGHT_EDITIONS.find((e) => e.latest) ?? THOUGHT_EDITIONS[0];
const dhatu = DHATU_EDITIONS.find((e) => e.latest) ?? DHATU_EDITIONS[0];

const FEATURE_CARDS = [
  {
    id: 'dna' as const,
    badge: 'DECODE THE DAY',
    pill: 'TODAY',
    glyph: '?',
    glyphLabel: 'NEWS',
    theme: 'card-teal',
    kicker: 'Daily News Analysis',
    tagline: "Movement of the State — today's news, traced back to the GS syllabus.",
    date: dna.displayDate.toUpperCase(),
    body: "Every story from today's paper, mapped to the part of the state that acted, with GS facts, analysis of The Hindu's editorials and a Prelims Parikshana to test yourself.",
    cta: "Open Today's Analysis",
    view: 'dna' as const,
  },
  {
    id: 'thought' as const,
    badge: 'JUDGMENT UNDER UNCERTAINTY',
    pill: 'TODAY',
    glyph: '\u201C',
    glyphLabel: 'DECODE',
    theme: 'card-navy',
    kicker: 'Thought of the Day',
    tagline: 'One disciplined idea each day — to train how you think when options look equally plausible.',
    date: thought.displayDate.toUpperCase(),
    body: `Today's edition — "${thought.title}" — is open in the archive, free to read with the idea, the argument and a practice prompt.`,
    cta: "Open Today's Thought",
    view: 'thought' as const,
  },
  {
    id: 'dhatu' as const,
    badge: 'ROOT BEFORE RECALL',
    pill: 'THIS WEEK',
    glyph: '∴',
    glyphLabel: 'ROOT',
    theme: 'card-brown',
    kicker: 'Dhatu of the Week',
    tagline: 'Meaning built from the root — not guessed from the surface under exam pressure.',
    date: dhatu.week.toUpperCase(),
    body: `This week: three Sanskrit dhātu on ${dhatu.theme} — root, derivations and the exam link for each, so reading becomes judgment.`,
    cta: "Open This Week's Dhatu",
    view: 'dhatu' as const,
  },
];

export function HomeView() {
  const setView = useApp((s) => s.setView);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      {/* Hero — navy panel, Vivekananda quote, gold ornaments */}
      <Reveal y={18}>
        <section
          aria-label="Veda Vedya"
          className="relative overflow-hidden rounded-2xl bg-primary px-5 py-12 text-primary-foreground sm:px-10 sm:py-16"
        >
          <HeroCanvas />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-[0.14]"
            style={{
              backgroundImage:
                'radial-gradient(circle at 82% 18%, var(--gold) 0%, transparent 42%), radial-gradient(circle at 12% 88%, var(--gold) 0%, transparent 38%)',
            }}
          />
          <div aria-hidden className="pointer-events-none absolute right-6 top-6 hidden select-none sm:block">
            <svg width="120" height="24" viewBox="0 0 120 24" fill="none" className="text-gold/60">
              <path d="M0 12h40m8 0h24m8 0h40" stroke="currentColor" strokeWidth="1" />
              <circle cx="52" cy="12" r="3" stroke="currentColor" />
              <circle cx="68" cy="12" r="1.5" fill="currentColor" />
            </svg>
          </div>
          <p className="eyebrow text-gold">{BRAND.motto}</p>
          <h1 className="mt-4 max-w-3xl font-serif text-[clamp(2.1rem,5.4vw,3.6rem)] font-semibold leading-[1.08]">
            {BRAND.tagline}.
          </h1>
          <figure className="mt-6 max-w-xl border-l-2 border-gold/60 pl-5">
            <blockquote className="font-serif text-[clamp(1.15rem,2.6vw,1.5rem)] italic leading-snug text-primary-foreground/95">
              &ldquo;{BRAND.vivekanandaQuote}&rdquo;
            </blockquote>
            <figcaption className="mt-2 font-mono text-[12px] uppercase tracking-[0.18em] text-primary-foreground/65">
              — {BRAND.vivekanandaBy}
            </figcaption>
          </figure>
          <p className="mt-6 max-w-2xl text-[15px] leading-relaxed text-primary-foreground/80">
            {BRAND.mission}
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button size="lg" variant="secondary" className="h-11" onClick={() => setView('courses')}>
              Explore Courses
            </Button>
            <Button
              size="lg"
              className="h-11 border border-gold/70 bg-transparent text-primary-foreground hover:bg-primary-foreground/10"
              variant="outline"
              onClick={() => setView('atlas')}
            >
              <Globe2 className="mr-1.5 h-4 w-4" aria-hidden />
              Explore 3D Atlas
              <ArrowRight className="ml-1.5 h-4 w-4" aria-hidden />
            </Button>
          </div>
        </section>
      </Reveal>

      {/* Thinking ecosystem intro */}
      <Reveal y={16}>
        <section aria-label="The thinking ecosystem" className="mt-16 text-center">
          <p className="eyebrow text-gold-ink">{BRAND.heroKicker}</p>
          <h2 className="mx-auto mt-3 max-w-3xl font-serif text-[clamp(1.7rem,3.8vw,2.6rem)] font-semibold leading-tight">
            Information is everywhere. Governance thinking is rare.
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-[15px] leading-relaxed text-muted-foreground">
            {BRAND.heroLine}
          </p>
          <div className="gold-rule mx-auto mt-5" />
        </section>
      </Reveal>

      {/* Three daily feature cards */}
      <section aria-label="Daily learning" className="mt-10 space-y-5">
        {FEATURE_CARDS.map((card, idx) => (
          <Reveal key={card.id} delay={idx * 40}>
            <article className={`${card.theme} overflow-hidden rounded-2xl`}>
              <div className="flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:gap-7 sm:p-8">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="rounded-full border border-white/25 bg-white/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.16em]">
                      {card.badge}
                    </span>
                    <span className="date-pill rounded-full px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.16em]">
                      {card.pill}
                    </span>
                  </div>
                  <h3 className="mt-3 font-serif text-[clamp(1.4rem,3vw,1.9rem)] font-semibold leading-tight">
                    {card.kicker}
                  </h3>
                  <p className="mt-1.5 font-serif italic text-[15px] opacity-85">
                    {card.tagline}
                  </p>
                  <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.16em] opacity-70">
                    {card.date}
                  </p>
                  <p className="mt-3 max-w-2xl text-[14px] leading-relaxed opacity-90">{card.body}</p>
                  <Button
                    variant="secondary"
                    size="sm"
                    className="mt-4 h-9"
                    onClick={() => setView(card.view)}
                  >
                    {card.cta}
                    <ArrowRight className="ml-1 h-3.5 w-3.5" aria-hidden />
                  </Button>
                </div>
                <div className="flex shrink-0 items-center justify-center sm:pl-2">
                  <div className="glyph-emblem flex h-24 w-24 flex-col items-center justify-center rounded-full" aria-hidden>
                    <span className="font-serif text-3xl leading-none">{card.glyph}</span>
                    <span className="mt-1 font-mono text-[9px] uppercase tracking-[0.24em] opacity-75">
                      {card.glyphLabel}
                    </span>
                  </div>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </section>

      {/* Knowledge · Rank · Uncertainty triangle */}
      <Reveal y={16}>
        <section aria-label="Why ranks collapse" className="mt-16 text-center">
          <h2 className="mx-auto max-w-3xl font-serif text-[clamp(1.6rem,3.6vw,2.4rem)] font-semibold leading-tight">
            {TRIANGLE.title}
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {[TRIANGLE.knowledge, TRIANGLE.rank, TRIANGLE.uncertainty].map((node) => (
              <div
                key={node.label}
                className={
                  node.label === 'Uncertainty'
                    ? 'rounded-xl border-2 border-gold bg-secondary/15 p-6'
                    : 'rounded-xl border border-border bg-card p-6'
                }
              >
                <p className="font-serif text-2xl font-semibold">{node.label}</p>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-muted-foreground">{node.note}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 font-serif text-lg italic text-gold-ink">{TRIANGLE.close}</p>
        </section>
      </Reveal>

      {/* Problem voices */}
      <section aria-label="The conversion gap" className="mt-16">
        <Reveal y={16}>
          <div className="text-center">
            <p className="eyebrow text-gold-ink">The conversion gap</p>
            <h2 className="mx-auto mt-3 max-w-3xl font-serif text-[clamp(1.6rem,3.6vw,2.4rem)] font-semibold leading-tight">
              Intelligent students keep failing Prelims — not for lack of content
            </h2>
            <div className="gold-rule mx-auto mt-5" />
          </div>
        </Reveal>
        <Reveal group gap={110} className="mt-8 grid gap-5 md:grid-cols-3">
          {PROBLEM_QUOTES.map((p) => (
            <figure key={p.quote} className="rounded-xl border-t-2 border-t-gold bg-card p-6">
              <Quote className="h-5 w-5 text-gold-ink/70" aria-hidden />
              <blockquote className="mt-3 font-serif text-[1.15rem] italic leading-snug">{p.quote}</blockquote>
              <figcaption className="mt-3 text-[13.5px] leading-relaxed text-muted-foreground">{p.line}</figcaption>
            </figure>
          ))}
        </Reveal>
        <Reveal y={14}>
          <div className="mt-8 rounded-xl border border-gold/50 bg-secondary/10 p-6 text-center">
            <p className="eyebrow text-gold-ink">{KNOW_HOW.kicker}</p>
            <p className="mt-2 font-serif text-xl font-semibold">{KNOW_HOW.title}</p>
            <p className="mx-auto mt-2 max-w-2xl text-[14px] leading-relaxed text-muted-foreground">
              {KNOW_HOW.body}
            </p>
          </div>
        </Reveal>
      </section>

      {/* What we framed */}
      <section aria-label="What we framed" className="mt-16">
        <Reveal y={16}>
          <div className="text-center">
            <p className="eyebrow text-gold-ink">What we framed</p>
            <h2 className="mx-auto mt-3 max-w-2xl font-serif text-[clamp(1.6rem,3.6vw,2.4rem)] font-semibold">
              Four movements, one trained mind
            </h2>
          </div>
        </Reveal>
        <Reveal group gap={110} className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FRAMED.map((f) => (
            <div key={f.n} className="rounded-xl border border-border bg-card p-6">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary font-mono text-sm text-primary-foreground ring-1 ring-gold/50">
                {f.n}
              </span>
              <p className="mt-4 font-serif text-lg font-semibold">{f.title}</p>
              <p className="mt-1.5 text-[13.5px] leading-relaxed text-muted-foreground">{f.line}</p>
            </div>
          ))}
        </Reveal>
      </section>

      {/* Programs */}
      <section aria-label="Published courses" className="mt-16">
        <Reveal y={16}>
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="eyebrow text-gold-ink">Programs</p>
              <h2 className="mt-2 font-serif text-[clamp(1.6rem,3.6vw,2.4rem)] font-semibold">
                Published Courses
              </h2>
              <p className="mt-1.5 max-w-xl text-[14px] text-muted-foreground">
                Start with programmes currently open for enrollment on the platform.
              </p>
            </div>
            <Button variant="outline" className="h-9" onClick={() => setView('courses')}>
              All programmes
              <ArrowRight className="ml-1 h-3.5 w-3.5" aria-hidden />
            </Button>
          </div>
        </Reveal>
        <Reveal group gap={110} className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {COURSES.slice(0, 6).map((course) => (
            <article
              key={course.id}
              className="flex flex-col rounded-xl border-t-2 border-t-gold bg-card p-6"
            >
              {course.badge && (
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-gold-ink">
                  {course.badge}
                </p>
              )}
              <h3 className="mt-2 font-serif text-lg font-semibold leading-snug">{course.name}</h3>
              <p className="mt-1.5 flex-1 text-[13.5px] leading-relaxed text-muted-foreground">
                {course.blurb.split('.')[0]}.
              </p>
              <div className="mt-4 flex items-baseline gap-2">
                {course.price === 0 ? (
                  <span className="font-serif text-2xl font-semibold text-gold-ink">Free</span>
                ) : (
                  <>
                    <span className="font-serif text-2xl font-semibold">{inr(course.price)}</span>
                    {course.originalPrice && (
                      <span className="font-mono text-[13px] text-muted-foreground line-through">
                        {inr(course.originalPrice)}
                      </span>
                    )}
                  </>
                )}
              </div>
              <Button
                variant="outline"
                size="sm"
                className="mt-4 h-9"
                onClick={() => setView('courses')}
              >
                Explore Course
                <ArrowRight className="ml-1 h-3.5 w-3.5" aria-hidden />
              </Button>
            </article>
          ))}
        </Reveal>
      </section>

      {/* Explore before you commit */}
      <Reveal y={16}>
        <section
          aria-label="Explore before you commit"
          className="mt-16 rounded-2xl border border-gold/50 bg-secondary/10 p-8 text-center sm:p-10"
        >
          <p className="eyebrow text-gold-ink">Explore before you commit</p>
          <h2 className="mx-auto mt-3 max-w-2xl font-serif text-[clamp(1.5rem,3.2vw,2.1rem)] font-semibold leading-tight">
            Preview selected lessons and course structure before enrollment.
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-[14px] leading-relaxed text-muted-foreground">
            No payment required to understand how Veda Vedya teaches.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button size="lg" className="h-11" onClick={() => setView('demo')}>
              Start Free Preview
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="h-11 border-gold/60"
              onClick={() => setView('courses')}
            >
              Create Account
            </Button>
          </div>
        </section>
      </Reveal>

      {/* A real learning system */}
      <section aria-label="A real learning system" className="mt-16">
        <Reveal y={16}>
          <div className="text-center">
            <p className="eyebrow text-gold-ink">Platform</p>
            <h2 className="mx-auto mt-3 max-w-2xl font-serif text-[clamp(1.6rem,3.6vw,2.4rem)] font-semibold">
              A real learning system
            </h2>
            <p className="mx-auto mt-2 max-w-xl text-[14px] leading-relaxed text-muted-foreground">
              Veda Vedya is built on structured courses, secure access, and admin-managed content.
            </p>
            <div className="gold-rule mx-auto mt-5" />
          </div>
        </Reveal>
        <SystemGrid />
      </section>

      {/* Next step */}
      <Reveal y={16}>
        <section
          aria-label="Next step"
          className="mt-16 rounded-2xl bg-primary px-6 py-12 text-center text-primary-foreground sm:px-10"
        >
          <p className="eyebrow text-gold">Next step</p>
          <h2 className="mx-auto mt-3 max-w-2xl font-serif text-[clamp(1.6rem,3.6vw,2.4rem)] font-semibold leading-tight">
            You have seen what UPSC actually demands. Now see how Veda Vedya trains you for it.
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-[14.5px] leading-relaxed text-primary-foreground/80">
            Build subject knowledge. Learn to apply it. Develop the thinking needed for Prelims,
            Mains and real administrative situations.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button size="lg" variant="secondary" className="h-11" onClick={() => setView('courses')}>
              Explore Courses
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="h-11 border border-gold/70 bg-transparent text-primary-foreground hover:bg-primary-foreground/10"
              onClick={() => setView('atlas')}
            >
              <Globe2 className="mr-1.5 h-4 w-4" aria-hidden />
              Explore 3D Atlas
            </Button>
          </div>
        </section>
      </Reveal>
    </div>
  );
}

function SystemGrid() {
  const items = [
    {
      n: '01',
      title: 'Structured courses',
      line: 'Modules, lessons, and assessments organised for serious preparation.',
    },
    {
      n: '02',
      title: 'Secure learner access',
      line: 'Enrolled students access content through authenticated accounts.',
    },
    {
      n: '03',
      title: 'Notes & PDF reader',
      line: 'Study materials delivered securely within the platform.',
    },
    {
      n: '04',
      title: 'ASU simulations',
      line: 'Administrative scenarios that train judgment beyond passive video watching.',
    },
    {
      n: '05',
      title: 'Progress dashboard',
      line: 'Track enrolled courses and return to learning from one place.',
    },
    {
      n: '06',
      title: 'Free preview lessons',
      line: 'Explore course structure before paying for enrollment.',
    },
  ];
  return (
    <Reveal group gap={90} className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <div key={item.n} className="rounded-xl border-t-2 border-t-gold bg-card p-6">
          <p className="font-mono text-[13px] font-medium text-gold-ink">{item.n}</p>
          <p className="mt-2.5 font-serif text-lg font-semibold">{item.title}</p>
          <p className="mt-1.5 text-[13.5px] leading-relaxed text-muted-foreground">{item.line}</p>
        </div>
      ))}
    </Reveal>
  );
}
