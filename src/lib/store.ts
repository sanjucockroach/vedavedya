'use client';

import { create } from 'zustand';

export type ViewId =
  | 'home'
  | 'courses'
  | 'why'
  | 'syllabus'
  | 'atlas'
  | 'dna'
  | 'thought'
  | 'dhatu'
  | 'demo'
  | 'about'
  | 'contact'
  | 'help'
  | 'privacy'
  | 'terms';

/** Primary desktop nav (matches vedavedya.com + 3D Atlas). */
export const VIEWS: Array<{ id: ViewId; label: string }> = [
  { id: 'home', label: 'Home' },
  { id: 'courses', label: 'Courses' },
  { id: 'why', label: 'Why Veda Vedya' },
  { id: 'syllabus', label: 'Syllabus' },
  { id: 'atlas', label: '3D Atlas' },
];

/** Everything reachable, used by footer + mobile menu. */
export const ALL_VIEWS: Array<{ id: ViewId; label: string; column: 'explore' | 'institute' }> = [
  { id: 'home', label: 'Home', column: 'explore' },
  { id: 'courses', label: 'Courses', column: 'explore' },
  { id: 'why', label: 'Why Veda Vedya', column: 'explore' },
  { id: 'syllabus', label: 'Syllabus', column: 'explore' },
  { id: 'atlas', label: '3D Atlas', column: 'explore' },
  { id: 'dna', label: 'Daily News Analysis', column: 'explore' },
  { id: 'thought', label: 'Thought of the Day', column: 'explore' },
  { id: 'dhatu', label: 'Dhatu of the Week', column: 'explore' },
  { id: 'demo', label: 'Demo Tour', column: 'explore' },
  { id: 'about', label: 'About', column: 'institute' },
  { id: 'contact', label: 'Contact', column: 'institute' },
  { id: 'help', label: 'Help & FAQ', column: 'institute' },
  { id: 'privacy', label: 'Privacy Policy', column: 'institute' },
  { id: 'terms', label: 'Terms of Use', column: 'institute' },
];

function parseHash(): ViewId {
  if (typeof window === 'undefined') return 'home';
  const raw = window.location.hash.replace(/^#\/?/, '');
  const found = ALL_VIEWS.find((v) => v.id === raw);
  return found ? found.id : 'home';
}

interface EnrolmentState {
  items: string[];
  open: boolean;
}

interface AppStore {
  view: ViewId;
  setView: (v: ViewId) => void;
  enrolment: EnrolmentState;
  addToEnrolment: (id: string) => void;
  removeFromEnrolment: (id: string) => void;
  setEnrolmentOpen: (open: boolean) => void;
}

export const useApp = create<AppStore>((set, get) => ({
  view: 'home',
  setView: (v) => {
    if (typeof window !== 'undefined') {
      window.history.replaceState(null, '', v === 'home' ? '#' : `#/${v}`);
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
    set({ view: v });
  },
  enrolment: { items: [], open: false },
  addToEnrolment: (id) => {
    const { enrolment } = get();
    if (!enrolment.items.includes(id)) {
      set({ enrolment: { ...enrolment, items: [...enrolment.items, id] } });
    }
  },
  removeFromEnrolment: (id) => {
    const { enrolment } = get();
    set({ enrolment: { ...enrolment, items: enrolment.items.filter((x) => x !== id) } });
  },
  setEnrolmentOpen: (open) => {
    const { enrolment } = get();
    set({ enrolment: { ...enrolment, open } });
  },
}));

/** Sync store view with URL hash so refresh and back/forward behave. */
export function initHashRouting() {
  if (typeof window === 'undefined') return () => {};
  const apply = () => useApp.getState().setView(parseHash());
  apply();
  window.addEventListener('hashchange', apply);
  return () => window.removeEventListener('hashchange', apply);
}
