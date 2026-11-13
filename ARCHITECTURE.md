# Architecture

Moss is one Angular CLI application. This file explains how it is split and which rules keep it easy to change. Read it before adding a page or an API resource.

## Layers

```
src/app/
  core/            app-wide singletons, provided once in app.config.ts
    config/        runtime config loaded from /config.json before the app starts
    auth/          session, sign-in flows, guards, the token interceptor
    http/          base URL and error interceptors, error to toast mapping
    i18n/          translations on top of @tectra-ng/core/i18n
    permissions/   roles, permission checks, the *mossCan directive
  layout/          the shell: tx-app-layout, menu built from a MENU config, top bar, breadcrumbs
  api/<resource>/  one folder per backend resource
  pages/<feature>/ one lazy route tree per feature
  shared/          Moss-only helpers used by more than one feature
```

Dependencies point down: `pages` → `api`, `layout`, `core`, `shared`; `layout` → `core`; `api` → `core`. A feature never imports another feature; what two features share moves to `shared/` (Moss-only) or to the tectra kit (everything a template would need).

## API resources

Each resource folder has the same files:

| File                     | Holds                                                                           |
| ------------------------ | ------------------------------------------------------------------------------- |
| `<resource>.models.ts`   | the types the backend returns and accepts                                       |
| `<resource>.api.ts`      | an abstract class: the contract the pages use                                   |
| `<resource>.http.ts`     | the `HttpClient` implementation of the contract                                 |
| `<resource>.mock.ts`     | the in-memory implementation with fixtures, delays and failures                 |
| `provide<Resource>Api()` | picks the mock or the HTTP implementation from `api.mode` in the runtime config |

Pages inject the abstract class only, so switching to your backend is one config value: `"api": { "mode": "http", "baseUrl": "https://api.example.com" }`.

List endpoints take one query shape — page, page size, sort field and order, filters — the shape `tx-table` emits and `@tectra-ng/utils/filter-state` keeps in the URL. A list answer is `{ items, total }`.

## Features

A feature folder holds its routes (`<feature>.routes.ts`), its pages (`list/`, `detail/`, `form/`), presentational components (`ui/`) and a signal store (`<feature>.store.ts`) that owns loading, errors and the current query. Pages are thin: they read the store and pass data to `ui/` components; `ui/` components take inputs, emit outputs and never inject services.

## Rules

- UI comes from tectra: `tx-*` components, blocks and directives. No native form controls, no hand-written colours — tokens through `var(--tx-…)` and the Moss preset.
- Signal APIs only: `input()`, `output()`, `model()`, `computed()`, `signal()`, `inject()`; `OnPush` everywhere; no `any`.
- Code must render on the server as in the browser: no bare `window` or `document`, browser-only work in `afterNextRender`.
- Anything every template would need (auth forms, the CRUD resource helper, the menu from config) is built in the tectra kit and used from npm, never copied between templates.
