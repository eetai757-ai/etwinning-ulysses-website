# From the Dardanelles to the Gulf of Naples

**Sailing with Ulysses, Troy and Partenope** — an eTwinning website connecting students in Türkiye and Italy.

This is the foundation (Prompt #1): navigation, multilingual framework (EN / IT / TR / ES), hero, and the homepage dashboard. The interactive map, gallery, library and about pages are honest placeholders for later phases.

## Stack
React 18 + TypeScript, Vite, Tailwind CSS 3, Radix UI (dropdown), Lucide icons, Motion, React Router 6, i18next / react-i18next.

## Requirements
Node.js 18.18+ (Node 20 or 22 recommended) and npm.

## Install and run
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build into dist/
npm run preview    # serve the production build
```

## Project structure
```
src/
  components/
    layout/   Navbar, MobileMenu, Footer, LanguageSwitcher, Logo, Layout, navItems
    home/     HeroSection, HeroIllustration, WelcomeSection, ProjectStats, ProjectTimeline,
              StudentGroups, PartnersSection, EducationalGoals, ProjectShowcase
    ui/       Button, Card, SectionHeading, Flag, EmptyState
  pages/      HomePage, JourneyPage, PhasesPage, GalleryPage, LibraryPage, AboutPage, NotFoundPage
  data/       project, phases, partners, studentGroups, showcase, languages
  i18n/       index.ts (i18next setup)
  locales/    en | it | tr | es / translation.json
  lib/        utils.ts, icons.ts
  types/      index.ts
```

## Editing content
- **Partner schools / teachers:** `src/data/partners.ts`. Values are `null` until supplied; the UI shows "To be added". Fill in a `name` or `teacher` string and it appears automatically.
- **Phase dates:** `src/data/phases.ts` stores only month and day (no year), formatted in the active language.
- **Stats, goals, showcase items:** `src/data/project.ts`, `src/data/showcase.ts`.

## Languages
- English is the default and the fallback: any key missing from IT/TR/ES shows the English text.
- The chosen language is saved in `localStorage` (`etwinning-language`).
- Italian, Turkish and Spanish currently translate the interface (navigation, hero, welcome, stats, section titles, footer). **Long educational descriptions are intentionally English-only for now**: add them to the matching `translation.json` when they have been reviewed by the partner teachers. Please also have native speakers check the translated project title and hero text.
- Add a language: create `src/locales/xx/translation.json`, register it in `src/i18n/index.ts`, `src/data/languages.ts` and `LangCode` in `src/types/index.ts`.
- Spanish extension point: audio and Slow/Soft vocabulary activities can later live in a dedicated page that reads from a new `src/data/vocabulary.ts`.

## Adding a page
1. Create `src/pages/MyPage.tsx`.
2. Add a `<Route>` in `src/App.tsx`.
3. Add an entry to `src/components/layout/navItems.ts` and a `nav.<key>` label in each locale.

## Known placeholders
School names (Italy, Kızılpınar primary), teacher names, the interactive journey map, gallery, digital library, about page, phase detail pages and all showcase items.
