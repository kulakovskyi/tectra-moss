# Architecture

Moss is one Angular CLI application. This file explains how it is split and which rules keep it easy to change. Read it before adding a page or an API resource.

## Libraries as folders

Moss is one Angular CLI application, but its code is split the way a monorepo splits it into libraries — as folders inside `src/app`. Every library has **one public barrel, `index.ts`**, in its folder and its own path alias in [`tsconfig.json`](tsconfig.json). Inside a library files import each other by relative path; across libraries only through the alias (`@moss-pages/shared/auth`), never `../../` into another library.

```
src/app/
  app.component.ts, app.config.ts, app.routes.ts    the app: bootstrap, providers, top-level routes
  interceptors/                                     base URL, token and API error interceptors

  api/                                              one library per backend route        @moss-api/<route>
    <route>/
      index.ts
      api/        <route>-api.service.ts            abstract contract the pages inject
                  <route>-http-api.service.ts       HttpClient implementation
                  <route>-mock-api.service.ts       in-memory implementation
      dto/        <name>.dto.ts, <name>.enum.ts     what the backend sends and accepts
      data/       <route>-fixtures.data.ts          mock fixtures
      providers/  <route>-api.provider.ts           provide<Route>Api(mode)
    shared/<capability>/                            api-level helpers  @moss-api/shared/<capability>
                                                    (http: ApiError, MockBackendService; session: the token)

  pages/
    not-auth/shell/                                 entry for guests  @moss-pages/not-auth/shell — layout, top bar, footer, the public pages
    auth/shell/                                     entry for signed-in users  @moss-pages/auth/shell — layout, the app pages
    shared/<capability>/                            app-wide capabilities  @moss-pages/shared/<capability>
                                                    auth, auth-flow, config, guards, i18n, theme, tokens
    <page>/                                         one folder per page: welcome, sign-in, sign-up, forgot-password,
                                                    reset-password, two-factor, dashboard, contacts, deals, …
      shell/                                        @moss-pages/<page>/shell — <page>.routes.ts (+ the page itself for a simple page)
      features/<feature>/                           @moss-pages/<page>/<feature> — a bigger page (welcome/features/landing)
      shared/<capability>/                          @moss-pages/<page>/shared/<capability> — used by 2+ features of the page
```

`app.routes.ts` has two branches on `''`: `canMatch: [signedInGuard]` loads the auth shell, otherwise the not-auth shell loads. A public page is added to `NOT_AUTH_ROUTES`, a signed-in page to `AUTH_ROUTES` — never to `app.routes.ts`. A guest who opens an unknown address goes to the sign-in page with `returnUrl`; a signed-in user who opens a guest page goes home.

A new library is a folder under `src/app/api` or `src/app/pages`, its `index.ts` and one alias in `tsconfig.json`.

### Inside a library

