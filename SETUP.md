# RGUKT-RKVALLEY — UI Development Setup Guide

This guide is for **AI agents and frontend/UI team members (3+ developers)** who are working **strictly on the UI** (pages, components, styles, and static assets) without modifying the backend or database.

---

## 1. Tech Stack
- **Framework**: Next.js `16.4.6` (App Router)
- **UI Library**: React `19.0.0`, TypeScript `5.7.0`
- **Icons**: `lucide-react`
- **Port**: `5000` (`http://localhost:5000`)

---

## 2. Quick Setup (New Machine / Team Member)

1. **Clone the repository**
   ```powershell
   git clone https://github.com/rgukt-rkvalley2008/RKVALLEY.git
   cd RGUKT-RKVALLEY
   ```

2. **Install dependencies**
   ```powershell
   npm install
   ```

3. **Environment variables (`.env`)**
   - Ask the project lead for the `.env` file if database-backed pages (`/notices`, `/tenders`) are needed locally.
   - For **pure UI work** (header, hero, static pages, layouts, CSS), you can run the dev server directly without setting up PostgreSQL.

4. **Start the development server**
   ```powershell
   npm run dev
   ```
   Open [http://localhost:5000](http://localhost:5000).

5. **Verify before pushing**
   ```powershell
   npm run build
   npm run lint
   ```

---

## 3. Where UI Team Members Should Edit

| Area | Path | Purpose |
| :--- | :--- | :--- |
| **Global Styles** | `src/app/globals.css` | Global CSS, theme tokens, utility styles |
| **Root Layout** | `src/app/layout.tsx` & `src/app/(main)/layout.tsx` | Fonts, metadata, shared header/footer shell |
| **Pages (App Router)** | `src/app/(main)/*/page.tsx` | Individual site pages (`home`, `about`, `academics`, `admissions`, `departments`, `gallery`, `placements`, etc.) |
| **UI Components** | `src/components/` | Modular UI components (`Header/`, `Hero/`, `Footer/`, `Gallery/`, `Notices/`, `Modals/`, `Common/`, etc.) |
| **Static UI Data** | `src/data/` | Static content & highlights (`heroHighlightsData.ts`, `departmentSections.ts`, `rguktData.ts`, etc.) |
| **Public Assets** | `public/images/` | Images served at `/images/...` |

---

## 4. What UI Team Members Should NOT Touch
- `prisma/` & `prisma.config.ts` — Database schema and Prisma 8 ORM config.
- `src/app/api/` — Backend API routes (`/api/notices`, `/api/tenders`, `/api/faculty`).
- `src/lib/prisma.ts` & `src/lib/db/` — Database client and query helpers.
- `admin-panel/` — Separate admin application.
- `next.config.mjs` — Security headers (CSP) and Next.js config.

---

## 5. Git Workflow for 3+ Team Members

To avoid merge conflicts when multiple people edit UI files simultaneously:

1. **Always pull latest `main` before starting**
   ```powershell
   git pull rkvalley main
   ```
2. **Create a feature branch per task** (e.g., `ui/hero-updates`, `ui/navbar-fix`)
   ```powershell
   git checkout -b ui/<your-feature>
   ```
3. **Commit & push to your branch**
   ```powershell
   git add -A
   git commit -m "ui: <short description>"
   git push rkvalley ui/<your-feature>
   ```
4. **Pulling changes from other developers**
   - Fetch and pull the latest `main` into your current branch:
     ```powershell
     git pull rkvalley main
     ```
   - Or pull another developer's branch directly to test/merge their work:
     ```powershell
     git fetch rkvalley
     git checkout ui/<their-feature>
     git pull rkvalley ui/<their-feature>
     ```
5. **Pushing your changes**
   - Always pull `main` first (`git pull rkvalley main`), resolve any conflicts if prompted, then push:
     ```powershell
     git push rkvalley ui/<your-feature>
     ```
   - *(If pushing directly to `main` after merging: `git push rkvalley main`)*
6. **Coordinate on shared files**: `src/app/globals.css`, `src/components/Header/StickyNavbar.tsx`, and `src/components/Hero/HeroSection.tsx` are frequently edited—announce in team chat before making large changes to them.

---

## 6. Notes for AI Agents
- Read `AGENTS.md` in the repo root before making code changes (Next.js 16 has breaking changes vs older versions; check `node_modules/next/dist/docs/` if unsure).
- Keep UI edits scoped to `src/app/(main)/`, `src/components/`, `src/data/`, `src/app/globals.css`, and `public/images/`.
- Do not modify `prisma/`, `src/app/api/`, or `src/lib/db/` for UI tasks.
