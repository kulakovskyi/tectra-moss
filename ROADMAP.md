# Roadmap

Moss is built in stages, in this order. An item is ticked only when the code and the demo page exist and the page was checked. Moss is a showcase people take apart for their own product, so the plan goes for many visible pages that together show every part of tectra; the API stays a thin mock that feeds them.

## Definition of done (every item)

- Built from tectra components, blocks and the Moss preset; no hand-written colours.
- Works on the mock API: fixtures and simple list / get / save / delete, no business rules.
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
- [x] Menu badges
- [x] Top bar: command palette search over the menu (⌘K), language and theme switch, user menu with sign-out
- [ ] Top bar: notifications popover with tabs and a timeline, unread count on an `overlay-badge`, style switch
- [ ] Breadcrumbs from route data (`tx-breadcrumb`), `page-header` block on every page
- [ ] Network status in the top bar (`network-status` block), cookie notice on the public pages (`cookie-notice`)
- [x] 404, 403, 500 and maintenance pages with the Moss mascot

## Stage 3 — the CRUD pattern (Contacts)

- [x] Contacts API: models, contract, HTTP and mock implementations with fixtures
- [x] List: `tx-table` with sorting, paging, filters kept in the URL, bulk actions, export
- [x] Form: create and edit with validation, unsaved-changes guard, delete with `tx-confirm`
- [ ] Detail page: summary, activity `timeline`, related deals, notes with `mention-textarea`, attachments with `file-upload` and an `image` / `galleria` preview
- [ ] Contacts as cards: a `data-view` grid / list switch next to the table, `virtual-scroller` for a long "All contacts" list
- [ ] Import contacts: a `wizard` (upload a CSV with `file-upload`, map columns with `select`, preview in `table`, confirm) ending with `confetti`; the import progress comes from `polling`
- [ ] Empty, loading and error states on every page

## Stage 4 — dashboards and reports

Every chart of `@tectra-ng/charts` appears at least once, on a page where it means something.

- [ ] Dashboard: `stat-tiles` with `sparkline`, revenue `line`, deals by stage `column`, top sellers `bar-list`, quota `gauge`, recent activity `timeline`, quick actions with `action-tile`
- [ ] Sales dashboard: target vs actual `bullet`, plan vs fact `combo`, monthly change `waterfall`, forecast band `range-area`, win rate `radial-bar`
- [ ] Pipeline report: stage conversion `funnel`, lead source to outcome `sankey`, deal mix `segmented-bar`, revenue by region and product `sunburst`, share by source `pie`
- [ ] Team report: skills and activity `radar`, deal size vs cycle `scatter`, cycle length `boxplot`, leaderboard over time `rank-line`
- [ ] Finance report: deal value moves `candlestick`, cash flow `waterfall`, the report table with `tree-table` (region → team → seller) and `export`
- [ ] Projects timeline: onboarding projects on a `gantt` chart
- [ ] Org chart: the sales team on `org-chart`
- [ ] Report builder: pick metrics and breakdowns with `listbox`, `tree-select`, `cascade-select`, date ranges with `datepicker`, the chart updates live

## Stage 5 — CRM pages

- [ ] Companies: `data-view` of company cards with logos, `country-select` and flags, detail with `tabs` (overview, contacts, deals, notes), an `accordion` of company facts
- [ ] Deals board: pipeline on the `kanban` block with drag between stages, card counts and sums with `amount`, a list view toggle with `button-group`
- [ ] Deal page: stage `stepper`, value with `amount` and `currency`, probability `knob` and `slider`, priority `rating`, line items with `list-input` and `input-number`, files and comments
- [ ] Products: price list in `tree-table` by category, product page with `carousel` / `galleria`, price editor with `input-number`, `input-mask` for SKUs, `chips-input` for tags
- [ ] Quotes and invoices: create a quote in a `wizard`, invoice page ready to print with `export-font`, a payment `qr-code`, status `pill`s and `tag`s
- [ ] Tasks: my tasks with `checkbox` rows and due dates, `month-calendar` view, a day plan with `splitter` and `analog-clock`, a `countdown` to the next meeting, `pinned-tabs` for saved filters
- [ ] Inbox: conversations list that loads more on `scroll-end` and a thread in a `scroll-panel`, `mention-textarea` replies, `email-suggestion` on the "to" field, `speed-dial` for quick actions
- [ ] Calendar: meetings by month with `month-calendar`, booking a meeting in a `drawer` with `datepicker` and time slots on `toggle-button`
- [ ] Help center: categories in a `tree`, articles in an `accordion`, `truncate-text` previews, search with `highlight-text`, "Was this helpful?" with `rating`
- [ ] Onboarding: a checklist on `progress-bar` and `stepper`, the mascot as a guide, `confetti` when everything is done

