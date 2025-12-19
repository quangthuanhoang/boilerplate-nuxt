# Repository Guidelines

This guide keeps contributions consistent across the Nuxt 4 + Vue 3 codebase. Favor short PRs focused on one concern, backed by runnable steps and clear context.

## Project Structure & Module Organization
- `app/` holds the client app: `pages/` for routed views, `layouts/` for shells, `components/` for shared UI, `services/` for HTTP helpers, `stores/` for Pinia state, `utils/` for helpers, `middleware/` for navigation guards, and `assets/` for global styles. Root `app.vue` and `error.vue` frame top-level rendering.
- `server/` contains Nitro routes, middleware, and plugins for backend concerns.
- `shared/types/` is the home for reusable TypeScript contracts; prefer importing from here over redefining.
- `public/` serves static assets as-is. `nuxt.config.ts`, `eslint.config.mjs`, and `tsconfig.json` shape runtime, lint, and TS behavior.

## Build, Test, and Development Commands
- Install once: `npm install` (runs `nuxt prepare` to sync generated types).
- Local dev with HMR: `npm run dev`.
- Production build: `npm run build`; preview the build locally: `npm run preview`.
- Static export (if needed for hosting): `npm run generate`.
- Lint before submitting: `npx eslint .` (respects Nuxt defaults; run after `npm install`).

## Coding Style & Naming Conventions
- Use TypeScript and `<script setup>` in Vue SFCs; prefer 2-space indent and semi-colons off (Nuxt/ESLint defaults).
- Components are PascalCase (`Account.vue`), composables start with `use` (`useAuth.ts`), and Pinia stores follow `useXStore`.
- Keep props and emits typed; co-locate view-specific helpers with the view, and move shared logic to `utils/` or `services/`.
- Favor Tailwind utility classes for layout and Ant Design Vue components for form/controls to match existing UI.

## Testing Guidelines
- There is no formal suite yet; when adding tests, use Vitest with `@nuxt/test-utils` and place specs near the feature (`Component.spec.ts` or `__tests__/` folder).
- Aim to cover routing guards, Pinia store logic, and service utilities; prefer testing behaviors over implementation details.
- Until automated tests land, include manual QA steps in PRs (page URLs, credentials required, expected outcomes).

## Commit & Pull Request Guidelines
- Keep commits small and action-led (recent history: `login page`, `ui`); write imperative subject lines under ~72 chars.
- PRs should describe the change, why it’s needed, and how to verify it. Link related issues/tasks, list commands run, and add screenshots or GIFs for UI updates.
- Note any config or env expectations (`.env` keys) and whether data seeding or migrations are required before QA.
