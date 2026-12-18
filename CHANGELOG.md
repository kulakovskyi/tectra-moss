# Changelog

## Unreleased

- Redesign: Moss style on top of every tectra style (large page titles, softer cards, a lighter ground, a calm sidebar with a tinted active item, quiet segmented controls), the sidebar grouped by job with the UI kit and system pages folded, detail pages (contact, company, API keys) as sections instead of tabs, value switches as `tx-select-button`, the UI kit gallery with an "On this page" index, tables with row dividers only and text row actions.
- 3D hero on the landing page: the Moss mascot as voxels on a patch of moss with three.js, lazy-loaded.
- Deals board: the skeleton stays inside the page, and the board scrolls sideways with the pointer over a column.
- tectra 0.4.10; `npm run check` runs lint, formatting and the production build.
- Foundation: Angular 22 app with tectra 0.3.2 and the Moss preset, lint, CI, demo deploy setup.
- Tailwind CSS 4.3 with its theme mapped onto the tectra tokens.
- Landing showcase with animated vignettes, reveal on scroll, sticky header with smooth scrolling, light ocean surface; sign-in opens with the demo account filled in.
- App shell for signed-in users: sidebar menu, Moss logo, top bar with search, language and theme switch and a user menu, overview page and a "coming soon" page for the next sections.
- Pages as in a library monorepo: `not-auth` and `auth` entry shells, one `pages/<page>/shell` per page, the landing as `welcome/features/landing`.
- Code split into libraries inside `src/app` with one `index.ts` and a path alias each (`@moss-api/*`, `@moss-pages/*`); styles as BEM classes with `@apply` in each component's SCSS; one translation scope per library, placeholders on every field.
- Landing page, public header and footer, sign-in, sign-up, two-step code, forgot and reset password on the mock API with demo accounts per role; runtime config, HTTP interceptors, session and guards.
- Translations with Transloco 8.4: English and Ukrainian, lazy scopes per feature, the tectra locale in sync.