A library contains only `index.ts` and these folders — never loose `.ts`, `.html` or `.scss` files (except the shell's `<page>.routes.ts`):

| Folder                         | Holds                                                                                                                    |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------------ |
| `modules/<name>/`              | one component per folder: `<name>.component.ts`, `.html`, `.scss` (the style file exists even when empty)                |
| `modals/<name>/`               | one dialog per folder, same files                                                                                        |
| `services/`                    | `<name>.service.ts` — state and actions of the feature (signals, `rxResource`, write methods with their loading signals) |
| `data/`                        | `<name>.data.ts` — constants: options, initial filters, icons, translation scope objects                                 |
| `types/`                       | `<name>.interface.ts`, `<name>.type.ts`, `<name>.enum.ts`                                                                |
| `providers/`                   | `transloco.provider.ts` and other `provide…()` functions                                                                 |
| `functions/`                   | small pure functions the library exports                                                                                 |
| `guards/`, `tokens/`, `pipes/` | in the capabilities that own them                                                                                        |
| `i18n/`                        | `us.json` and `ua.json` of the library's translation scope                                                               |

- A module folder is never named after its feature: feature `sign-in` → module `sign-in-form`, page `landing` → `landing-page`.
- The entry component of a feature (the one the shell route loads) provides the feature's scope and services; the components inside it are presentational parts.
- No `utils/` folders, no catch-all `helpers.ts`, no `const` above a class, no types inside component or service files.

### Who may import whom

| From                              | May import                                                                                |
| --------------------------------- | ----------------------------------------------------------------------------------------- |
| `app`                             | the auth and not-auth shells (lazy), `pages/shared/*`, `api/*`                            |
| `pages/<page>/shell`              | its features (lazy), `pages/<page>/shared/*`, `pages/shared/*`, `api/*`                   |
| `pages/<page>/features/<feature>` | `pages/<page>/shared/*`, `pages/shared/*`, `api/*` — **never another feature or a shell** |
| `pages/**/shared/*`               | `pages/shared/*`, `api/*`                                                                 |
| `api/*`                           | `api/*` only — **never `pages`**                                                          |

What two features of one page share becomes a capability library in `pages/<page>/shared/` (named by what it does, like `auth-flow`), never one catch-all `shared` library. What every template would need goes into the tectra kit.

## API resources

Pages inject the abstract `<Route>ApiService` only. `provide<Route>Api(mode)` binds it to the mock or the HTTP implementation, and `app.config.ts` passes the mode from the runtime config, so switching to your backend is one value in `public/config.json`: `"api": { "mode": "http", "baseUrl": "https://api.example.com" }`.

The mock answers through `MockBackendService`: the same shapes and the same `ApiError` (`401`, `403`, `404`, `422` with field error codes) as the HTTP layer, after a latency set in the config.

List endpoints take one query shape — page, page size, sort field and order, filters — the shape `tx-table` emits and `@tectra-ng/utils/filter-state` keeps in the URL. A list answer is `{ items, total }`.

## Translations

Moss speaks English (`us`) and Ukrainian (`ua`) through Transloco; the codes match the tectra locales, so one switch changes both.

- One library = one scope = one file per language. A library that shows text has its scope, named `moss<Library>` and declared in `MossTranslationScope`, its `i18n/us.json` and `ua.json` with the same keys, and `providers/transloco.provider.ts` with a single `provide<Library>Scope()`. Shared words a library needs (field labels, error texts) are copied into its own file, never read from another scope. The entry component provides the scope; it loads lazily with the library; the root loader loads nothing.
- Page titles come from the `mossTitles` scope of `@moss-pages/shared/i18n`; route `title` values are its keys.
- Templates use the directive only: `*transloco="let t; prefix: 'moss<Feature>'"`, then `t('key')`. No `transloco` pipe, no user-facing text in `.ts` files — `.ts` holds keys.
- `MossLanguageService.setLanguage()` switches Transloco, the tectra locale (`TxLocaleService`), the `lang` attribute of the page and remembers the choice.

## Rules

- UI comes from tectra: `tx-*` components, blocks and directives. No native form controls, no hand-written colours — tokens through `var(--tx-…)` and the Moss preset.
- Styles are written the BEM way: templates carry only class names (`class="landing-hero__title"`, block = the component, elements `block__element`, modifiers `block__element--state`), never Tailwind utilities. The component's `.scss` styles each class with `@apply`:

  ```scss
  @reference "#moss-tailwind";

  .landing-hero__title {
    @apply m-0 text-4xl leading-tight font-bold sm:text-5xl;
  }
  ```

  `@reference "#moss-tailwind"` (an alias in `package.json` `imports` for [`src/tailwind.css`](src/tailwind.css)) makes the token theme available. The host's own layout goes into `:host { @apply …; }`, never `host: { class }` in the TypeScript.

- [`src/tailwind.css`](src/tailwind.css) maps the Tailwind theme onto the tectra tokens and removes the default palette, so only token colours exist (`bg-primary`, `bg-card`, `bg-ground`, `text-text`, `text-muted`, `border-border`, `bg-highlight`), and `dark:` follows the tectra theme. Prefer these semantic names over palette steps (`surface-0` is white in both modes). No arbitrary values (`bg-[#…]`, `text-[13px]`) — what `@apply` cannot say is plain CSS under the same class.
- Tailwind places kit components, it does not restyle them: the kit's own styles win over utilities on purpose. Give a kit component a BEM class when it needs placement or motion; change how it looks only with its `dt` / `pt` inputs or the Moss preset, never with `!` utilities.
- Signal APIs only: `input()`, `output()`, `model()`, `computed()`, `signal()`, `inject()`; `OnPush` everywhere; no `any`.
- Code must render on the server as in the browser: no bare `window` or `document`, browser-only work in `afterNextRender`.
- The landing hero's 3D scene (`welcome/features/landing`: `functions/create-mascot-scene.ts`) is the only place that uses three.js. The component imports it with a dynamic `import()` inside `afterNextRender`, so three.js stays a lazy chunk and never runs on the server; colours come from the theme tokens and update with the theme.
- Anything every template would need (auth forms, the CRUD resource helper, the menu from config) is built in the tectra kit and used from npm, never copied between templates.
