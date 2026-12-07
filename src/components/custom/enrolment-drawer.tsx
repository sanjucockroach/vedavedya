'use client';

import { X, Minus, MessageCircle, ListChecks } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet';
import { useApp } from '@/lib/store';
import { courseById, inr } from '@/data/courses';
import { BRAND } from '@/data/site';

/** Institute-managed enrollment: the list is composed here and sent to the
    admissions desk on WhatsApp — the channel the platform itself publishes. */
export function EnrolmentDrawer() {
  const { enrolment, removeFromEnrolment, setEnrolmentOpen, setView } = useApp();
  const items = enrolment.items
    .map((id) => courseById(id))
    .filter((c): c is NonNullable<typeof c> => Boolean(c));
  const total = items.reduce((sum, c) => sum + c.price, 0);

  const composeWhatsApp = () => {
    const lines = items.map((c, i) => `${i + 1}. ${c.name} — ${c.price === 0 ? 'Free' : inr(c.price)}`);
    const text = [
      'I want to enroll in the following Veda Vedya programmes:',
      '',
      ...lines,
      '',
      `Total (published prices): ${total === 0 ? 'Free' : inr(total)}`,
      '',
      'Please guide me through enrollment.',
    ].join('\n');
    return `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(text)}`;
  };

  return (
    <Sheet open={enrolment.open} onOpenChange={setEnrolmentOpen}>
      <SheetContent side="right" className="flex w-full flex-col sm:max-w-md">
        <SheetHeader className="border-b border-border">
          <SheetTitle className="flex items-center gap-2 font-serif text-lg">
            <ListChecks className="h-5 w-5 text-gold-ink" aria-hidden />
            Enrolment list
          </SheetTitle>
          <SheetDescription>
            Compose your programme list — the desk completes institute-managed enrollment on WhatsApp.
          </SheetDescription>
        </SheetHeader>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-3 px-6 text-center">
            <ListChecks className="h-10 w-10 text-muted-foreground/40" aria-hidden />
            <p className="font-serif text-lg">Your list is empty</p>
            <p className="text-sm text-muted-foreground">
              Add published programmes from the Courses page. The Free Kit costs nothing and opens lifetime access to the method.
            </p>
            <Button
              className="mt-2"
              onClick={() => {
                setEnrolmentOpen(false);
                setView('courses');
              }}
            >
              Explore courses
            </Button>
          </div>
        ) : (
          <>
            <ul className="flex-1 divide-y divide-border overflow-y-auto px-4 py-2 scroll-slim">
              {items.map((c) => (
                <li key={c.id} className="flex items-start justify-between gap-3 py-4">
                  <div>
                    <p className="font-medium leading-snug">{c.name}</p>
                    <p className="mt-0.5 font-mono text-[12px] text-muted-foreground">
                      {c.price === 0 ? 'Free · lifetime' : `${inr(c.price)} · ${c.access}`}
                    </p>
                  </div>
                  <div className="flex shrink-0 gap-1">
                    {c.price > 0 && (
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8"
                        aria-label={`Reduce ${c.name}`}
                        onClick={() => removeFromEnrolment(c.id)}
                      >
                        <Minus className="h-4 w-4" aria-hidden />
                      </Button>
                    )}
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8"
                      aria-label={`Remove ${c.name} from list`}
                      onClick={() => removeFromEnrolment(c.id)}
                    >
                      <X className="h-4 w-4" aria-hidden />
                    </Button>
                  </div>
                </li>
              ))}
            </ul>
            <div className="border-t border-border px-4 py-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Published total</span>
                <span className="font-serif text-xl font-semibold">{total === 0 ? 'Free' : inr(total)}</span>
              </div>
              <Button asChild className="mt-3 h-11 w-full">
                <a href={composeWhatsApp()} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="mr-2 h-4 w-4" aria-hidden />
                  Request enrollment on WhatsApp
                </a>
              </Button>
              <p className="mt-2 text-[12px] leading-relaxed text-muted-foreground">
                An administrator completes your enrollment after registration. Free previews open
                without payment. Support hours: {BRAND.hours}.
              </p>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
