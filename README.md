# From the Dardanelles to the Gulf of Naples — eTwinning website

React + TypeScript + Vite + Tailwind CSS · i18next (EN / IT / TR / ES)

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## Where to edit content
- `src/data/partners.ts` — school names and teachers (`null` = "To be added")
- `src/data/phases.ts` — phase dates; `src/data/project.ts` → `year` adds the year
- `src/locales/<lang>/translation.json` — all texts. Missing keys fall back to English.

## Admin panel (`/admin`)
- First visit creates the first **teacher** account. Teachers create student accounts (no email needed).
- **Students** add gallery works, phase news and library items → status *pending* until a teacher approves.
- **Teachers** publish directly, approve / send back with a note, manage users, edit schools, teachers and dates.
- Rules live in `src/services/permissions.ts`; all data access goes through `src/services/api.ts`.

**Demo mode:** data is stored in the browser (IndexedDB) on one computer only. To share it between schools,
replace `src/services/api.ts` with a real backend (e.g. Supabase) and enforce the same rules on the server.

---

## Prototype enhancement (demonstration content)

This version fills every previously empty or "Coming soon" area with an interactive **demonstration prototype**.
Everything invented is labelled `DEMO`, `SAMPLE`, `EXAMPLE` or `PREVIEW`; real project information (partner schools, phase titles,
admin-published gallery and library items) is untouched and always shown first.

| Area | What was added | Where |
| --- | --- | --- |
| Theme | Pull-cord light bulb, light/dark theme, saved in `localStorage` (`etwinning-theme`) | `components/layout/PullCordBulb.tsx`, `hooks/useTheme.tsx`, tokens in `index.css` |
| Journey | Tilting route map, ship, 5 stages, tabs, facts, progress | `pages/JourneyPage.tsx`, `components/demo/JourneyExplorer.tsx`, `data/journey.ts` |
| Quiz | 31 questions, 6 categories, 3 levels, MC / true-false / picture, random order, timer, results, history | `pages/QuizPage.tsx`, `components/quiz/`, `data/quizBank.ts`, `lib/quizRound.ts` |
| Leaderboard | Provider interface, local IndexedDB mode, optional Supabase mode | `services/leaderboard/`, `hooks/useLeaderboard.ts`, `supabase/schema.sql` |
| Library | 12 readable resources with history/legend labels, facts, objectives, related items; admin uploads stay below | `pages/LibraryPage.tsx`, `data/library.ts` |
| Gallery | Real uploads first, plus a labelled demonstration exhibition (filters, search, modal, prev/next) | `pages/GalleryPage.tsx`, `data/gallery.ts` |
| Phases | Month milestones, example activities, outcomes, tickable sample tasks | `components/demo/PhaseDemoPanel.tsx` |
| About | Overview, 10 goals, activity lab for groups A/B/C, partner placeholders | `pages/AboutPage.tsx`, `components/demo/` |
| Showcase | 11 example projects, filters, detail view | `components/home/ProjectShowcase.tsx`, `data/showcaseDemo.ts` |
| Motion | Page transitions, staggered headers, sliding nav/filter indicators | `components/layout/Layout.tsx`, `components/ui/Chip.tsx` |

All demonstration texts are in `src/locales/<lang>/translation.json` under the `demo` key (and `theme`), in English, Italian, Turkish and Spanish.
To replace sample content with the real thing, edit those texts and the structure files in `src/data/`.

### Theme system
Components use semantic colour tokens (`bg-page`, `bg-surface`, `bg-soft`, `text-heading`, `text-body`, ...).
Light values equal the original palette; dark values are defined once in `src/index.css` (`:root[data-theme='dark']`).
The theme is applied before first paint (inline script in `index.html`). Without the cord, use **Dark theme / Light theme** in the
mobile menu or footer. The cord also works with Enter / Space / ↓ when focused.

### 3D visuals
Lightweight only: CSS 3D tilt (`TiltCard`), pointer parallax on layered SVG artwork (`components/visual/`), no WebGL, no new dependency.
All effects are off for touch input and `prefers-reduced-motion`.

### Quiz and leaderboard
- Each attempt picks random questions, shuffles the options and keeps the right answer mapped correctly (`lib/quizRound.ts`).
  A question is not repeated until the pool for the chosen category/level is used up.
- Ranking: `accuracy = correct / answered × 100` per nickname; ties: more answered questions, then the latest result.
- Nicknames are invented pseudonyms (3–20 characters). No names, e-mails or other personal data are requested or stored.

**Backend status:** by default the leaderboard runs in **LOCAL DEMONSTRATION** mode (results stay in the visitor's browser).
The interface shows **LIVE ONLINE** only after a real request to the online backend has succeeded.

To enable the shared online board:
1. Create a Supabase project and run `supabase/schema.sql` in the SQL editor.
2. Copy `.env.example` to `.env.local` and fill in `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` (public anon key only).
3. For GitHub Pages, add the same two names as repository **variables** (Settings → Secrets and variables → Actions → Variables).

Limits to know about: the browser sends the score itself, so online results are *self-reported* and can be spoofed. For competitions
that matter, add a server-side check (Supabase Edge Function) or rate limiting before relying on the ranking.

## Checks that can run without installing dependencies
Quiz logic (shuffle/answer mapping, no-repeat rounds, ranking, nickname rule) is covered by a small script; see the implementation report.
Always run `npm install && npm run build && npm run lint` on your machine before publishing.
