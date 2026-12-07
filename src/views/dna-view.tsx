'use client';

import { ArrowLeft, ArrowRight, CheckCircle2, Landmark, Newspaper } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Reveal } from '@/components/custom/reveal';
import { useApp } from '@/lib/store';
import { DNA_EDITIONS, type DNAEdition } from '@/data/editions';

function Parikshana({ edition }: { edition: DNAEdition }) {
  const q = edition.parikshana;
  return (
    <div className="mt-6 rounded-xl border border-gold/50 bg-secondary/10 p-6">
      <p className="eyebrow text-gold-ink">Prelims Parikshana</p>
      <p className="mt-3 font-serif text-[1.05rem] leading-snug">{q.question}</p>
      <ul className="mt-4 grid gap-2 sm:grid-cols-2">
        {q.options.map((opt, i) => (
          <li
            key={opt}
            className="rounded-lg border border-border bg-card px-3.5 py-2.5 text-[13.5px]"
          >
            <span className="mr-2 font-mono text-[11px] text-muted-foreground">
              ({String.fromCharCode(97 + i)})
            </span>
            {opt}
          </li>
        ))}
      </ul>
      <div className="mt-4 flex items-start gap-2.5 text-[13.5px] leading-relaxed text-muted-foreground">
        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold-ink" aria-hidden />
        <p>
          <span className="font-medium text-foreground">
            Answer: ({String.fromCharCode(97 + q.answer)}) {q.options[q.answer]}.
          </span>{' '}
          {q.explanation}
        </p>
      </div>
    </div>
  );
}

export function DNAView() {
  const setView = useApp((s) => s.setView);

  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <Reveal y={16}>
        <button
          type="button"
          onClick={() => setView('home')}
          className="inline-flex items-center gap-1.5 font-mono text-[12px] text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden />
          Back
        </button>
        <div className="mt-4 flex flex-wrap items-center gap-2.5">
          <span className="date-pill rounded-full px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.16em]">
            TODAY
          </span>
          <p className="eyebrow text-gold-ink">Decode the Day</p>
        </div>
        <h1 className="mt-3 max-w-3xl font-serif text-[clamp(1.9rem,4.4vw,3rem)] font-semibold leading-[1.1]">
          Daily News Analysis
        </h1>
        <p className="mt-3 font-mono text-[12.5px] uppercase tracking-[0.16em] text-muted-foreground">
          {DNA_EDITIONS[0].displayDate}
        </p>
        <div className="gold-rule mt-4" />
      </Reveal>

      {DNA_EDITIONS.map((edition, edIdx) => (
        <section
          key={edition.id}
          aria-label={`Edition of ${edition.displayDate}`}
          className={edIdx === 0 ? 'mt-8' : 'mt-14'}
        >
          {edIdx > 0 && (
            <Reveal y={14}>
              <div className="mb-6 flex items-center gap-3">
                <p className="font-serif text-xl font-semibold">{edition.displayDate}</p>
                <div className="h-px flex-1 bg-border" />
              </div>
            </Reveal>
          )}

          <Reveal y={14}>
            <div className="card-teal rounded-2xl p-6 sm:p-8">
              <p className="eyebrow text-white/75">Movement of the State</p>
              <p className="mt-3 font-serif text-[clamp(1.2rem,2.6vw,1.6rem)] italic leading-snug">
                {edition.intro}
              </p>
            </div>
          </Reveal>

          <Reveal group gap={110} className="mt-6 space-y-5">
            {edition.items.map((item) => (
              <article key={item.title} className="rounded-xl border border-border bg-card p-6 sm:p-7">
                <div className="flex flex-wrap items-center gap-2">
                  <Newspaper className="h-4 w-4 text-gold-ink" aria-hidden />
                  <span className="rounded-full border border-gold/50 bg-secondary/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-gold-ink">
                    {item.gsMap}
                  </span>
                </div>
                <h3 className="mt-3 font-serif text-xl font-semibold leading-snug">{item.title}</h3>

                <p className="mt-4 text-[14px] leading-relaxed text-muted-foreground">
                  <span className="font-medium text-foreground">The state acted: </span>
                  {item.theState}
                </p>

                <div className="mt-4">
                  <p className="eyebrow text-[10px] text-gold-ink">GS facts to carry</p>
                  <ul className="mt-2 space-y-1.5">
                    {item.gsFacts.map((fact) => (
                      <li key={fact} className="flex items-start gap-2 text-[13.5px] leading-relaxed">
                        <Landmark className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold-ink/70" aria-hidden />
                        {fact}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-4 rounded-lg bg-muted/60 p-4">
                  <p className="eyebrow text-[10px] text-gold-ink">Editorial read</p>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-muted-foreground">
                    {item.editorial}
                  </p>
                </div>
              </article>
            ))}
          </Reveal>

          <Reveal y={14}>
            <Parikshana edition={edition} />
          </Reveal>
        </section>
      ))}

      <Reveal y={14}>
        <div className="mt-12 rounded-2xl bg-primary p-8 text-center text-primary-foreground">
          <p className="eyebrow text-gold">One edition, every day</p>
          <h2 className="mx-auto mt-3 max-w-2xl font-serif text-[clamp(1.4rem,3vw,1.9rem)] font-semibold leading-tight">
            The full archive lives on the live platform
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-[14px] leading-relaxed text-primary-foreground/80">
            Enrolled students read Decode the Day inside the platform, with the Prelims Parikshana
            checked on the server and mapped to their growth dashboard.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <Button variant="secondary" className="h-10" onClick={() => setView('thought')}>
              Open Thought of the Day
              <ArrowRight className="ml-1 h-4 w-4" aria-hidden />
            </Button>
            <Button
              variant="outline"
              className="h-10 border border-gold/70 bg-transparent text-primary-foreground hover:bg-primary-foreground/10"
              onClick={() => setView('courses')}
            >
              Explore Courses
            </Button>
          </div>
        </div>
      </Reveal>
    </div>
  );
}
