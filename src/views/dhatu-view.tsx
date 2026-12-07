'use client';

import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Lock, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Reveal } from '@/components/custom/reveal';
import { useApp } from '@/lib/store';
import { DHATU_EDITIONS, type DhatuEdition } from '@/data/editions';

function DhatuCard({ edition }: { edition: DhatuEdition }) {
  const [open, setOpen] = useState(false);
  return (
    <article
      className={
        edition.latest
          ? 'card-brown overflow-hidden rounded-xl'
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
              {edition.latest ? 'This week' : 'Earlier edition'}
            </span>
            <span
              className={
                edition.latest
                  ? 'font-mono text-[11px] text-white/75'
                  : 'font-mono text-[11px] text-muted-foreground'
              }
            >
              {edition.week}
            </span>
          </div>
          <h3
            className={
              edition.latest
                ? 'mt-2 font-serif text-xl font-semibold leading-snug text-white'
                : 'mt-2 font-serif text-xl font-semibold leading-snug'
            }
          >
            Dhatu of the Week — {edition.theme}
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
          <p className="text-[13.5px] leading-relaxed">{edition.intro}</p>
          <div className="mt-4 grid gap-3 md:grid-cols-3">
            {edition.entries.map((entry) => (
              <div
                key={entry.root}
                className="rounded-lg border border-white/15 bg-background/10 p-4 dark:bg-black/25"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <p className="font-serif text-xl font-semibold">{entry.root}</p>
                  <p className="font-serif text-lg text-gold-ink dark:text-gold">{entry.deva}</p>
                </div>
                <p className="mt-1 text-[13px] font-medium">{entry.meaning}</p>
                <p className="mt-2 text-[12.5px] leading-relaxed opacity-85">{entry.derivations}</p>
                <p className="mt-2.5 border-t border-white/10 pt-2.5 text-[12.5px] leading-relaxed opacity-80">
                  {entry.link}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </article>
  );
}

export function DhatuView() {
  const setView = useApp((s) => s.setView);
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return DHATU_EDITIONS;
    return DHATU_EDITIONS.filter((e) => (e.theme + ' ' + e.week).toLowerCase().includes(q));
  }, [query]);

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
        <p className="eyebrow mt-4 text-gold-ink">Root Before Recall</p>
        <h1 className="mt-3 font-serif text-[clamp(1.9rem,4.4vw,3rem)] font-semibold leading-[1.1]">
          Dhatu of the Week
        </h1>
        <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-muted-foreground">
          Three Sanskrit dhātu each week — so meaning is built from the root, not guessed from the
          surface under exam pressure.
        </p>
        <div className="gold-rule mt-4" />
      </Reveal>

      {/* Search */}
      <Reveal y={14}>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <div className="relative w-full sm:w-72">
            <Search
              className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden
            />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by theme — polity, economy…"
              aria-label="Search dhatu editions by theme"
              className="h-9 pl-8"
            />
          </div>
          <p className="font-mono text-[11.5px] text-muted-foreground" aria-live="polite">
            Showing {filtered.length} of 16 weekly editions.
          </p>
        </div>
      </Reveal>

      {/* Editions */}
      <section aria-label="Dhatu editions" className="mt-6 space-y-3.5">
        {filtered.length === 0 ? (
          <p className="rounded-xl border border-dashed border-border p-8 text-center text-sm text-muted-foreground">
            No edition matches that theme in this preview archive.
          </p>
        ) : (
          <Reveal group gap={90} className="space-y-3.5">
            {filtered.map((edition) => (
              <DhatuCard key={edition.id} edition={edition} />
            ))}
          </Reveal>
        )}
      </section>

      <Reveal y={14}>
        <div className="mt-10 flex flex-col items-center gap-3 rounded-2xl border border-dashed border-gold/50 bg-secondary/5 p-8 text-center">
          <Lock className="h-6 w-6 text-gold-ink" aria-hidden />
          <p className="font-serif text-lg font-semibold">16 editions and counting</p>
          <p className="max-w-lg text-[13.5px] leading-relaxed text-muted-foreground">
            Every week, three dhātu mapped to one GS theme — polity, economy, ethics, history,
            science and technology, IR, society, geography and governance.
          </p>
          <Button className="mt-2 h-10" onClick={() => setView('thought')}>
            Open Thought of the Day
            <ArrowRight className="ml-1 h-4 w-4" aria-hidden />
          </Button>
        </div>
      </Reveal>
    </div>
  );
}
