'use client';

import { useEffect, useLayoutEffect, useRef } from 'react';
import type { ElementType, ReactNode } from 'react';
import { animate, stagger as staggerFn, utils } from 'animejs';

export function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

/**
 * Client components are still server-rendered by Next.js, where
 * useLayoutEffect is a no-op that logs a React warning — pick the right
 * effect per environment (layout timing on the client, effect on the server).
 */
const useIsomorphicLayoutEffect =
  typeof window !== 'undefined' ? useLayoutEffect : useEffect;

interface RevealProps {
  children: ReactNode;
  className?: string;
  /** Start delay in ms — for hand-tuned choreography (hero scenes). */
  delay?: number;
  /** Vertical travel in px. */
  y?: number;
  /** Reveal direct children one after another instead of the wrapper itself. */
  group?: boolean;
  /** Milliseconds between grouped children. */
  gap?: number;
  /** Only reveal once the element has been on screen for this fraction. */
  threshold?: number;
  as?: ElementType;
}

/**
 * Scroll-triggered entrance, driven by anime.js.
 * Content stays server-rendered (SEO-friendly); it is only faded in when it
 * enters the viewport. Respects prefers-reduced-motion.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 20,
  group = false,
  gap = 80,
  threshold = 0.12,
  as,
}: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const Tag = (as ?? 'div') as 'div';

  useIsomorphicLayoutEffect(() => {
    const el = ref.current;

    /* Arm the CSS fail-safe: while this class is absent (JS broken, stale
       bundle, interrupted hydration) the stylesheet forces every .reveal-root
       visible. Once armed, the JS-driven reveal takes over. */
    if (typeof document !== 'undefined') {
      document.documentElement.classList.add('reveal-armed');
    }

    if (!el) return;

    /* Fail-safe: a reveal bug must never permanently hide content. */
    const forceVisible = () => {
      el.style.opacity = '1';
      if (group) {
        Array.from(el.children).forEach((child) => {
          (child as HTMLElement).style.opacity = '1';
          (child as HTMLElement).style.transform = '';
        });
      }
    };

    if (prefersReducedMotion()) {
      el.style.opacity = '1';
      return;
    }

    let targets: Element[] = [];
    try {
      targets = group ? Array.from(el.children) : [el];
      utils.set(targets, { opacity: 0, y });
    } catch {
      forceVisible();
      return;
    }

    let animation: ReturnType<typeof animate> | null = null;
    let revealed = false;
    let raf = 0;

    /* Tall containers (long article stacks) can never reach a percentage
       threshold — fall back to firing as soon as their top edge enters. */
    const isTall = el.getBoundingClientRect().height > window.innerHeight * 0.75;

    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        fire();
      },
      { threshold: isTall ? 0 : threshold, rootMargin: '0px 0px -6% 0px' },
    );

    const stop = () => {
      io.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };

    const fire = () => {
      if (revealed) return;
      revealed = true;
      stop();
      /* The wrapper carries inline opacity:0 from SSR (flash guard).
         In group mode only the children stagger, so the wrapper must be
         lifted explicitly — otherwise the whole section stays invisible. */
      if (group) el.style.opacity = '1';
      try {
        animation = animate(targets, {
          opacity: [0, 1],
          y: [y, 0],
          duration: 760,
          delay: group ? staggerFn(Math.min(gap, 620 / targets.length)) : delay,
          ease: 'outExpo',
        });
      } catch {
        forceVisible();
      }
    };

    /* Scroll fallback: an instant jump (End key, anchor link, find-in-page)
       can carry an element past the viewport without it ever intersecting
       the fold line, which would leave it hidden forever. Any element whose
       top edge rises above the fold is revealed too. */
    const check = () => {
      if (revealed) return;
      raf = 0;
      if (el.getBoundingClientRect().top < window.innerHeight * 0.94) fire();
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(check);
    };

    try {
      io.observe(el);
    } catch {
      forceVisible();
      return;
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    check();

    return () => {
      stop();
      animation?.pause();
    };
  }, [delay, y, group, gap, threshold]);

  return (
    <Tag
      ref={ref}
      className={className ? `${className} reveal-root` : 'reveal-root'}
      style={{ opacity: 0 }}
    >
      {children}
    </Tag>
  );
}
