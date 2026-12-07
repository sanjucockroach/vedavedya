'use client';

import { useEffect } from 'react';
import { SiteHeader } from '@/components/custom/site-header';
import { SiteFooter } from '@/components/custom/site-footer';
import { AIChatbot } from '@/components/custom/ai-chatbot';
import { useApp, initHashRouting } from '@/lib/store';
import { HomeView } from '@/views/home-view';
import { CoursesView } from '@/views/courses-view';
import { WhyView } from '@/views/why-view';
import { SyllabusView } from '@/views/syllabus-view';
import { AtlasView } from '@/views/atlas-view';
import { DNAView } from '@/views/dna-view';
import { ThoughtView } from '@/views/thought-view';
import { DhatuView } from '@/views/dhatu-view';
import { DemoView } from '@/views/demo-view';
import { AboutView } from '@/views/about-view';
import { ContactView } from '@/views/contact-view';
import { HelpView } from '@/views/help-view';
import { PrivacyView } from '@/views/privacy-view';
import { TermsView } from '@/views/terms-view';

export function AppShell() {
  const view = useApp((s) => s.view);

  useEffect(() => {
    const dispose = initHashRouting();
    return dispose;
  }, []);

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main id="main" className="flex-1">
        <div key={view} className="view-enter">
          {view === 'home' && <HomeView />}
          {view === 'courses' && <CoursesView />}
          {view === 'why' && <WhyView />}
          {view === 'syllabus' && <SyllabusView />}
          {view === 'atlas' && <AtlasView />}
          {view === 'dna' && <DNAView />}
          {view === 'thought' && <ThoughtView />}
          {view === 'dhatu' && <DhatuView />}
          {view === 'demo' && <DemoView />}
          {view === 'about' && <AboutView />}
          {view === 'contact' && <ContactView />}
          {view === 'help' && <HelpView />}
          {view === 'privacy' && <PrivacyView />}
          {view === 'terms' && <TermsView />}
        </div>
      </main>
      <SiteFooter />
      <AIChatbot />
    </div>
  );
}
