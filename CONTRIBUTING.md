# Contributing

Thanks for helping. Questions go to [Discussions](https://github.com/kulakovskyi/tectra-moss/discussions) — see [SUPPORT.md](SUPPORT.md). Roles and how decisions are made: [GOVERNANCE.md](GOVERNANCE.md).

## Template or kit?

Moss is one of the tectra templates. A problem or an idea in a component (`tx-table`, `tx-select`, a block) belongs to the [tectra kit](https://github.com/kulakovskyi/tectra-ng). Anything every template would need — auth forms, the CRUD helper, the menu from config — is built in the kit too. This repository holds what is specific to Moss: its pages, its API contracts and mocks, its preset.

## How a change lands

Nobody pushes to `main`. Every change goes through a pull request:

1. Branch from the latest `main`, commit with `git commit --signoff`, push the branch and open a pull request.
2. CI runs on the pull request. The required check **`ci-ok`** passes only when lint, formatting, unit tests, the build and the sign-off check pass (plus CodeQL and the dependency review on the public repository).
3. The pull request is squash-merged once `ci-ok` is green — the title becomes the commit on `main`.

## Requirements for acceptable contributions

1. Pick the next item in [ROADMAP.md](ROADMAP.md) and follow its definition of done.
2. Follow [ARCHITECTURE.md](ARCHITECTURE.md): the layer a file belongs to, API contracts with an HTTP and a mock implementation, thin pages over a signal store.
3. UI from tectra components and the Moss preset only; no native form controls, no hand-written colours.
4. A `*.spec.ts` next to every store, API implementation and non-trivial component. `npm run lint` must be clean, without warnings.
5. The pull request title is a conventional commit (`feat(deals): …`, `fix(auth): …`). CI checks it.
6. Every commit is signed off (see below).

## Coding standards

- **Angular:** the official [Angular style guide](https://angular.dev/style-guide) with signals — standalone components, `input()` / `output()` / `model()`, `inject()`, `OnPush`, no decorators for inputs and outputs, selector prefix `moss-`.
- **TypeScript:** `strict`, `strictTemplates`, no `any`.
- **Formatting:** Prettier ([`.prettierrc`](.prettierrc): single quotes, width 100) and [`.editorconfig`](.editorconfig).

## Developer Certificate of Origin

By signing off a commit you state that you wrote it or have the right to submit it under the project's MIT license, as described in the [Developer Certificate of Origin 1.1](https://developercertificate.org/). Sign off with:

```bash
git commit --signoff -m "fix(auth): …"
```

This adds `Signed-off-by: Your Name <your@email>` with the same email as the commit author. CI rejects a pull request with a commit that has no matching sign-off. Bot commits (Dependabot) are exempt.

## Dependencies

Moss depends on Angular and tectra and nothing else at runtime. A new runtime dependency needs a maintainer's approval in the pull request, an OSI-approved license and active maintenance. Dependabot groups minor and patch updates weekly; major versions are upgraded by hand.
