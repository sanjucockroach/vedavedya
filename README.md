# Hyderabad IAS Academy

The digital campus of **Hyderabad IAS Academy (HIAS)** — teaching since **2022** from the S.R. Nagar (Surviba Towers) campus in Hyderabad (Telangana, India) — for UPSC CSE (IAS/IPS/IFS), TGPSC Group 1, APPSC Group 1 & 2 and other State PSC examinations, led by **Rohith Sir** (10+ years of UPSC classroom experience).

> Motto: **Institute for Civil Aspirants — IAS | IPS | IFS** · Tagline: **Your Pathway to Civil Services Success — UPSC · TGPSC · APPSC**

![Stack](https://img.shields.io/badge/Next.js%2016-App%20Router-black) ![TypeScript](https://img.shields.io/badge/TypeScript-5-blue) ![Tailwind](https://img.shields.io/badge/Tailwind%204-css-teal) ![Deploy](https://img.shields.io/badge/Vercel-ready-purple)

---

## What is inside

### AI Assistant (fully local, zero answer-API calls)
A floating chat assistant — its icon is the academy's logo mark — that answers questions **entirely on-device** from a 17-intent local bank (`src/data/chatbot.ts`): courses, listed fees, the free demo week, the campus, timings, UPSC/TGPSC/APPSC programmes, the academy app, test series and mock interviews, mentoring, facilities and hostel support, ratings and faculty. When a visitor needs the human desk (admissions, fees), the assistant hands off with a pre-filled **WhatsApp deep link to +91 79813 09298** that quotes the visitor's question.

### Current Affairs Briefings (local memory, zero API calls)
A daily editorial briefing for **14, 13 and 12 November 2026**, compiled from the academy's editorial desk and stored entirely in local data files:

- **PIB analysis items** marked with a badge, alongside Indian Express / MoSPI / ISRO / Sports coverage sourcing
- Every article is structured for fast revision: **memory hook, overview, Prelims points, Mains points, Additional points, key terms**, and **practice questions** (interactive Prelims MCQs with instant feedback, plus Mains questions with answer structures)
- Category filters, date tabs (Today / Yesterday / 12 Nov), GS tags and syllabus tags

### 3D AI Geo Maps: the full world atlas
A real interactive 3D globe (globe.gl + three.js, textures served locally) with **168 UPSC-curated locations across 8 toggleable layers**:

| Layer | Count | Layer | Count |
| --- | --- | --- | --- |
| Places in News | 36 | Ports (incl. Vizhinjam, Chabahar, Gwadar) | 22 |
| Rivers (real polylines: Ganga, Brahmaputra, Indus + world) | 30 | Dams & Projects (Polavaram, Ken-Betwa, GERD...) | 12 |
| Mountain Ranges | 16 | UNESCO Heritage (Charaideo 2024, Maratha Forts 2025) | 17 |
| Straits & Canals | 19 | Ecology (Ramsar, Tiger Reserves, Biospheres) | 17 |

Features: layer toggles, search with fly-to animation, an explore list, prev/next stepping, and a rich detail panel (why it is in news, exam facts, syllabus tags, source hints). Fully offline data — no tile or API dependency.

### AI Map Quiz (scoring, streaks, local bank)
`/api/ai/geo-quiz` serves location quizzes from the local geo bank with a **haversine-based scoring logic** (guess distance = points), streak tracking and a local question fallback — zero external AI calls needed.

### Courses & Enrolment List
The programme catalogue (`src/data/types.ts`) carries the academy's real listed fees — UPSC CSE (Prelims + Mains) ₹60,000 and TGPSC Group 1 ₹25,000 for the regular 6-month programmes, plus APPSC, other State PSC batches, the **One-Week Free Demo**, test series, DAF-based mock interview guidance and hostel support — with an enrolment list (cart drawer) and WhatsApp hand-off.

### Motion & Design
anime.js-driven scroll reveals (group-staggered, `prefers-reduced-motion` respected, with a **CSS failsafe that forces content visible whenever JS is absent or a stale bundle breaks hydration**), hero choreography, chatbot spring physics, and the HIAS brand system: espresso-brown ink (#381818) + logo red (#e81828) on warm paper, Libre Franklin display type, Public Sans body type, mono data labels.

---

## The academy (verified from official sources)

| | |
| --- | --- |
| **Name** | Hyderabad IAS Academy (HIAS) |
| **Established** | 2022 |
| **Tagline** | Institute for Civil Aspirants — IAS \| IPS \| IFS |
| **Lead faculty** | Rohith Sir (10+ years UPSC classroom experience) |
| **S.R. Nagar Campus** | 1st Floor, Surviba Towers, 247/3RT, Near Umesh Chandra Statue, Bapu Nagar, Sanjeeva Reddy Nagar (S.R. Nagar), Hyderabad, Telangana 500038 — ~60 m from S.R. Nagar metro |
| **Phone (primary)** | +91 79813 09298 (call & WhatsApp) |
| **Other line** | +91 62816 89130 |
| **Email** | support@hiasacademy.com |
| **Hours** | 9:00 AM – 7:00 PM, Monday to Saturday |
| **Rating** | 5.0 / 5 from 200+ students (Justdial) |
| **Social** | [Instagram @hyderabadias](https://www.instagram.com/hyderabadias) · [Facebook](https://www.facebook.com/p/Hyderabad-IAS-Academy-61578213877649) |
| **Listed fees** | UPSC CSE (Prelims + Mains) ₹60,000 / 6 months · TGPSC Group 1 ₹25,000 / 6 months |
| **USPs** | 1-week free demo (online/offline) · integrated Prelims+Mains strategy · bilingual English–Telugu · batches capped ~35–40 · 1,500+ recorded sessions · hostel assistance |

---

## Tech stack

- **Next.js 16 (App Router) + TypeScript 5** — single-page app with hash-routed views
- **Tailwind CSS 4** + shadcn/ui (New York) components, Lucide icons
- **globe.gl + three.js** for the 3D atlas (version-pinned, Turbopack-safe stubs)
- **anime.js** for motion (reveals, choreography, chatbot physics)
- **Local-first data** — every briefing, location, course and chatbot answer lives in `src/data/*`; no runtime APIs for content
- **Vercel-ready** (`output: standalone`, zero env vars required)

## Development

```bash
bun install
bun run dev      # localhost:3000
bun run lint     # ESLint
bun scripts/make-icons.mjs   # regenerate favicon set from public/brand/logo-mark.png
```

## Repo

https://github.com/sanjucockroach/hyderabadiasacademy.git
