# From the Dardanelles to the Gulf of Naples: Sailing with Ulysses, Troy and Partenope

An interactive European eTwinning educational platform connecting students and teachers across **Türkiye** and **Italy** in four languages (**English**, **Italian**, **Turkish**, and **Spanish**).

## Key Enhancements Included

1. **Dual Christmas Theme System with Hanging Lantern & Pull-Cord ("İp")**
   - Physical drag/pull interaction powered by `motion/react` using transparent-background Lantern (`lantern.png`), Santa-on-string-lights (`santa-lights.png`), and wooden Santa-on-rope (`santa-rope.png`) assets.
   - Smooth spring recoil, pendulum swing, keyboard accessibility (`Enter` / `Space`), and full Light/Dark Christmas theme sync across both the public site and Admin Panel (`localStorage` persisted).
2. **Visual Reference Redesigns**
   - **Homepage Hero (`ÇBN`)**: Deep Mediterranean navy framing seamlessly blended into the coastal sunset scene with flag badges, `Fraunces` display heading, dual pill CTAs, and language indicator strip.
   - **Interactive Journey Map (`/journey`, `grs9`)**: 5 clickable milestone markers along the Mediterranean crossing with dynamic ship indicator, progress bar, and detailed historical vs. mythological panels.
   - **Quiz & Leaderboard Banner (`bs1`)**: Bright Mediterranean coastal handshake banner leading directly to the interactive quiz.
   - **Dynamic Flag Language Switcher**: Button background dynamically displays the active country's flag while preserving the label format (`EN`, `IT`, `TR`, `ES`).
   - **Interactive Everyday Vocabulary Cards**: Click any language card in *Welcome, Young Explorers!* to explore categorized everyday phrases with pronunciation hints and usage examples.
3. **Discord-Style Role Economy & Dynamic Leaderboard**
   - Admin Panel **`Role Editing`** tab (`/admin/roles`) to create, edit, recolor, reorder, assign permissions, and adjust leaderboard multipliers/bonuses.
   - Quiz engine (`/quiz`) with shuffling, categories, difficulty levels, optional 25-second timer, constructive explanations, and live role-adjusted leaderboard ranking.
4. **Slot-Based Quick Links & Admin Upgrades**
   - Admin Panel **`Quick Links`** tab (`/admin/quick-links`) enforcing that links can only be added into open slots.
   - Login defaults to **Log In** when accounts exist, with a **← Back to Website** button, **Account Request / Pending Approval** workflow, **Teacher Manager** / **Student Manager** roles, and **One-Time Password (OTP)** teacher onboarding wizard.
5. **Completed Digital Library & About Page**
   - Structured on-screen previews in `/library` with search and category filters.
   - `/about` displaying the 5 confirmed partner schools across Türkiye and Italy plus eTwinning / Erasmus+ logo slots.

## Development

```bash
npm install
npm run dev
npm run build
npm run lint
```

## Enabling Cross-Device LIVE ONLINE Mode (Supabase)

By default (without environment variables), the app runs honestly in **`LOCAL DEMONSTRATION MODE`** using browser IndexedDB.
To enable real cross-device authentication, shared accounts, OTP codes, Quick Links, roles, and leaderboard:

1. Create a Supabase project.
2. Run [`supabase/schema.sql`](./supabase/schema.sql) in the SQL Editor.
3. Copy `.env.example` to `.env` and fill in `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.
4. Rebuild and deploy.
