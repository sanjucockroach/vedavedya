'use client';

import { HelpCircle } from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { FAQS } from '@/data/faqs';
import { Reveal } from '@/components/custom/reveal';
import { useApp } from '@/lib/store';

export function HelpView() {
  const setView = useApp((s) => s.setView);

  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <Reveal y={16}>
        <p className="eyebrow text-gold-ink">STILL NEED ANSWERS</p>
        <h1 className="mt-3 font-serif text-[clamp(1.9rem,4.4vw,3rem)] font-semibold leading-[1.1]">
          Help &amp; FAQ
        </h1>
        <div className="gold-rule mt-4" />
        <p className="mt-5 max-w-2xl text-[15.5px] leading-relaxed text-muted-foreground">
          Browse the questions students ask most about courses, access, notes and
          assessments. Published answers come from the platform's own documentation.
        </p>
      </Reveal>

      <section aria-label="Frequently asked questions" className="mt-10">
        <Reveal y={14}>
          <div className="rounded-xl border border-border bg-card p-4 sm:p-6">
            <Accordion type="single" collapsible>
              {FAQS.map((faq, index) => (
                <AccordionItem key={faq.q} value={`faq-${index}`}>
                  <AccordionTrigger className="text-left text-[15px] font-medium leading-snug">
                    {faq.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                    {faq.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </Reveal>
      </section>

      <section aria-label="Further assistance" className="mt-8">
        <Reveal y={14}>
          <div className="rounded-xl border border-border bg-card p-6 sm:p-8">
            <h2 className="flex items-center gap-2 font-serif text-xl font-semibold">
              <HelpCircle className="h-5 w-5 text-gold-ink" aria-hidden />
              Still need help?
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
              Visit the Contact page or browse available courses.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Button onClick={() => setView('contact')}>Contact the desk</Button>
              <Button variant="outline" onClick={() => setView('courses')}>
                Browse courses
              </Button>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
