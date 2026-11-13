# Roadmap

Moss is built in stages, in this order. An item is ticked only when the code and the demo page exist and the page was checked.

## Definition of done (every item)

- Built from tectra components, blocks and the Moss preset; no hand-written colours.
- Works on the mock API; the HTTP implementation follows the same contract.
- Keyboard, screen reader and both themes checked; no console errors.
- `npm run lint`, `npm run format:check` and `npm run build` pass.

## Stage 0 — foundation ✅

- [x] Angular 22 app: standalone, zoneless, signals, `moss-` prefix, ESLint, Prettier
- [x] tectra installed with `ng add tectra-ng`; Moss preset (soft style, emerald primary, ocean surface)
- [x] Tailwind CSS 4 with its theme mapped onto the tectra tokens (no default palette, `dark:` on the tectra theme)
- [x] Translations with Transloco: `us` and `ua`, one lazy scope per feature, `MossLanguageService` that also switches the tectra locale and remembers the choice
- [x] Repository files: README with the templates family, license, security, contributing, support, governance, code of conduct
- [x] CI: lint, format, build, sign-off, conventional PR titles; CodeQL and dependency review once the repository is public; Dependabot
- [x] Cloudflare deploy of the demo to `moss.tectra-ng.com` (turned on with the `DEPLOY_DEMO` variable)

## Stage 1 — core

- [x] Runtime config: `/config.json` loaded before start (`api.mode`, `api.baseUrl`, `api.mockLatencyMs`), typed `MossConfig`
- [x] Feature flags in the runtime config
- [x] HTTP: base URL, token and error interceptors; every failure becomes one `ApiError` shape in both modes
- [x] Error toasts through `ApiErrors` and retry for idempotent reads
- [x] `MockBackend`: latency in the browser only, ids, errors shaped like the HTTP layer
- [x] Mock list helper: in-memory tables with paging, sorting and filtering, random failures on demand
- [x] Dates, numbers and money in the current language (tectra formats on the active locale)
- [x] Page titles from route keys, in the current language
- [x] Global error page

## Stage 2 — shell

- [x] Public layout: header with the links, language and theme switches, footer
- [x] Landing page: hero with a product preview, features, a showcase of animated vignettes (pipeline, revenue, tasks), how it works, pricing, FAQ, call to action; blocks rise in on load and on scroll, sticky header with smooth scrolling to the sections
- [x] Theme follows the system until the user picks one, then remembers the choice
- [x] `tx-app-layout` with the menu built from the `AUTH_MENU` config (sections, icons), the Moss logo, the sidebar pinned state remembered
- [ ] Menu badges and a permission per item
- [x] Top bar: command palette search over the menu (⌘K), language and theme switch, user menu with sign-out
- [ ] Top bar: notifications, style switch
- [ ] Breadcrumbs from route data, `page-header` block on every page
- [ ] 404, 403, 500 and maintenance pages with the Moss mascot

## Stage 3 — auth and access

- [x] Session service: sign in, sign out, current user restored on start, token in local or session storage ("Keep me signed in")
- [ ] Token refresh before expiry
- [x] Pages: sign in, sign up, forgot and reset password, two-factor code (`tx-input-otp`)
- [x] Guards for signed-in and guest routes, token interceptor, redirect back after sign-in, sign-out on `401`
- [ ] Roles and permissions: route data, menu filtering, `*mossCan` directive
- [x] Mock auth with demo users per role, documented in the README
- [x] Signed-in pages inside the app shell: overview at `/` with shortcuts, a "coming soon" page for every section that is not built yet

## Stage 4 — the CRUD pattern (Contacts)

- [x] Contacts API: models, contract, HTTP and mock implementations with fixtures
- [ ] List: `tx-table` with sorting, paging, filters kept in the URL, saved views, bulk actions, export
- [ ] Detail page: summary, activity timeline, related deals
- [x] Form: create and edit with validation, unsaved-changes guard, delete with `tx-confirm`
- [ ] Empty, loading and error states on every page

## Stage 5 — CRM

- [ ] Dashboard: stat tiles, revenue and pipeline charts from `@tectra-ng/charts`, recent activity
- [ ] Companies: list, detail with contacts and deals
- [ ] Deals: pipeline on the `kanban` block with drag between stages, list view, deal page
- [ ] Tasks and activity: my tasks, due dates, calendar view, reminders
- [ ] Notes and attachments on contacts, companies and deals (`tx-file-upload`)

## Stage 6 — account and administration

- [ ] Profile: personal data, avatar, password, sessions, two-factor setup
- [ ] Settings: theme, style, language, notifications
- [ ] Users and roles: invite, change role, deactivate; role editor with permissions
- [ ] Audit log with filters

## Stage 7 — ship

- [ ] e2e smoke tests with Playwright: every page in light and dark, console errors, axe
- [ ] Dockerfile with nginx and runtime config, `docker compose` example
- [ ] Starter: a script that strips the demo features and leaves the shell, auth and one CRUD feature
- [ ] First release: tag, GitHub release with a zip of the project, live demo on `moss.tectra-ng.com`
- [ ] README screenshots and a "Switch to your API" guide

## Kit candidates

Parts that every template will need. They are built in the tectra kit (its own roadmap and pull requests) and used here from npm, never copied between templates:

- Auth forms block: sign in, sign up, reset, two-factor code
- CRUD resource helper: list query state, paging, sorting, filters in the URL, mock table helpers
- Menu from config with permission filtering for `tx-app-layout`
- Tailwind theme of the tokens shipped by the kit (for example `@tectra-ng/themes/tailwind.css`), so every template imports one file instead of keeping its own `src/tailwind.css`
- Per-template mascot sprites for `tx-mascot` (a `sprite` input), so Moss shows its turtle

## The family

Moss is the first tectra template and the reference for the others. After Moss: Pip (SaaS landing, a different kind of app: prerendering and SEO), then Ember, Brick, Quill and Glim on the same foundation.
