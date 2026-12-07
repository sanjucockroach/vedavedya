'use client';

import Image from 'next/image';
import { useTheme } from 'next-themes';
import { useState } from 'react';
import { Moon, Sun, ListChecks, Menu, LogIn, UserPlus, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { useApp, VIEWS, ALL_VIEWS } from '@/lib/store';
import { BRAND } from '@/data/site';
import { EnrolmentDrawer } from './enrolment-drawer';

/** Institute-managed accounts: enrollment is completed by an administrator
    after registration — the dialog states this honestly and routes to WhatsApp. */
function AuthDialog({
  mode,
  children,
}: {
  mode: 'login' | 'signup';
  children: React.ReactNode;
}) {
  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="font-serif text-xl">
            {mode === 'login' ? 'Student Login' : 'Create Account'}
          </DialogTitle>
          <DialogDescription asChild>
            <div className="space-y-3 pt-2 text-left text-sm leading-relaxed">
              <p>
                Accounts on the Veda Vedya platform are institute-managed. You
                create your account, and an administrator completes your
                enrollment for each programme after registration.
              </p>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex gap-2">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-gold-ink" aria-hidden />
                  Free previews open without enrollment
                </li>
                <li className="flex gap-2">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-gold-ink" aria-hidden />
                  Enrolled units unlock per registered course
                </li>
                <li className="flex gap-2">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-gold-ink" aria-hidden />
                  Never share your password with anyone
                </li>
              </ul>
              <p className="text-muted-foreground">
                For enrollment or account help, reach the desk on WhatsApp at{' '}
                <span className="font-medium text-foreground">{BRAND.phone}</span> —
                support hours {BRAND.hours}.
              </p>
            </div>
          </DialogDescription>
          <div className="flex gap-2 pt-1">
            <Button asChild size="sm" className="h-9">
              <a href={BRAND.whatsappUrl} target="_blank" rel="noopener noreferrer">
                WhatsApp the desk
              </a>
            </Button>
            <Button
              size="sm"
              variant="outline"
              className="h-9"
              onClick={() => {
                useApp.getState().setView('help');
              }}
            >
              Read Help &amp; FAQ
            </Button>
          </div>
        </DialogHeader>
      </DialogContent>
    </Dialog>
  );
}

export function SiteHeader() {
  const view = useApp((s) => s.view);
  const setView = useApp((s) => s.setView);
  const count = useApp((s) => s.enrolment.items.length);
  const setEnrolmentOpen = useApp((s) => s.setEnrolmentOpen);
  const { resolvedTheme, setTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-20 border-b border-border bg-background/90 backdrop-blur supports-[backdrop-filter]:bg-background/85">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-3 px-4 sm:px-6">
        <button
          onClick={() => setView('home')}
          className="flex items-center gap-3 rounded-md focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          aria-label="Go to Veda Vedya home"
        >
          <Image
            src="/brand/logo-mark.png"
            alt="Veda Vedya circular emblem in navy and gold"
            width={40}
            height={40}
            className="h-10 w-10 rounded-full ring-1 ring-gold/60"
            priority
          />
          <span className="text-left leading-tight">
            <span className="block font-serif text-[17px] font-semibold tracking-tight">
              VEDA VEDYA
            </span>
            <span className="block eyebrow text-[9.5px] text-muted-foreground">
              Knowledge Worth Knowing
            </span>
          </span>
        </button>

        <nav aria-label="Primary" className="ml-auto hidden items-center gap-1 lg:flex">
          {VIEWS.map((v) => (
            <Button
              key={v.id}
              variant={view === v.id ? 'secondary' : 'ghost'}
              size="sm"
              className="h-9 text-[13.5px] font-medium"
              onClick={() => setView(v.id)}
              aria-current={view === v.id ? 'page' : undefined}
            >
              {v.label}
            </Button>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-1.5 lg:ml-2">
          <Button
            variant="ghost"
            size="icon"
            className="h-9 w-9"
            onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
            aria-label={resolvedTheme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            <Sun className="hidden h-4.5 w-4.5 dark:block" aria-hidden />
            <Moon className="h-4.5 w-4.5 dark:hidden" aria-hidden />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="relative h-9 w-9"
            onClick={() => setEnrolmentOpen(true)}
            aria-label={`Enrolment list, ${count} items`}
          >
            <ListChecks className="h-4.5 w-4.5" aria-hidden />
            {count > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-gold px-1 font-mono text-[10px] font-medium text-foreground">
                {count}
              </span>
            )}
          </Button>

          <AuthDialog mode="login">
            <Button variant="ghost" size="sm" className="hidden h-9 text-[13.5px] font-medium sm:inline-flex">
              <LogIn className="h-4 w-4" aria-hidden />
              Login
            </Button>
          </AuthDialog>
          <AuthDialog mode="signup">
            <Button
              size="sm"
              className="hidden h-9 border border-gold/70 bg-transparent text-[13.5px] font-medium text-foreground hover:bg-secondary/10 hover:text-foreground sm:inline-flex"
              variant="outline"
            >
              <UserPlus className="h-4 w-4" aria-hidden />
              Sign Up
            </Button>
          </AuthDialog>

          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="h-9 w-9 lg:hidden" aria-label="Open menu">
                <Menu className="h-5 w-5" aria-hidden />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-72 overflow-y-auto">
              <SheetTitle className="font-serif">Navigate</SheetTitle>
              <SheetDescription className="sr-only">Switch between site sections</SheetDescription>
              <nav aria-label="Mobile" className="mt-4 flex flex-col gap-1">
                {ALL_VIEWS.map((v) => (
                  <Button
                    key={v.id}
                    variant={view === v.id ? 'secondary' : 'ghost'}
                    className="h-11 justify-start text-[15px]"
                    onClick={() => {
                      setView(v.id);
                      setMobileOpen(false);
                    }}
                  >
                    {v.label}
                  </Button>
                ))}
              </nav>
              <p className="mt-6 border-t border-border pt-4 font-mono text-[11px] leading-relaxed text-muted-foreground">
                {BRAND.motto}
                <br />
                WhatsApp {BRAND.phone} · {BRAND.hours}
              </p>
            </SheetContent>
          </Sheet>
        </div>
      </div>
      <EnrolmentDrawer />
    </header>
  );
}
