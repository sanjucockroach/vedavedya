'use client';

import { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Reveal } from '@/components/custom/reveal';
import { useApp } from '@/lib/store';
import { LEARNING_APPROACH } from '@/data/site';
import { LAB_QUESTIONS, type LabQuestion } from '@/data/framework';
import { courseById, inr } from '@/data/courses';

/* ---------------- Decision Lab: trap recognition trainer ---------------- */

function LabRunner() {
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  const q: LabQuestion = LAB_QUESTIONS[index];

  const choose = (i: number) => {
    if (picked !== null) return;
    setPicked(i);
    if (q.options[i].correct) setScore((s) => s + 1);
  };

  const next = () => {
    if (index + 1 >= LAB_QUESTIONS.length) {
      setDone(true);
    } else {
      setIndex((i) => i + 1);
      setPicked(null);
    }
  };

  const reset = () => {
    setIndex(0);
    setPicked(null);
    setScore(0);
    setDone(false);
  };

  if (done) {
    return (
      <div className="rounded-xl border border-gold/50 bg-secondary/10 p-8 text-center">
        <p className="eyebrow text-gold-ink">Decision audit</p>
        <p className="mt-3 font-serif text-3xl font-semibold">
          {score} / {LAB_QUESTIONS.length}
        </p>
        <p className="mx-auto mt-2 max-w-md text-[14px] leading-relaxed text-muted-foreground">
          {score === LAB_QUESTIONS.length
            ? 'Every option audited before you chose. This is the habit the exam pays for.'
            : score > 0
              ? 'The audit above shows where elimination went wrong. Mistakes here are teachable events — exactly what the platform trains.'
              : 'Traps worked this round. Read each audit — the lesson is the elimination pathway, not the answer.'}
        </p>
        <div className="mt-5 flex flex-wrap justify-center gap-3">
          <Button variant="outline" className="h-10" onClick={reset}>
            <RotateCcw className="mr-1.5 h-4 w-4" aria-hidden />
            Run the lab again
          </Button>
          <Button className="h-10" onClick={() => useApp.getState().setView('courses')}>
            Train for real — Prelims Test Series
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-card">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-muted/40 px-5 py-3">
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-gold-ink">{q.zone}</p>
        <p className="font-mono text-[11px] text-muted-foreground">
          Question {index + 1} of {LAB_QUESTIONS.length} · Audit score {score}
        </p>
      </div>
      <div className="p-5 sm:p-6">
        <p className="font-serif text-[1.1rem] leading-snug">{q.question}</p>
        <div className="mt-4 space-y-2.5">
          {q.options.map((opt, i) => {
            const isPicked = picked === i;
            const showState = picked !== null;
            return (
              <button
                key={opt.text}
                type="button"
                onClick={() => choose(i)}
                disabled={picked !== null}
                aria-pressed={isPicked}
                className={
                  'w-full rounded-lg border px-4 py-3 text-left text-[13.5px] leading-relaxed transition-colors duration-150 disabled:cursor-default ' +
                  (showState
                    ? opt.correct
                      ? 'border-gold/70 bg-secondary/15'
                      : isPicked
                        ? 'border-destructive/60 bg-destructive/10'
                        : 'border-border bg-muted/40 opacity-70'
                    : 'border-border bg-background hover:border-gold/60 hover:bg-muted/40')
                }
              >
                <span className="flex items-start justify-between gap-3">
                  <span>
                    <span className="mr-2 font-mono text-[11px] text-muted-foreground">
                      ({String.fromCharCode(97 + i)})
                    </span>
                    {opt.text}
                  </span>
                  {showState && opt.correct && (
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-gold-ink" aria-hidden />
                  )}
                  {showState && !opt.correct && isPicked && (
                    <XCircle className="h-4 w-4 shrink-0 text-destructive" aria-hidden />
                  )}
                </span>
                {showState && (
                  <span className="mt-2 block border-t border-border/60 pt-2 text-[12.5px] text-muted-foreground">
                    <span className="font-medium text-foreground">Audit: </span>
                    {opt.audit}
                    {opt.trap && (
                      <span className="ml-2 inline-block rounded-full bg-destructive/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.1em] text-destructive">
                        {opt.trap}
                      </span>
                    )}
                  </span>
                )}
              </button>
            );
          })}
        </div>
        {picked !== null && (
          <div className="mt-5 rounded-lg bg-muted/60 p-4">
            <p className="eyebrow text-[10px] text-gold-ink">The lesson</p>
            <p className="mt-1.5 text-[13.5px] leading-relaxed text-muted-foreground">{q.lesson}</p>
            <Button className="mt-4 h-9" size="sm" onClick={next}>
              {index + 1 >= LAB_QUESTIONS.length ? 'See the decision audit' : 'Next question'}
              <ArrowRight className="ml-1 h-3.5 w-3.5" aria-hidden />
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}

/* ---------------- Demo tour ---------------- */

const freeKit = courseById('free-kit');

export function DemoView() {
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
        <p className="eyebrow mt-4 text-gold-ink">Free Preview · No Payment Required</p>
        <h1 className="mt-3 max-w-3xl font-serif text-[clamp(1.9rem,4.4vw,3rem)] font-semibold leading-[1.1]">
          Demo Tour — experience the method first
        </h1>
        <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-muted-foreground">
          Explore before you commit. Preview selected lessons and course structure, then run the
          Decision Lab — a live sample of the trap architecture that converts knowledge into marks.
        </p>
        <div className="gold-rule mt-4" />
      </Reveal>

      {/* How the platform works */}
      <section aria-label="How the platform works" className="mt-10">
        <Reveal group gap={90} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {LEARNING_APPROACH.map((step) => (
            <div key={step.n} className="rounded-xl border-t-2 border-t-gold bg-card p-5">
              <p className="font-mono text-[12px] font-medium text-gold-ink">{step.n}</p>
              <p className="mt-2 font-serif text-[1.05rem] font-semibold">{step.title}</p>
              <p className="mt-1.5 text-[13px] leading-relaxed text-muted-foreground">{step.line}</p>
            </div>
          ))}
        </Reveal>
      </section>

      {/* Decision Lab */}
      <section aria-label="Decision Lab" className="mt-14">
        <Reveal y={16}>
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="eyebrow text-gold-ink">Interactive units only · live demo</p>
              <h2 className="mt-2 font-serif text-[clamp(1.5rem,3.2vw,2.1rem)] font-semibold">
                The Decision Lab — trap recognition, audited
              </h2>
              <p className="mt-2 max-w-2xl text-[14px] leading-relaxed text-muted-foreground">
                Answer four UPSC-style questions. After each choice, the audit shows the
                elimination pathway, the trap that fired, and the lesson — so mistakes become
                teachable events, exactly as Layer 5 trains them.
              </p>
            </div>
          </div>
        </Reveal>
        <Reveal y={14}>
          <LabRunner />
        </Reveal>
      </section>

      {/* Free kit */}
      {freeKit && (
        <Reveal y={16}>
          <section
            aria-label="The free kit"
            className="card-teal mt-14 rounded-2xl p-8 sm:p-10"
          >
            <p className="eyebrow text-white/75">Free learning kit · lifetime access</p>
            <h2 className="mt-3 max-w-2xl font-serif text-[clamp(1.5rem,3.2vw,2.1rem)] font-semibold leading-tight">
              {freeKit.name}
            </h2>
            <p className="mt-3 max-w-2xl text-[14.5px] leading-relaxed text-white/85">{freeKit.blurb}</p>
            <ul className="mt-5 grid gap-2 sm:grid-cols-2">
              {freeKit.features.map((f) => (
                <li key={f} className="flex items-center gap-2 text-[13.5px] text-white/90">
                  <span className="h-1.5 w-1.5 rounded-full bg-gold" aria-hidden />
                  {f}
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button asChild size="lg" variant="secondary" className="h-11">
                <a
                  href={`https://wa.me/919030797908?text=${encodeURIComponent('I want to enroll in the Free Kit (Depth Demonstration) on Veda Vedya.')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Login for free access
                </a>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="h-11 border border-white/40 bg-transparent text-white hover:bg-white/10"
                onClick={() => setView('courses')}
              >
                See all programmes
                <ArrowRight className="ml-1.5 h-4 w-4" aria-hidden />
              </Button>
            </div>
          </section>
        </Reveal>
      )}

      {/* Next step */}
      <Reveal y={16}>
        <section className="mt-14 rounded-2xl bg-primary p-8 text-center text-primary-foreground sm:p-10">
          <p className="eyebrow text-gold">Next step</p>
          <h2 className="mx-auto mt-3 max-w-2xl font-serif text-[clamp(1.5rem,3.2vw,2.1rem)] font-semibold leading-tight">
            You have run the method once. Now run it on the full syllabus.
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-[14.5px] leading-relaxed text-primary-foreground/80">
            {freeKit ? freeKit.access : ''} — and the flagship programmes carry it across every
            layer, from {inr(2360)} notes to the {inr(34999)} complete GS architecture.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button size="lg" variant="secondary" className="h-11" onClick={() => setView('courses')}>
              Explore Courses
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="h-11 border border-gold/70 bg-transparent text-primary-foreground hover:bg-primary-foreground/10"
              onClick={() => setView('syllabus')}
            >
              Review the syllabus
            </Button>
          </div>
        </section>
      </Reveal>
    </div>
  );
}
