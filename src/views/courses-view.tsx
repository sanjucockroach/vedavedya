'use client';

import { useState } from 'react';
import { ArrowRight, Check, ListChecks, Plus, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Reveal } from '@/components/custom/reveal';
import { useApp } from '@/lib/store';
import { COURSES, inr, type Course } from '@/data/courses';
import { BRAND } from '@/data/site';

const THEME_ACCENT: Record<Course['theme'], string> = {
  navy: 'text-gold-ink',
  teal: 'text-gold-ink',
  brown: 'text-gold-ink',
  gold: 'text-gold-ink',
};

function CourseCard({ course }: { course: Course }) {
  const addToEnrolment = useApp((s) => s.addToEnrolment);
  const enrolment = useApp((s) => s.enrolment);
  const added = enrolment.items.includes(course.id);
  const isFree = course.price === 0;

  return (
    <article className="flex flex-col rounded-xl border border-border bg-card">
      <div className="flex flex-1 flex-col p-6">
        {course.badge && (
          <p className={`font-mono text-[10px] uppercase tracking-[0.18em] ${THEME_ACCENT[course.theme]}`}>
            {course.badge}
          </p>
        )}
        <h3 className="mt-2 font-serif text-xl font-semibold leading-snug">{course.name}</h3>
        <p className="mt-1.5 font-mono text-[10.5px] leading-relaxed text-muted-foreground">
          {course.layers}
        </p>
        <p className="mt-3 flex-1 text-[13.5px] leading-relaxed text-muted-foreground">{course.blurb}</p>
        <ul className="mt-4 space-y-1.5">
          {course.features.map((f) => (
            <li key={f} className="flex items-start gap-2 text-[13px] leading-snug">
              <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold-ink" aria-hidden />
              {f}
            </li>
          ))}
        </ul>
      </div>
      <div className="border-t border-border px-6 py-4">
        <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
          {isFree ? (
            <span className="font-serif text-2xl font-semibold text-gold-ink">Free</span>
          ) : (
            <>
              <span className="font-serif text-2xl font-semibold">{inr(course.price)}</span>
              {course.originalPrice && (
                <span className="font-mono text-[13px] text-muted-foreground line-through">
                  {inr(course.originalPrice)}
                </span>
              )}
              {course.priceNote && (
                <span className="rounded-full bg-secondary/15 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-gold-ink">
                  {course.priceNote}
                </span>
              )}
            </>
          )}
          {course.laterPrice && (
            <span className="font-mono text-[11px] text-muted-foreground">
              Later {inr(course.laterPrice)}
            </span>
          )}
        </div>
        <p className="mt-1 font-mono text-[11px] text-muted-foreground">{course.access}</p>
        <div className="mt-3 flex gap-2">
          {isFree ? (
            <Button asChild size="sm" className="h-9 flex-1">
              <a
                href={`https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(
                  `I want to enroll in the Free Kit (${course.name}) on Veda Vedya.`,
                )}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Sparkles className="mr-1.5 h-3.5 w-3.5" aria-hidden />
                Login for free access
              </a>
            </Button>
          ) : (
            <>
              <Button
                size="sm"
                variant="outline"
                className="h-9 flex-1"
                onClick={() => addToEnrolment(course.id)}
                disabled={added}
                aria-label={added ? `${course.name} added to list` : `Add ${course.name} to list`}
              >
                {added ? (
                  <>
                    <Check className="mr-1.5 h-3.5 w-3.5" aria-hidden />
                    On your list
                  </>
                ) : (
                  <>
                    <Plus className="mr-1.5 h-3.5 w-3.5" aria-hidden />
                    Add to list
                  </>
                )}
              </Button>
              <Button asChild size="sm" variant="ghost" className="h-9 flex-1">
                <a
                  href={`https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(
                    `I want to enroll in ${course.name} (${inr(course.price)}) on Veda Vedya.`,
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Sign in to Enroll
                </a>
              </Button>
            </>
          )}
        </div>
      </div>
    </article>
  );
}

export function CoursesView() {
  const setView = useApp((s) => s.setView);
  const setEnrolmentOpen = useApp((s) => s.setEnrolmentOpen);
  const enrolment = useApp((s) => s.enrolment);
  const [filter, setFilter] = useState<'all' | 'flagship' | 'prelims' | 'mains' | 'free'>('all');

  const filtered = COURSES.filter((c) => {
    if (filter === 'all') return true;
    if (filter === 'free') return c.price === 0;
    if (filter === 'flagship') return c.id === 'vedya-self-study-ecosystem' || c.id === 'rudvedam-complete-gs';
    if (filter === 'prelims') return c.id.includes('uncertainty') || c.id.includes('test-series') || c.id.includes('anthropology');
    return c.id === 'mains-mind' || c.id === 'rudvedam-complete-gs';
  });

  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <Reveal y={16}>
        <p className="eyebrow text-gold-ink">Programmes</p>
        <h1 className="mt-3 max-w-3xl font-serif text-[clamp(1.9rem,4.4vw,3rem)] font-semibold leading-[1.1]">
          Published Courses
        </h1>
        <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-muted-foreground">
          Start with programmes currently open for enrollment on the platform. Each lists its
          layer coverage, features and published price. Compose your enrolment list and the desk
          completes institute-managed enrollment on WhatsApp.
        </p>
        <div className="gold-rule mt-4" />
      </Reveal>

      {/* Filter row */}
      <Reveal y={14}>
        <div className="mt-6 flex flex-wrap items-center gap-2" role="group" aria-label="Filter programmes">
          {(
            [
              ['all', 'All programmes'],
              ['flagship', 'Flagship GS'],
              ['prelims', 'Prelims & Optional'],
              ['mains', 'Mains'],
              ['free', 'Free'],
            ] as const
          ).map(([key, label]) => (
            <Button
              key={key}
              size="sm"
              variant={filter === key ? 'secondary' : 'ghost'}
              className="h-9"
              onClick={() => setFilter(key)}
              aria-pressed={filter === key}
            >
              {label}
            </Button>
          ))}
          {enrolment.items.length > 0 && (
            <Button size="sm" className="ml-auto h-9" onClick={() => setEnrolmentOpen(true)}>
              <ListChecks className="mr-1.5 h-4 w-4" aria-hidden />
              Enrolment list · {enrolment.items.length}
            </Button>
          )}
        </div>
      </Reveal>

      {/* Grid */}
      <section aria-label="Course catalogue" className="mt-8">
        <Reveal group gap={110} className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </Reveal>
      </section>

      {/* Enrollment path */}
      <Reveal y={16}>
        <section
          aria-label="How enrollment works"
          className="mt-14 rounded-2xl border border-gold/50 bg-secondary/10 p-8"
        >
          <h2 className="font-serif text-[clamp(1.4rem,3vw,1.9rem)] font-semibold">
            How enrollment works
          </h2>
          <ol className="mt-4 space-y-2.5 text-[14px] leading-relaxed text-muted-foreground">
            <li className="flex gap-3">
              <span className="font-mono font-medium text-gold-ink">01</span>
              Add programmes to your enrolment list here — published prices, no hidden charges.
            </li>
            <li className="flex gap-3">
              <span className="font-mono font-medium text-gold-ink">02</span>
              Send the list to the desk on WhatsApp, or write to {BRAND.email}.
            </li>
            <li className="flex gap-3">
              <span className="font-mono font-medium text-gold-ink">03</span>
              Create your account — an administrator completes enrollment after registration, and
              your units unlock.
            </li>
          </ol>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button asChild className="h-10">
              <a href={BRAND.whatsappUrl} target="_blank" rel="noopener noreferrer">
                WhatsApp the desk
              </a>
            </Button>
            <Button variant="outline" className="h-10" onClick={() => setView('help')}>
              Read enrollment FAQ
              <ArrowRight className="ml-1.5 h-4 w-4" aria-hidden />
            </Button>
          </div>
        </section>
      </Reveal>
    </div>
  );
}
