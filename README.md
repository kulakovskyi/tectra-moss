# Moss

**Admin and CRM template for Angular, built on the [tectra UI kit](https://tectra-ng.com).**

<p align="center"><img src="docs/screens/landing.jpg" alt="The Moss landing page: the headline “The calm CRM for small teams” next to the pixel mascot built from 3D voxels, standing on a patch of moss" /></p>

Moss is a calm, soft-edged workspace for teams that manage clients, deals and tasks. Its pixel mascot lives on a patch of moss: slow is smooth, smooth is fast. Moss is a real application skeleton, not a gallery of screens — clone it, point it at your API and write your business logic.

> **Status:** work in progress. The plan is in [ROADMAP.md](ROADMAP.md). Live demo: [moss.tectra-ng.com](https://moss.tectra-ng.com) (opens with the first release).

## What you get

- **Angular 22**: standalone components, signals, zoneless, `OnPush`, lazy routes.
- **tectra components only** — every screen is built from `tx-*` components and blocks, themed by the Moss preset (classic style, cyan primary, ink surface) in light and dark.
- **A calm layout** — large page titles, a sidebar grouped by job (workspace, sales, insights, administration, resources), detail pages as one scrollable column of sections instead of tabs, segmented controls for views and periods, tables with row dividers only and quiet row actions.
- **A 3D hero** — the landing page shows the Moss mascot as voxels on a patch of moss, drawn with three.js from the same sprite as `tx-mascot`. It follows the cursor, blinks, waves and jumps when you click it, takes its colours from the theme, pauses off screen and holds still under `prefers-reduced-motion`. three.js loads as its own lazy chunk, only on the landing page.
- **A UI kit gallery** — every tectra component live, on long pages with an "On this page" index that follows the scroll.
- **Tailwind CSS 4 on the kit's tokens** — page layout and spacing with utility classes; colours, fonts, radii and shadows come from the tectra preset (`bg-card`, `text-muted`, `border-border`), so the theme, the style and dark mode switch them all at once.
- **Works without a backend.** Every API resource has an HTTP implementation and an in-memory mock with fixtures; the demo runs on the mocks, and one config value switches to your API.
- **Auth and access** — sign in, sign up, password reset, two-factor code, session with token refresh, roles and permissions for routes, menu items and buttons.
- **CRUD done once** — list with filters in the URL, sorting, paging, bulk actions and export; detail page; form with validation; delete with confirmation.
- **CRM pages** — dashboard, contacts, companies, deals pipeline, tasks and activity, settings, users and roles.
- **Two languages from day one** — English and Ukrainian with Transloco, one lazy-loaded translation scope per feature; the language switch also switches the texts inside tectra components.
- **Ready to ship** — runtime config, lint, CI, a Docker image with nginx and a Cloudflare deploy.

What is done and what is next: [ROADMAP.md](ROADMAP.md).

## Screens

<table>
  <tr>
    <td><img src="docs/screens/dashboard.jpg" alt="The overview: key numbers with sparklines, revenue against the plan and the team quota" /></td>
    <td><img src="docs/screens/deals.jpg" alt="The deals board: open deals by stage with totals and owners" /></td>
  </tr>
  <tr>
    <td><img src="docs/screens/contact.jpg" alt="A contact page: summary, details, then activity, notes, deals and files as sections" /></td>
    <td><img src="docs/screens/components.jpg" alt="The forms gallery with the On this page index on the right" /></td>
  </tr>
  <tr>
    <td><img src="docs/screens/landing-dark.jpg" alt="The landing page in the dark theme" /></td>
    <td><img src="docs/screens/reports-dark.jpg" alt="The sales report in the dark theme" /></td>
  </tr>
</table>

<p align="center">
  <img src="docs/screens/mobile-landing.jpg" width="260" alt="The 3D mascot on a phone" />
  <img src="docs/screens/mobile-contacts.jpg" width="260" alt="Contacts as cards on a phone" />
</p>

## Quick start

```bash
git clone https://github.com/kulakovskyi/tectra-moss.git my-app
cd my-app
npm ci
npm start
```

Open http://localhost:4400. Node 22.12 or newer (24 recommended, see [.nvmrc](.nvmrc)).

## Commands

| Task                                             | Command                                   |
| ------------------------------------------------ | ----------------------------------------- |
| Dev server on port 4400                          | `npm start`                               |
| Production build into `dist/tectra-moss/browser` | `npm run build`                           |
| Lint, no warnings allowed                        | `npm run lint`                            |
| Format / check formatting                        | `npm run format` / `npm run format:check` |
| Lint, formatting and production build in one go  | `npm run check`                           |

## Sign-in and the API

Out of the box Moss runs on the mock API (`"mode": "mock"` in [`public/config.json`](public/config.json)): sign-up, sign-in, two-step codes and password reset all work in the browser, and the sign-in form opens with a demo admin account already filled in; the mock also has a manager (with a two-step code), an agent and a viewer, listed in [`auth-fixtures.data.ts`](src/app/api/auth/data/auth-fixtures.data.ts). New accounts and changed passwords are kept in the browser's local storage.

The rest of `public/config.json` is read at start too, with no rebuild:

| Key                   | What it does                                                                                                 |
| --------------------- | ------------------------------------------------------------------------------------------------------------ |
| `api.mockLatencyMs`   | Delay of every mock answer, so loading states and skeletons can be seen                                      |
| `api.mockFailureRate` | Share of mock requests that fail with `503`, from `0` to `1`, to try error messages and "Try again"          |
| `features.*`          | Turn parts off: `signUp`, `commandPalette`, `contactsExport`, `contactsBulkActions` (a missing key stays on) |

The error, not-found and maintenance pages open at `/error`, `/not-found` and `/maintenance` (the "System pages" menu section links to them); an unknown address of a signed-in user shows the not-found page.

To use your backend, set `"mode": "http"` and `"baseUrl"` in `public/config.json` (no rebuild needed) and serve these endpoints. The token comes back as `Authorization: Bearer <token>` on every later request.

| Method and path            | Body                                 | Answer                                                                                                                                                                                  |
| -------------------------- | ------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `POST auth/sign-in`        | `{ email, password }`                | `{ kind: 'session', session: { token, user } }` or `{ kind: 'twoFactor', challenge: { challengeId, email } }`; `401` for wrong credentials                                              |
| `POST auth/two-factor`     | `{ challengeId, code }`              | `{ token, user }`; `422` with `fieldErrors: { code: 'invalidCode' \| 'expired' }`                                                                                                       |
| `POST auth/sign-up`        | `{ name, company, email, password }` | `{ token, user }`; `422` with `fieldErrors: { email: 'taken' }`                                                                                                                         |
| `POST auth/password-reset` | `{ email }`                          | `{ previewUrl: null }` — always the same answer, whether the account exists or not                                                                                                      |
| `PUT auth/password-reset`  | `{ token, password }`                | `204`; `422` with `fieldErrors: { token: 'expired' }`                                                                                                                                   |
| `GET auth/me`              | —                                    | `user`                                                                                                                                                                                  |
| `PATCH auth/me`            | `{ name, company }`                  | `user`; `422` with `fieldErrors: { name: 'required' }`                                                                                                                                  |
| `PUT auth/me/avatar`       | `{ image }` (data URL or `null`)     | `user`                                                                                                                                                                                  |
| `PUT auth/me/password`     | `{ currentPassword, newPassword }`   | `{ changedAt, sessionsEnded, notificationEmail }`; `422` with `fieldErrors: { currentPassword: 'invalid' }` or `{ newPassword: 'sameAsCurrent' }`; `429` after too many wrong passwords |
| `POST auth/me/email`       | `{ email }`                          | `{ email, expiresAt, resendAt, previewCode }` (`previewCode` is `null` on a real backend); `422` with `fieldErrors: { email: 'same' \| 'taken' }`; `429` before `resendAt`              |
| `PUT auth/me/email`        | `{ code }`                           | `user`; `422` with `fieldErrors: { code: 'invalid' \| 'expired' }`                                                                                                                      |
| `POST auth/sign-out`       | —                                    | `204`                                                                                                                                                                                   |

`user` is `{ id, name, email, company, role, avatar, twoFactorEnabled, passwordChangedAt, emailVerifiedAt }` with `role` one of `admin`, `manager`, `agent`, `viewer`; dates are ISO strings or `null`. Field errors are codes, not sentences: Moss shows them in the user's language.

### Contacts

Lists take one query shape and answer `{ items, total }`: `page` (1-based), `limit` (10 by default), `sortField`, `sortOrder` (`asc` / `desc`, absent when unsorted), `search`, plus the route's own filters; array filters repeat the key (`status=lead&status=customer`).

| Method and path             | Query or body                                                                       | Answer                                                                                                      |
| --------------------------- | ----------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| `GET contacts`              | `page`, `limit`, `sortField`, `sortOrder`, `search`, `status` (repeated), `ownerId` | `{ items: contact[], total }`; `search` matches name, email and company                                     |
| `GET contacts/owners`       | —                                                                                   | `[{ id, name }]`                                                                                            |
| `GET contacts/:id`          | —                                                                                   | `contact`; `404` for an unknown id                                                                          |
| `POST contacts`             | `{ name, email, phone, company, jobTitle, status, ownerId }`                        | `contact`; `422` with `fieldErrors: { email: 'taken' }`                                                     |
| `PUT contacts/:id`          | the same body                                                                       | `contact`; `404`, `422` as above                                                                            |
| `DELETE contacts/:id`       | —                                                                                   | `204`; `404` for an unknown id                                                                              |
| `GET contacts/export`       | the list query without `page` and `limit`                                           | `contact[]` — every contact that matches, for CSV / Excel / PDF export                                      |
| `PATCH contacts/bulk`       | `{ ids, status?, ownerId? }`                                                        | `contact[]` (the changed ones); `404` if an id is unknown, `422` with `fieldErrors: { ownerId: 'unknown' }` |
| `POST contacts/bulk-delete` | `{ ids }`                                                                           | `204`; `404` if an id is unknown                                                                            |

`contact` is `{ id, name, email, phone, company, jobTitle, status, owner: { id, name }, lastActivityAt, createdAt }` with `status` one of `lead`, `prospect`, `customer`, `churned`. The mock serves 72 contacts from [`contacts-fixtures.data.ts`](src/app/api/contacts/data/contacts-fixtures.data.ts), kept in memory until the page reloads.

### Dashboard, reports, projects and the org chart

Read-only answers that feed the charts. Every answer carries numbers, ids, enum values and ISO dates only; names of series, stages and months are translated in the page. With the "Return empty lists" switch on the Demo states page, the mock answers with empty arrays.

| Method and path               | Query                                                                                                                                                                                                             | Answer                                                                                                                  |
| ----------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| `GET dashboard`               | —                                                                                                                                                                                                                 | key numbers with trends, revenue by month against the plan, deals by stage, top sellers, quota, recent activity         |
| `GET reports/sales`           | `period` (`quarter`, `year`)                                                                                                                                                                                      | plan vs won by month, targets by rep, win rate by region, the revenue bridge, the forecast band                         |
| `GET reports/pipeline`        | `ownerId` (optional)                                                                                                                                                                                              | lead source flows, stage conversion, open pipeline by region and product, won revenue by source, deals by size          |
| `GET reports/pipeline/owners` | —                                                                                                                                                                                                                 | `[{ id, name }]`                                                                                                        |
| `GET reports/team`            | `period` (`quarter`, `halfYear`, `year`)                                                                                                                                                                          | ranks over time, deals with size and cycle, sales profile, cycle lengths, activity by weekday and hour                  |
| `GET reports/finance`         | `period` (`quarter`, `halfYear`, `year`)                                                                                                                                                                          | weekly pipeline value (open, high, low, close, volume), cash flow, spend by category, revenue by region → team → seller |
| `GET reports/builder`         | `metric` (`revenue`, `newDeals`, `meetings`, `calls`, `newContacts`), `breakdown` (`seller`, `team`, `industry`, `companySize`, `source`, `plan`), `scope` (optional region or country), `from`, `to` (ISO dates) | series by period for each segment of the breakdown                                                                      |
| `GET projects`                | `health` (optional: `onTrack`, `atRisk`)                                                                                                                                                                          | onboarding projects with tasks, owners, progress, milestones and today's date                                           |
| `GET org-chart`               | `region` (optional: `northAmerica`, `europe`, `asiaPacific`)                                                                                                                                                      | the sales team as a tree with role, region and quota attainment                                                         |

The exact shapes are the DTOs in each library under [`src/app/api`](src/app/api); the mock fixtures sit next to them in `data/`.

### CRM pages

Lists use the same query and answer as contacts (`page`, `limit`, `sortField`, `sortOrder`, `search` plus the route's filters → `{ items, total }`); writes answer the saved record, `404` for an unknown id and `422` with `fieldErrors` for invalid input. The mock keeps every change in memory until the page reloads (onboarding progress stays in local storage).

| Resource            | Endpoints                                                                                                                                                                                                                        |
| ------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Inbox               | `GET inbox/conversations`, `GET inbox/conversations/:id`, `GET inbox/summary`, `GET inbox/teammates`, `POST inbox/conversations`, `POST inbox/conversations/:id/messages`, `PATCH inbox/conversations/:id` (read, archived)      |
| Companies           | `GET companies`, `GET companies/options`, `GET companies/:id`, `PUT companies/:id`, `GET companies/:id/notes`, `POST companies/:id/notes`, `DELETE companies/:id/notes/:noteId`                                                  |
| Deals               | `GET deals`, `GET deals/board`, `GET deals/owners`, `GET deals/:id`, `POST deals`, `PATCH deals/:id`, `POST deals/:id/move`, `GET` / `POST deals/:id/comments`, `GET` / `POST deals/:id/files`, `DELETE deals/:id/files/:fileId` |
| Tasks               | `GET tasks`, `GET tasks/range`, `GET tasks/summary`, `GET tasks/relations`, `POST tasks`, `PUT tasks/:id`, `PATCH tasks/:id/complete`, `DELETE tasks/:id`                                                                        |
| Calendar            | `GET calendar/meetings`, `GET calendar/meetings/next`, `GET calendar/slots`, `GET calendar/attendees`, `POST calendar/meetings`, `POST calendar/meetings/:id/cancel`                                                             |
| Products            | `GET products/groups`, `GET products/tags`, `GET products/:id`, `GET products/:id/related`, `PUT products/:id`                                                                                                                   |
| Quotes and invoices | `GET invoices`, `GET invoices/summary`, `GET invoices/customers`, `GET invoices/:id`, `POST invoices`, `POST invoices/:id/send`, `POST invoices/:id/pay`, `POST invoices/:id/duplicate`                                          |
| Help center         | `GET help-center/categories`, `GET help-center/articles`, `POST help-center/articles/:id/feedback`; both reads take `locale`                                                                                                     |
| Getting started     | `GET onboarding`, `PATCH onboarding/steps/:id`, `POST onboarding/reset`                                                                                                                                                          |

### Account and administration

| Resource        | Endpoints                                                                                                                                                                                                                                                                            |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Account         | `GET account/sessions`, `DELETE account/sessions/:id`, `DELETE account/sessions` (all other sessions), `GET account/two-factor`, `POST account/two-factor/setup`, `POST account/two-factor/confirm`, `POST account/two-factor/backup-codes`, `DELETE account/two-factor`             |
| Users and roles | `GET users` (list query + `role`, `status`), `GET users/summary`, `POST users/invites`, `POST users/:id/invite` (resend), `DELETE users/:id` (cancel an invite), `PATCH users/:id/role`, `POST users/:id/deactivate`, `POST users/:id/reactivate`                                    |
| Settings        | `GET` / `PUT settings/workspace`, `GET` / `PUT settings/appearance`, `GET` / `PUT settings/notifications`, `GET settings/integrations`, `POST` / `DELETE settings/integrations/:id/connection`, `GET settings/billing`, `PUT settings/billing/plan`, `GET settings/billing/invoices` |
| API keys        | `GET api-keys`, `POST api-keys` (answers the full secret once), `DELETE api-keys/:id`, `GET api-keys/requests`, `GET` / `PUT api-keys/webhook-signing`                                                                                                                               |
| Audit log       | `GET audit-log` (list query + `actorId`, `action`, `from`, `to`), `GET audit-log/actors`, `GET audit-log/export`                                                                                                                                                                     |

## Project structure

```
src/app/
  app.component.ts, app.config.ts, app.routes.ts
  interceptors/              base URL, token, API errors
  api/<route>/               @moss-api/<route>: api/ (contract, HTTP, mock), dto/, data/, providers/
  api/shared/<capability>/   @moss-api/shared/<capability>: errors, mock backend, session token
  pages/not-auth/shell/      @moss-pages/not-auth/shell: entry for guests (layout, top bar, footer, public pages)
  pages/auth/shell/          @moss-pages/auth/shell: entry for signed-in users (layout, app pages)
  pages/shared/<capability>/ @moss-pages/shared/<capability>: auth, auth-flow, config, guards, i18n, theme
  pages/<page>/shell/        @moss-pages/<page>/shell: one page (welcome, sign-in, sign-up, forgot-password, reset-password, two-factor, dashboard)
  pages/<page>/features/     @moss-pages/<page>/<feature>: modules/, services/, data/, types/, providers/, i18n/
```

Every folder above is a library with one `index.ts` and its own alias. Styles are BEM classes in the templates and `@apply` in each component's SCSS. How they fit together and who may import whom: [ARCHITECTURE.md](ARCHITECTURE.md).

## The tectra templates family

tectra templates are complete Angular applications built on the same kit. Each one has its own design language and its own pixel mascot, and each one solves a different job. They share the kit, so a fix in a component reaches every template with `npm update`.

| Template  | Mascot        | For                           | Design                                | Status      |
| --------- | ------------- | ----------------------------- | ------------------------------------- | ----------- |
| **Moss**  | turtle        | admin and CRM                 | calm, classic corners, cool cyan      | in progress |
| **Ember** | little dragon | monitoring and ops dashboards | dark, dense, fiery accent             | planned     |
| **Brick** | golem         | store admin                   | brutalist, thick borders, bold blocks | planned     |
| **Pip**   | sparrow       | SaaS landing site             | light, airy, pill buttons             | planned     |
| **Quill** | owl           | docs and knowledge base       | paper, serif, editorial               | planned     |
| **Glim**  | firefly       | developer console             | neon on black, monospace              | planned     |

Every template lives in its own repository (`kulakovskyi/tectra-<name>`) and its demo on `<name>.tectra-ng.com`.

## Credits

- [three.js](https://threejs.org) (MIT) draws the 3D mascot on the landing page; the voxels are built from the tectra mascot sprite, no model files.
- Fonts: [Onest](https://github.com/googlefonts/onest) and [JetBrains Mono](https://www.jetbrains.com/lp/mono/) (SIL Open Font License 1.1).
- Everything else that ships with the app, with its license: [THIRD_PARTY_LICENSES.md](THIRD_PARTY_LICENSES.md).

## Contributing and support

- How to propose a change: [CONTRIBUTING.md](CONTRIBUTING.md)
- Where to ask: [SUPPORT.md](SUPPORT.md)
- A problem in a tectra component itself: [tectra-ng issues](https://github.com/kulakovskyi/tectra-ng/issues)
- Security: [SECURITY.md](SECURITY.md)

## License

[MIT](LICENSE). Use Moss for anything, commercial projects included.
