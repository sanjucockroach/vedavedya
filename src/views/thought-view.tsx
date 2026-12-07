'use client';

import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Lock, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Reveal } from '@/components/custom/reveal';
import { useApp } from '@/lib/store';
import { THOUGHT_EDITIONS, type ThoughtEdition } from '@/data/editions';

function EditionCard({ edition }: { edition: ThoughtEdition }) {
  const [open, setOpen] = useState(false);
  return (
    <article
      className={
        edition.latest
          ? 'card-navy overflow-hidden rounded-xl'
          : 'rounded-xl border border-border bg-card'
      }
    >
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex w-full flex-wrap items-center justify-between gap-3 p-5 text-left transition-colors duration-150 hover:bg-white/5"
      >
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={
                edition.latest
                  ? 'date-pill rounded-full px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.16em]'
                  : 'rounded-full border border-gold/50 bg-secondary/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.16em] text-gold-ink'
              }
            >
              {edition.latest ? 'Today' : 'Previous edition'}
            </span>
            <span
              className={
                edition.latest
                  ? 'font-mono text-[11px] text-white/70'
                  : 'font-mono text-[11px] text-muted-foreground'
              }
            >
              {edition.displayDate}
            </span>
          </div>
          <h3
            className={
              edition.latest
                ? 'mt-2 font-serif text-xl font-semibold leading-snug text-white'
                : 'mt-2 font-serif text-xl font-semibold leading-snug'
            }
          >
            {edition.title}
          </h3>
        </div>
        <span
          className={
            edition.latest
              ? 'shrink-0 rounded-full border border-white/30 bg-white/10 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-white'
              : 'shrink-0 rounded-full border border-gold/50 bg-secondary/10 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em]'
          }
        >
          {open ? 'Close' : 'Open'}
        </span>
      </button>
      {open && (
        <div
          className={
            edition.latest
              ? 'border-t border-white/15 px-5 pb-6 pt-4 text-white/90'
              : 'border-t border-border bg-muted/30 px-5 pb-6 pt-4'
          }
        >
          <p className="eyebrow text-[10px] text-gold-ink">The one idea</p>
          <p className="mt-2 font-serif text-[1.15rem] italic leading-snug">{edition.idea}</p>
          <p className="mt-4 text-[14px] leading-relaxed">{edition.body}</p>
          <div className="mt-4 rounded-lg bg-background/15 p-4 dark:bg-black/20">
            <p className="eyebrow text-[10px] text-gold-ink">Practice today</p>
            <p className="mt-1.5 text-[13.5px] leading-relaxed">{edition.practice}</p>
          </div>
        </div>
      )}
    </article>
  );
}

export function ThoughtView() {
  const setView = useApp((s) => s.setView);
  const [query, setQuery] = useState('');
  const [range, setRange] = useState<'all' | 'today' | 'yesterday' | 'week'>('all');

  const filtered = useMemo(() => {
    let list = THOUGHT_EDITIONS;
    if (range === 'today') list = list.filter((e) => e.latest);
    if (range === 'yesterday') list = list.filter((e) => e.displayDate.includes('6 December'));
    if (range === 'week') list = list.filter((e) => e.date >= '2026-12-01');
    const q = query.trim().toLowerCase();
    if (q) list = list.filter((e) => (e.title + ' ' + e.idea).toLowerCase().includes(q));
    return list;
  }, [query, range]);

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
        <p className="eyebrow mt-4 text-gold-ink">Judgment Under Uncertainty</p>
        <h1 className="mt-3 font-serif text-[clamp(1.9rem,4.4vw,3rem)] font-semibold leading-[1.1]">
          Thought of the Day
        </h1>
        <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-muted-foreground">
          One disciplined idea each day — to train how you think when options look equally
          plausible. Free for everyone. Browse by date or search.
        </p>
        <div className="gold-rule mt-4" />
      </Reveal>

      {/* Filters */}
      <Reveal y={14}>
        <div className="mt-6 flex flex-wrap items-center gap-2">
          {(
            [
              ['all', 'All Editions'],
              ['today', 'Today'],
              ['yesterday', 'Yesterday'],
              ['week', 'Last 7 Days'],
            ] as const
          ).map(([key, label]) => (
            <Button
              key={key}
              size="sm"
              variant={range === key ? 'secondary' : 'ghost'}
              className="h-9"
              onClick={() => setRange(key)}
              aria-pressed={range === key}
            >
              {label}
            </Button>
          ))}
          <div className="relative ml-auto w-full sm:w-64">
            <Search
              className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden
            />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search editions"
              aria-label="Search editions"
              className="h-9 pl-8"
            />
          </div>
        </div>
        <p className="mt-2.5 font-mono text-[11.5px] text-muted-foreground" aria-live="polite">
          Showing {filtered.length} of 91 editions — the full archive lives on the live platform.
        </p>
      </Reveal>

      {/* Editions */}
      <section aria-label="Thought editions" className="mt-6 space-y-3.5">
        {filtered.length === 0 ? (
          <p className="rounded-xl border border-dashed border-border p-8 text-center text-sm text-muted-foreground">
            No edition matches that search in this preview archive.
          </p>
        ) : (
          <Reveal group gap={90} className="space-y-3.5">
            {filtered.map((edition) => (
              <EditionCard key={edition.id} edition={edition} />
            ))}
          </Reveal>
        )}
      </section>

      {/* Locked archive CTA */}
      <Reveal y={14}>
        <div className="mt-10 flex flex-col items-center gap-3 rounded-2xl border border-dashed border-gold/50 bg-secondary/5 p-8 text-center">
          <Lock className="h-6 w-6 text-gold-ink" aria-hidden />
          <p className="font-serif text-lg font-semibold">The 90-day archive is on the live platform</p>
          <p className="max-w-lg text-[13.5px] leading-relaxed text-muted-foreground">
            91 editions of one disciplined idea a day — dated, searchable, and free to read inside
            the platform. Enrollment for programmes is institute-managed on WhatsApp.
          </p>
          <div className="mt-2 flex flex-wrap justify-center gap-3">
            <Button
              variant="outline"
              className="h-10"
              onClick={() => setView('dhatu')}
            >
              Open Dhatu of the Week
              <ArrowRight className="ml-1 h-4 w-4" aria-hidden />
            </Button>
            <Button className="h-10" onClick={() => setView('courses')}>
              Explore Courses
            </Button>
          </div>
        </div>
      </Reveal>
    </div>
  );
}
