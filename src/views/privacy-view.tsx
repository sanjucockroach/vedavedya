'use client';

import { ShieldCheck } from 'lucide-react';
import { BRAND } from '@/data/site';
import { Reveal } from '@/components/custom/reveal';

const SECTIONS: Array<{ n: string; title: string; paragraphs: string[] }> = [
  {
    n: '01',
    title: 'What we collect',
    paragraphs: [
      'Account basics: your name, email and mobile number at registration.',
      'Enrollment records: the programmes an administrator registers you for.',
      'Learning activity: progress through modules and assessment attempts, used to map growth.',
    ],
  },
  {
    n: '02',
    title: 'What we do not do',
    paragraphs: [
      'We do not sell learner data.',
      'We do not share your password or account details with any third party.',
      'Support messages never require your password — do not share it with anyone claiming to be support.',
    ],
  },
  {
    n: '03',
    title: 'Notes and materials',
    paragraphs: [
      "Course notes and PDFs open inside the platform's secured viewer.",
      'Public notes are marked; enrolled notes require active enrollment.',
    ],
  },
  {
    n: '04',
    title: 'Assessments',
    paragraphs: [
      'Assessment answers are checked on the server.',
      'Correct answers and explanations appear after submission, not before.',
    ],
  },
];

export function PrivacyView() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <Reveal y={16}>
        <p className="eyebrow text-gold-ink">YOUR DATA, YOUR PLATFORM</p>
        <h1 className="mt-3 font-serif text-[clamp(1.9rem,4.4vw,3rem)] font-semibold leading-[1.1]">
          Privacy Policy
        </h1>
        <div className="gold-rule mt-4" />
        <p className="mt-4 font-mono text-[11.5px] tracking-[0.14em] text-muted-foreground">
          Effective: December 2026
        </p>
        <p className="mt-5 max-w-2xl text-[15.5px] leading-relaxed text-muted-foreground">
          This preview platform stores your interactions locally on your device. The
          published Veda Vedya platform describes its own data practices below.
        </p>
      </Reveal>

      <section aria-label="Privacy policy sections" className="mt-10 max-w-3xl">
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
              <h2 className="font-serif text-xl font-semibold sm:text-2xl">Contact</h2>
            </div>
            <div className="mt-3 space-y-3.5">
              <p className="text-[15px] leading-relaxed text-muted-foreground">
                For any privacy question, write to{' '}
                <a
                  href={`mailto:${BRAND.supportEmail}`}
                  className="rounded-sm font-medium text-foreground underline underline-offset-4 hover:text-gold-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring"
                >
                  {BRAND.supportEmail}
                </a>
                .
              </p>
              <p className="text-[15px] leading-relaxed text-muted-foreground">
                Requests are reviewed as per standard guidelines within support hours:
                Monday to Saturday, 10:00 AM &ndash; 6:00 PM IST.
              </p>
            </div>
          </div>
        </Reveal>
      </section>

      <Reveal y={12} className="mt-12">
        <div className="border-t border-border pt-6">
          <p className="flex items-start gap-2 font-mono text-[11px] leading-relaxed text-muted-foreground">
            <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold-ink" aria-hidden />
            {BRAND.disclaimer}
          </p>
        </div>
      </Reveal>
    </div>
  );
}
