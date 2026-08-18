# CLAUDE.md

Guidance for Claude Code working in this repository. This file mirrors and follows [AGENTS.md](./AGENTS.md) — refer to AGENTS.md as the authoritative source.

## Project Overview

A Vite + React teaching/demo project (TypeScript). Built with React 19, Vite 8, Tailwind CSS v4, shadcn/ui (Base UI flavor), and TanStack Query/Table. Package manager is **bun**.

## Commands

```sh
bun install        # install dependencies
bun run dev        # start Vite dev server
bun run build      # typecheck (tsc -b) then build
bun run lint       # run ESLint
bun run format     # format all files with Prettier
bun run format:check  # verify formatting
bun run preview    # preview the production build
```

## Tech Stack Notes

- **React 19 + TypeScript** — strict compiler flags enabled (`verbatimModuleSyntax`, `noUnusedLocals`, `noUnusedParameters`, `erasableSyntaxOnly`). Use `import type` for type-only imports.
- **React Compiler** — enabled via Babel (`reactCompilerPreset` in `vite.config.ts`). Write idiomatic React; the compiler auto-memoizes.
- **Tailwind CSS v4** — CSS-first configuration in `src/index.css` (no `tailwind.config.js`). Dark mode uses the `.dark` variant; custom theme via `@theme`.
- **shadcn/ui (Base UI)** — style `base-nova` on `@base-ui/react`. Components live in `src/components/ui/`. Regenerate with the shadcn CLI instead of hand-editing. Icons: lucide-react. Depends on `class-variance-authority`, `clsx`, `tailwind-merge` (`cn` in `src/lib/utils.ts`).
- **TanStack Query v5** — `QueryClientProvider` set up in `src/App.tsx`; use `useQuery`/`useMutation` for server state.
- **TanStack Table v9** — used for data tables.
- **dnd-kit** — used for drag-and-drop (`@dnd-kit/core`, `sortable`, `modifiers`, `utilities`).
- **Recharts 3** — used for charts.
- **next-themes** — theme provider; **sonner** — toasts; **zod** — validation.
- **Fonts** — Geist Variable (`@fontsource-variable/geist`).

## Path Aliases

- `@/*` → `./src/*` (configured in both `vite.config.ts` and `tsconfig.app.json`).
- Use `@/` for all source imports instead of relative paths.

## Code Style

- Prettier (config in `.prettierrc`): semicolons, single quotes, tab width 2, print width 100, trailing commas "all", always parentheses for arrow functions.
- Import sorting via `@trivago/prettier-plugin-sort-imports`: first `@/...` imports, then `@ui/...`, then relative (`./`, `../`). `bun run format` fixes everything.
- ESLint: flat config (`eslint.config.js`) with `js` + `tseslint` recommended, `react-hooks`, `react-refresh`, `globals.browser`. Run `bun run lint`.
- Follow existing file organization: feature components use a `*.component.tsx` suffix, types use `*.type.ts`, shared helpers in `src/lib/`.

## Project Structure

```
src/
  components/        # feature/example components (*.component.tsx)
    ui/              # shadcn/ui components (Base UI) — generated, don't hand-edit
  hooks/             # shared hooks
  lib/               # utilities (e.g., utils.ts with cn())
  types/             # shared types (*.type.ts)
  app/               # app data/mock data (e.g., dashboard/data.json)
  index.css          # Tailwind v4 theme + global styles
  App.tsx            # root component (QueryClientProvider)
  main.tsx           # entry point
```

## Verification

Before finishing work, run the relevant checks (all from repo root):

```sh
bun run lint
bun run format:check
bun run build
```

## Code Quality

- ห้ามใช้ any type
- ห้ามอ่านไฟล์ .env โดยไม่ขออนุญาต
