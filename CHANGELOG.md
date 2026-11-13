# Changelog

## Unreleased

- Foundation: Angular 22 app with tectra 0.3.2 and the Moss preset, lint, CI, demo deploy setup.
- Tailwind CSS 4.3 with its theme mapped onto the tectra tokens.
- Landing showcase with animated vignettes, reveal on scroll, sticky header with smooth scrolling, light ocean surface; sign-in opens with the demo account filled in.
- App shell for signed-in users: sidebar menu, Moss logo, top bar with search, language and theme switch and a user menu, overview page and a "coming soon" page for the next sections.
- Pages as in a library monorepo: `not-auth` and `auth` entry shells, one `pages/<page>/shell` per page, the landing as `welcome/features/landing`.
- Code split into libraries inside `src/app` with one `index.ts` and a path alias each (`@moss-api/*`, `@moss-pages/*`); styles as BEM classes with `@apply` in each component's SCSS; one translation scope per library, placeholders on every field.
- Landing page, public header and footer, sign-in, sign-up, two-step code, forgot and reset password on the mock API with demo accounts per role; runtime config, HTTP interceptors, session and guards.
- Translations with Transloco 8.4: English and Ukrainian, lazy scopes per feature, the tectra locale in sync.
