# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev       # start Next.js dev server
npm run build     # production build
npm run lint      # ESLint
npm run test      # run all Vitest tests
npx vitest run path/to/test.test.tsx   # run a single test file
```

## Architecture

**Gamely** is a Next.js 16 / React 19 / TypeScript app — a social platform for sharing gaming interests.

### Route structure

- `app/layout.tsx` — root HTML shell, imports `globals.css`
- `app/(public)/` — route group for unauthenticated pages; its `layout.tsx` wraps children in `<main className="public">`
  - `/` — splash page; comment says it should redirect logged-in users to `/` (dashboard) and guests to `/login`
  - `/login`, `/signup` — auth forms (stubs)
  - `/preview` — dev sandbox for previewing new UI components; not a production route

### Styling

Tailwind CSS v4 via PostCSS. Global design tokens (colors, font) are defined in `app/globals.css` under `@theme`. Reusable layout classes (`.page-content`, `.center-content`, `.form-title`) are also in that file. Components may additionally use CSS Modules (e.g. `Navbar.module.css`).

### Path alias

`@/` maps to the project root (e.g. `@/app/globals.css`, `@/components/Navbar`).

### UI / Design workflow

Before starting any UI-related task (new component, layout, visual change, styling), always invoke the `frontend-design` skill first.

### Testing

Vitest with `jsdom` and `@testing-library/react`. Setup file imports `@testing-library/jest-dom/vitest`. Vitest globals are enabled, so `describe`/`it`/`expect` are available without imports.
