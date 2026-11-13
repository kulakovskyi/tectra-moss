# Moss

**Admin and CRM template for Angular, built on the [tectra UI kit](https://tectra-ng.com).**

Moss is a calm, soft-edged workspace for teams that manage clients, deals and tasks. Its mascot is a small pixel turtle: slow is smooth, smooth is fast. Moss is a real application skeleton, not a gallery of screens — clone it, point it at your API and write your business logic.

> **Status:** work in progress. The plan is in [ROADMAP.md](ROADMAP.md). Live demo: [moss.tectra-ng.com](https://moss.tectra-ng.com) (opens with the first release).

## What you get

- **Angular 22**: standalone components, signals, zoneless, `OnPush`, lazy routes.
- **tectra components only** — every screen is built from `tx-*` components and blocks, themed by the Moss preset (soft style, emerald primary, olive surface) in light and dark.
- **Tailwind CSS 4 on the kit's tokens** — page layout and spacing with utility classes; colours, fonts, radii and shadows come from the tectra preset (`bg-card`, `text-muted`, `border-border`), so the theme, the style and dark mode switch them all at once.
- **Works without a backend.** Every API resource has an HTTP implementation and an in-memory mock with fixtures; the demo runs on the mocks, and one config value switches to your API.
- **Auth and access** — sign in, sign up, password reset, two-factor code, session with token refresh, roles and permissions for routes, menu items and buttons.
- **CRUD done once** — list with filters in the URL, sorting, paging, bulk actions and export; detail page; form with validation; delete with confirmation.
- **CRM pages** — dashboard, contacts, companies, deals pipeline, tasks and activity, settings, users and roles.
- **Two languages from day one** — English and Ukrainian with Transloco, one lazy-loaded translation scope per feature; the language switch also switches the texts inside tectra components.
- **Ready to ship** — runtime config, lint, CI, a Docker image with nginx and a Cloudflare deploy.

What is done and what is next: [ROADMAP.md](ROADMAP.md).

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

## Project structure

```
src/app/
  core/            app-wide services: runtime config, auth, HTTP, i18n, permissions
  layout/          the shell: sidebar menu from config, top bar, breadcrumbs
  api/<resource>/  models, the API contract, the HTTP and mock implementations
  pages/<feature>/ lazy routes: list, detail, form, presentational parts, the store
  shared/          Moss-only helpers
```

How the layers talk to each other and the rules they follow: [ARCHITECTURE.md](ARCHITECTURE.md).

## The tectra templates family

tectra templates are complete Angular applications built on the same kit. Each one has its own design language and its own pixel mascot, and each one solves a different job. They share the kit, so a fix in a component reaches every template with `npm update`.

| Template  | Mascot        | For                           | Design                                | Status      |
| --------- | ------------- | ----------------------------- | ------------------------------------- | ----------- |
| **Moss**  | turtle        | admin and CRM                 | calm, soft corners, natural greens    | in progress |
| **Ember** | little dragon | monitoring and ops dashboards | dark, dense, fiery accent             | planned     |
| **Brick** | golem         | store admin                   | brutalist, thick borders, bold blocks | planned     |
| **Pip**   | sparrow       | SaaS landing site             | light, airy, pill buttons             | planned     |
| **Quill** | owl           | docs and knowledge base       | paper, serif, editorial               | planned     |
| **Glim**  | firefly       | developer console             | neon on black, monospace              | planned     |

Every template lives in its own repository (`kulakovskyi/tectra-<name>`) and its demo on `<name>.tectra-ng.com`.

## Contributing and support

- How to propose a change: [CONTRIBUTING.md](CONTRIBUTING.md)
- Where to ask: [SUPPORT.md](SUPPORT.md)
- A problem in a tectra component itself: [tectra-ng issues](https://github.com/kulakovskyi/tectra-ng/issues)
- Security: [SECURITY.md](SECURITY.md)

## License

[MIT](LICENSE). Use Moss for anything, commercial projects included.
