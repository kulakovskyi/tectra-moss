# Governance

Moss is an open-source template under the MIT license, part of the tectra templates family. It follows the [governance of the tectra kit](https://github.com/kulakovskyi/tectra-ng/blob/main/GOVERNANCE.md): the same maintainers, roles and rules for granting access.

## Members with access to sensitive resources

| Member                                         | Role              | Access                                                                                                                                       |
| ---------------------------------------------- | ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| [@kulakovskyi](https://github.com/kulakovskyi) | Maintainer, owner | Repository admin (settings, rulesets, environments and their secrets, security advisories), the Cloudflare account with `moss.tectra-ng.com` |

Automation with access:

| Actor                       | Access                                                                                                          |
| --------------------------- | --------------------------------------------------------------------------------------------------------------- |
| `ci` workflow, `deploy` job | Deploys the demo with the Cloudflare token of the `demo` environment; runs only on `main`, after `ci-ok` passes |
| Dependabot                  | Opens dependency pull requests; they merge only after CI passes                                                 |

## Decisions

Decisions are made in public: in issues, discussions and pull requests. The maintainer has the final say. A change of direction is written down in [ROADMAP.md](ROADMAP.md), a change of process in this file or in [CONTRIBUTING.md](CONTRIBUTING.md).
