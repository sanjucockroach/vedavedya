'use client';

import { Clock, FileText, Globe, Mail, MessageCircle, Phone } from 'lucide-react';
import { BRAND } from '@/data/site';
import { Reveal } from '@/components/custom/reveal';

const LINK_CLASS =
  'rounded-sm font-medium hover:text-foreground hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring';

export function ContactView() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <Reveal y={16}>
        <p className="eyebrow text-gold-ink">Contact</p>
        <h1 className="mt-3 font-serif text-[clamp(1.9rem,4.4vw,3rem)] font-semibold leading-[1.1]">
          Reach the platform team
        </h1>
        <div className="gold-rule mt-4" />
        <p className="mt-5 max-w-2xl text-[15.5px] leading-relaxed text-muted-foreground">
          For enrollment, queries, technical issues, or general support, the desk
          answers through the channels below. Email is the preferred mode of contact.
        </p>
      </Reveal>

      <section aria-label="Contact channels" className="mt-10">
        <Reveal group gap={110} className="grid gap-6 lg:grid-cols-2">
          <article className="rounded-xl border border-border bg-card p-6">
            <h2 className="flex items-center gap-2 font-serif text-lg font-semibold">
              <Mail className="h-4.5 w-4.5 text-gold-ink" aria-hidden />
              Support Email
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              For course access, technical issues, or general support.
            </p>
            <a
              href={`mailto:${BRAND.supportEmail}`}
              className="mt-4 inline-block rounded-sm font-mono text-[13.5px] font-medium text-gold-ink hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring"
            >
              {BRAND.supportEmail}
            </a>
          </article>

          <article className="rounded-xl border border-border bg-card p-6">
            <h2 className="flex items-center gap-2 font-serif text-lg font-semibold">
              <Mail className="h-4.5 w-4.5 text-gold-ink" aria-hidden />
              Contact Email
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              For general enquiries, updates, or communication.
            </p>
            <a
              href={`mailto:${BRAND.email}`}
              className="mt-4 inline-block rounded-sm font-mono text-[13.5px] font-medium text-gold-ink hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring"
            >
              {BRAND.email}
            </a>
          </article>

          <article className="rounded-xl border border-border bg-card p-6">
            <h2 className="flex items-center gap-2 font-serif text-lg font-semibold">
              <Phone className="h-4.5 w-4.5 text-gold-ink" aria-hidden />
              Additional contact
            </h2>
            <ul className="mt-3 space-y-2.5 text-sm">
              <li className="flex items-center gap-2">
                <MessageCircle className="h-4 w-4 shrink-0 text-secondary" aria-hidden />
                <a
                  href={BRAND.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={LINK_CLASS}
                >
                  WhatsApp: {BRAND.phone}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Globe className="h-4 w-4 shrink-0 text-secondary" aria-hidden />
                <a
                  href={BRAND.liveSite}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={LINK_CLASS}
                >
                  {BRAND.website}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-secondary" aria-hidden />
                <span className="text-muted-foreground">
                  Support Hours: Monday to Saturday, 10:00 AM &ndash; 6:00 PM IST
                </span>
              </li>
            </ul>
          </article>

          <article className="rounded-xl border border-border bg-card p-6">
            <h2 className="flex items-center gap-2 font-serif text-lg font-semibold">
              <FileText className="h-4.5 w-4.5 text-gold-ink" aria-hidden />
              Refund and policy queries
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              For any queries related to policies or refunds, please contact us
              through our official email. All requests are reviewed as per standard
              guidelines.
            </p>
            <a
              href={`mailto:${BRAND.supportEmail}`}
              className="mt-4 inline-block rounded-sm font-mono text-[13.5px] font-medium text-gold-ink hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring"
            >
              {BRAND.supportEmail}
            </a>
          </article>
        </Reveal>
      </section>

      <section aria-label="Contact format" className="mt-8">
        <Reveal y={14}>
          <div className="rounded-xl border border-border border-t-2 border-t-gold bg-card p-6 sm:p-8">
            <h2 className="font-serif text-xl font-semibold">Contact format</h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
              To help us assist you efficiently, include the following details when
              contacting us:
            </p>
            <ul className="mt-5 space-y-2.5">
              {['Name:', 'Email:', 'Mobile:', 'Course / Package:', 'Message:'].map(
                (line) => (
                  <li
                    key={line}
                    className="flex items-center gap-2.5 font-mono text-[13px] tracking-wide text-foreground/85"
                  >
                    <span className="text-gold-ink" aria-hidden>
                      &mdash;
                    </span>
                    <span>{line}</span>
                  </li>
                ),
              )}
            </ul>
          </div>
        </Reveal>
      </section>

      <section aria-label="Support principles" className="mt-8">
        <Reveal group gap={110} className="flex flex-wrap gap-3">
          {['Clear communication.', 'Verified processes.', 'Transparent support.'].map(
            (chip) => (
              <span
                key={chip}
                className="rounded-full border border-border bg-background px-4 py-1.5 font-mono text-[12px] tracking-wide text-foreground/80"
              >
                {chip}
              </span>
            ),
          )}
        </Reveal>
        <Reveal y={12} className="mt-6">
          <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
            We are committed to maintaining a reliable and structured support system
            for all learners. For the best support experience, please contact us with
            complete and accurate details.
          </p>
        </Reveal>
      </section>
    </div>
  );
}
