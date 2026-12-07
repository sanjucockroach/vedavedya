'use client';

import { ChevronRight, ScrollText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { BRAND } from '@/data/site';
import { Reveal } from '@/components/custom/reveal';
import { useApp } from '@/lib/store';

const SECTIONS: Array<{ n: string; title: string; paragraphs: string[] }> = [
  {
    n: '01',
    title: 'Accounts and enrollment',
    paragraphs: [
      'Accounts are institute-managed: you register, and an administrator completes enrollment for each programme.',
      'Enrollment may be revoked for misuse; locked units reflect inactive or revoked enrollment.',
    ],
  },
  {
    n: '02',
    title: 'Access and previews',
    paragraphs: [
      'Free Preview units are open without enrollment.',
      'Enrolled Only units require active enrollment in that course.',
      'Access validity (1 year or lifetime) is stated on each programme.',
    ],
  },
  {
    n: '03',
    title: 'Content and copyright',
    paragraphs: [
      "Course content, notes, assessments and the learning method are the institute's published material.",
      'Downloading, redistributing or reselling platform content outside the secured viewer is not permitted.',
    ],
  },
  {
    n: '04',
    title: 'Fair use',
    paragraphs: [
      'One learner per account.',
      'Do not share accounts, scrape the platform, or attempt to bypass enrollment checks.',
    ],
  },
];

export function TermsView() {
  const setView = useApp((s) => s.setView);

  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <Reveal y={16}>
        <p className="eyebrow text-gold-ink">FAIR USE, SERIOUS PREPARATION</p>
        <h1 className="mt-3 font-serif text-[clamp(1.9rem,4.4vw,3rem)] font-semibold leading-[1.1]">
          Terms of Use
        </h1>
        <div className="gold-rule mt-4" />
        <p className="mt-4 font-mono text-[11.5px] tracking-[0.14em] text-muted-foreground">
          Effective: December 2026
        </p>
        <p className="mt-5 max-w-2xl text-[15.5px] leading-relaxed text-muted-foreground">
          These terms govern the use of the Veda Vedya learning platform. By creating
          an account you accept them.
        </p>
      </Reveal>

      <section aria-label="Terms of use sections" className="mt-10 max-w-3xl">
        <Reveal group gap={110} className="space-y-10">
          {SECTIONS.map((section) => (
            <div key={section.n}>
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-[12px] tracking-[0.12em] text-gold-ink">
                  {section.n}
                </span>
                <h2 className="font-serif text-xl font-semibold sm:text-2xl">
                  {section.title}
                </h2>
              </div>
              <div className="mt-3 space-y-3.5">
                {section.paragraphs.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="text-[15px] leading-relaxed text-muted-foreground"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          ))}

          <div>
            <div className="flex items-baseline gap-3">
              <span className="font-mono text-[12px] tracking-[0.12em] text-gold-ink">
                05
              </span>
              <h2 className="font-serif text-xl font-semibold sm:text-2xl">Refunds</h2>
            </div>
            <div className="mt-3 space-y-3.5">
              <p className="text-[15px] leading-relaxed text-muted-foreground">
                Refund requests are reviewed through the official email as per
                standard guidelines.
              </p>
              <p className="text-[15px] leading-relaxed text-muted-foreground">
                Write to{' '}
                <a
                  href={`mailto:${BRAND.supportEmail}`}
                  className="rounded-sm font-medium text-foreground underline underline-offset-4 hover:text-gold-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring"
                >
                  {BRAND.supportEmail}
                </a>{' '}
                with your name, email, mobile, course and message.
              </p>
            </div>
          </div>

          <div>
            <div className="flex items-baseline gap-3">
              <span className="font-mono text-[12px] tracking-[0.12em] text-gold-ink">
                06
              </span>
              <h2 className="font-serif text-xl font-semibold sm:text-2xl">
                Disclaimer
              </h2>
            </div>
            <div className="mt-3 space-y-3.5">
              <p className="text-[15px] leading-relaxed text-muted-foreground">
                {BRAND.disclaimer}
              </p>
              <p className="text-[15px] leading-relaxed text-muted-foreground">
                The platform publishes preparation content as published by the
                institute; syllabus references follow the examination as published by
                UPSC.
              </p>
            </div>
          </div>
        </Reveal>
      </section>

      <section aria-label="Related pages" className="mt-12">
        <Reveal y={14}>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-3 rounded-xl border border-border bg-card p-6">
            <p className="eyebrow text-muted-foreground">Related</p>
            <div className="flex flex-wrap gap-3">
              <Button variant="outline" onClick={() => setView('privacy')}>
                Privacy Policy
                <ChevronRight className="h-4 w-4 text-gold-ink" aria-hidden />
              </Button>
              <Button variant="outline" onClick={() => setView('help')}>
                Help &amp; FAQ
                <ChevronRight className="h-4 w-4 text-gold-ink" aria-hidden />
              </Button>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
