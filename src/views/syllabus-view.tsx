'use client';

import { useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Reveal } from '@/components/custom/reveal';
import { useApp } from '@/lib/store';
import { PAPERS, OPTIONAL_NOTE, type Paper } from '@/data/syllabus';

function PaperCard({
  paper,
  open,
  onToggle,
}: {
  paper: Paper;
  open: boolean;
  onToggle: () => void;
}) {
  return (
    <article className="overflow-hidden rounded-xl border border-border bg-card">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className="flex w-full flex-wrap items-center justify-between gap-3 p-6 text-left transition-colors duration-150 hover:bg-muted/50"
      >
        <div className="min-w-0">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-gold-ink">
            {paper.stage}
          </p>
          <h3 className="mt-1.5 font-serif text-xl font-semibold leading-snug">{paper.name}</h3>
          <p className="mt-1 font-mono text-[11.5px] text-muted-foreground">{paper.marks}</p>
        </div>
        <span className="rounded-full border border-gold/50 bg-secondary/10 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em]">
          {open ? 'Close syllabus' : 'Open syllabus'}
        </span>
      </button>
      {open && (
        <div className="border-t border-border bg-muted/30 px-6 py-5">
          <p className="text-[14px] leading-relaxed text-muted-foreground">{paper.blurb}</p>
          <ul className="mt-4 space-y-2.5">
            {paper.subjects.map((s) => (
              <li key={s.name} className="flex items-start gap-2.5 text-[13.5px] leading-relaxed">
                <ArrowRight className="mt-1 h-3.5 w-3.5 shrink-0 text-gold-ink" aria-hidden />
                <span>
                  {s.name}
                  {s.note && <span className="text-muted-foreground"> — {s.note}</span>}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </article>
  );
}

export function SyllabusView() {
  const setView = useApp((s) => s.setView);
  const [stage, setStage] = useState<'all' | 'Prelims' | 'Mains'>('all');
  const [openId, setOpenId] = useState<string | null>('prelims-gs');

  const papers = PAPERS.filter((p) => stage === 'all' || p.stage === stage);

  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <Reveal y={16}>
        <p className="eyebrow text-gold-ink">Syllabus</p>
        <h1 className="mt-3 max-w-3xl font-serif text-[clamp(1.9rem,4.4vw,3rem)] font-semibold leading-[1.1]">
          The examination, paper by paper
        </h1>
        <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-muted-foreground">
          Published examination syllabi with papers and subjects. Choose an examination, open a
          paper, review the syllabus — the map of everything the five-layer framework trains.
        </p>
        <div className="gold-rule mt-4" />
      </Reveal>

      {/* How to use */}
      <Reveal group gap={90} className="mt-8 grid gap-4 sm:grid-cols-3">
        {[
          ['01', 'Choose an examination'],
          ['02', 'Open a paper / subject'],
          ['03', 'Review the syllabus'],
        ].map(([n, label]) => (
          <div key={n} className="flex items-center gap-3 rounded-xl bg-card p-4 border border-border">
            <span className="font-mono text-sm font-medium text-gold-ink">{n}</span>
            <p className="text-[14px] font-medium">{label}</p>
          </div>
        ))}
      </Reveal>

      {/* Stage filter */}
      <Reveal y={14}>
        <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Filter by stage">
          {(['all', 'Prelims', 'Mains'] as const).map((s) => (
            <Button
              key={s}
              size="sm"
              variant={stage === s ? 'secondary' : 'ghost'}
              className="h-9"
              onClick={() => setStage(s)}
              aria-pressed={stage === s}
            >
              {s === 'all' ? 'All papers' : s}
            </Button>
          ))}
          <span className="ml-auto self-center font-mono text-[11px] text-muted-foreground">
            UPSC · {stage === 'all' ? `${PAPERS.length} papers` : `${papers.length} papers`}
          </span>
        </div>
      </Reveal>

      {/* Papers */}
      <section aria-label="Examination papers" className="mt-6 space-y-4">
        <Reveal group gap={110} className="space-y-4">
          {papers.map((paper) => (
            <PaperCard
              key={paper.id}
              paper={paper}
              open={openId === paper.id}
              onToggle={() => setOpenId(openId === paper.id ? null : paper.id)}
            />
          ))}
        </Reveal>
      </section>

      {/* Optional */}
      <Reveal y={16}>
        <section
          aria-label="Optional subject"
          className="mt-10 flex flex-col gap-4 rounded-2xl bg-primary p-7 text-primary-foreground sm:flex-row sm:items-center sm:justify-between"
        >
          <div>
            <p className="eyebrow text-gold">Optional</p>
            <h2 className="mt-2 font-serif text-xl font-semibold">{OPTIONAL_NOTE.title}</h2>
            <p className="mt-1.5 max-w-xl text-[14px] leading-relaxed text-primary-foreground/80">
              {OPTIONAL_NOTE.line}
            </p>
          </div>
          <Button variant="secondary" className="h-10 shrink-0" onClick={() => setView('courses')}>
            <FileText className="mr-1.5 h-4 w-4" aria-hidden />
            Anthropology Notes
          </Button>
        </section>
      </Reveal>

      <Reveal y={14}>
        <div className="mt-10 text-center">
          <Button variant="outline" className="h-10" onClick={() => setView('why')}>
            <BookOpen className="mr-1.5 h-4 w-4" aria-hidden />
            Back to the method
          </Button>
        </div>
      </Reveal>
    </div>
  );
}
