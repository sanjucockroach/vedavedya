'use client';

import Image from 'next/image';
import { Send, Instagram, Youtube, Smartphone, MessageCircle } from 'lucide-react';
import { useApp, ALL_VIEWS } from '@/lib/store';
import { BRAND } from '@/data/site';

/** Fixed founding-to-present year span: avoids a server/client Date mismatch
 *  at year boundaries (server UTC vs visitor timezone). */
const COPYRIGHT_YEAR = 2026;

export function SiteFooter() {
  const { setView } = useApp();

  return (
    <footer className="mt-auto border-t border-border bg-primary text-primary-foreground">
      {/* Public values strip: the civic values the syllabus itself teaches */}
      <div className="border-b border-white/10">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-6 gap-y-2 px-4 py-4 sm:px-6">
          {['Impartiality', 'Justice', 'Honesty', 'Fairness', 'Probity', 'Accountability', 'Transparency'].map(
            (v) => (
              <span
                key={v}
                className="font-mono text-[11px] uppercase tracking-[0.12em] text-primary-foreground/60"
              >
                {v}
              </span>
            ),
          )}
        </div>
      </div>

      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-[1.4fr_1fr_1.2fr]">
        <div>
          <div className="flex items-center gap-3">
            <Image
              src="/brand/logo-mark.png"
              alt="Veda Vedya circular emblem"
              width={36}
              height={36}
              className="h-9 w-9 rounded-full ring-1 ring-gold/60"
            />
            <div>
              <p className="font-serif text-lg font-semibold leading-snug">{BRAND.name}</p>
              <p className="eyebrow text-[9.5px] text-primary-foreground/60">{BRAND.motto}</p>
            </div>
          </div>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-primary-foreground/75">
            {BRAND.mission} {BRAND.tagline}.
          </p>
          <div className="mt-4 flex items-center gap-2">
            <a
              href={BRAND.social.telegram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={BRAND.social.telegramLabel}
              className="rounded-sm p-1.5 text-primary-foreground/70 hover:text-gold"
            >
              <Send className="h-4 w-4" aria-hidden />
            </a>
            <a
              href={BRAND.social.youtube}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={BRAND.social.youtubeLabel}
              className="rounded-sm p-1.5 text-primary-foreground/70 hover:text-gold"
            >
              <Youtube className="h-4 w-4" aria-hidden />
            </a>
            <a
              href={BRAND.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={BRAND.social.instagramLabel}
              className="rounded-sm p-1.5 text-primary-foreground/70 hover:text-gold"
            >
              <Instagram className="h-4 w-4" aria-hidden />
            </a>
            <a
              href={BRAND.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Veda Vedya on WhatsApp"
              className="rounded-sm p-1.5 text-primary-foreground/70 hover:text-gold"
            >
              <MessageCircle className="h-4 w-4" aria-hidden />
            </a>
          </div>
          <a
            href="https://vedavedya.com"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex items-center gap-2 rounded-sm font-mono text-[11px] uppercase tracking-[0.12em] text-primary-foreground/60 hover:text-gold"
          >
            <Smartphone className="h-3.5 w-3.5" aria-hidden />
            {BRAND.website} — the live platform
          </a>
        </div>

        <nav aria-label="Footer explore">
          <p className="eyebrow text-[10px] text-primary-foreground/60">Explore</p>
          <ul className="mt-3 space-y-2 text-sm">
            {ALL_VIEWS.filter((v) => v.column === 'explore').map((v) => (
              <li key={v.id}>
                <button
                  className="rounded-sm text-left text-primary-foreground/80 hover:text-gold hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring"
                  onClick={() => setView(v.id)}
                >
                  {v.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="eyebrow text-[10px] text-primary-foreground/60">Institute</p>
          <ul className="mt-3 space-y-2 text-sm">
            {ALL_VIEWS.filter((v) => v.column === 'institute').map((v) => (
              <li key={v.id}>
                <button
                  className="rounded-sm text-left text-primary-foreground/80 hover:text-gold hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring"
                  onClick={() => setView(v.id)}
                >
                  {v.label}
                </button>
              </li>
            ))}
          </ul>
          <ul className="mt-4 space-y-2 text-sm text-primary-foreground/70">
            <li>
              <a href={`mailto:${BRAND.email}`} className="hover:text-gold">
                {BRAND.email}
              </a>
            </li>
            <li>
              <a href={`mailto:${BRAND.supportEmail}`} className="hover:text-gold">
                {BRAND.supportEmail}
              </a>
            </li>
            <li>
              <a
                href={BRAND.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-gold"
              >
                WhatsApp {BRAND.phone}
              </a>
            </li>
            <li className="font-mono text-[11px]">{BRAND.hours}</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-4 text-center font-mono text-[11px] text-primary-foreground/60 sm:flex-row sm:px-6 sm:text-left">
          <span>
            Copyright {COPYRIGHT_YEAR} {BRAND.name}. All rights reserved.
          </span>
          <span>{BRAND.disclaimer}</span>
        </div>
      </div>
    </footer>
  );
}