## Stage 6 — account and administration

- [x] Profile: personal data, avatar, email and password
- [ ] Profile: active sessions in a `table`, two-factor setup with `qr-code`, `input-otp` and backup codes copied with `clipboard`
- [ ] Settings, workspace: name and logo with `file-upload` + `image`, brand colour with `color-picker`, `fieldset` groups, time zone `select`
- [ ] Settings, appearance: `switch-theme`, style switch, `switch-language`, density with `radio-button`
- [ ] Settings, notifications: a matrix of `toggle-switch` per channel and event
- [ ] Settings, integrations: cards with brand icons, connect / disconnect with `toggle-switch` and `confirm`
- [ ] Settings, billing: plan cards, usage on `progress-bar` and `knob`, invoices `table` with `export`
- [ ] API keys: the `console-layout` block, keys with `clipboard`, `password-generator` for secrets, request log in a `virtual-scroller`
- [ ] Users: list with `avatar`s and status, invite in a `dialog` with `chips-input` and `email-suggestion`, deactivate with `confirm`
- [ ] Audit log: `table` with `filters-panel`, date range, `tree` of changed fields in the row details

## Stage 7 — the kit gallery

A "Components" section in the menu, one page per group, for every tectra part that no CRM page above uses naturally, each with its variants (sizes, severities, states, light and dark):

- [ ] Forms: every input, select, picker and toggle, `key-filter`, `input-group`, `icon-field`, `label`, `field` states
- [ ] Buttons and menus: `button` variants, `split-button`, `button-group`, `speed-dial`, `menu`, `menubar`, `actions-menu`, `toolbar`
- [ ] Data: `table` features, `tree-table`, `tree`, `data-view`, `paginator`, `timeline`, `virtual-scroller`
- [ ] Feedback: `message`, `toast`, `confirm`, `dialog`, `drawer`, `popover`, `tooltip`, `progress-spinner`, `skeleton`, `status-icon`, `empty-state`
- [ ] Media and misc: `avatar` groups, `badge`, `chip`, `image`, `galleria`, `carousel`, `divider`, `panel`, `fieldset`, `hover-effect`, `drag-scroll`, `qr-code`, `mascot` states
- [ ] Charts: every chart type side by side with its options
- [ ] Utilities: `auto-focus`, `style-class`, `stop-propagation`, `clipboard`, `in-view`, `breakpoint`, `relative-time`, `plural` shown with small live examples

## Stage 8 — ship

- [ ] e2e smoke tests with Playwright: every page in light and dark, console errors, axe
- [ ] Dockerfile with nginx and runtime config, `docker compose` example
- [ ] Starter: a script that strips the demo features and leaves the shell, auth and one CRUD feature
- [ ] First release: tag, GitHub release with a zip of the project, live demo on `moss.tectra-ng.com`
- [ ] README screenshots and a "Switch to your API" guide

## Kit candidates

Parts that every template will need. They are built in the tectra kit (its own roadmap and pull requests) and used here from npm, never copied between templates:

- Auth forms block: sign in, sign up, reset, two-factor code
- CRUD resource helper: list query state, paging, sorting, filters in the URL, mock table helpers
- Menu from config for `tx-app-layout`
- Tailwind theme of the tokens shipped by the kit (for example `@tectra-ng/themes/tailwind.css`), so every template imports one file instead of keeping its own `src/tailwind.css`
- Per-template mascot sprites for `tx-mascot` (a `sprite` input), so Moss shows its turtle

## The family

Moss is the first tectra template and the reference for the others. After Moss: Pip (SaaS landing, a different kind of app: prerendering and SEO), then Ember, Brick, Quill and Glim on the same foundation.
