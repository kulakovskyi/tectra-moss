# Security policy

## Supported versions

Security fixes go into the latest release of Moss. Fixes in tectra components ship with the kit; update `tectra-ng` to get them.

## What you can and cannot expect

Moss is a template: you copy it and it becomes your application. It has the security your backend and your deployment give it.

**You can expect:**

- No secrets in the repository and no calls to any address except the API in your runtime config.
- Text from the API is rendered as text; Moss never binds untrusted HTML.
- Works under a Content Security Policy without `unsafe-eval`.
- Auth flows that send credentials only to your API, refresh tokens before they expire and clear the session on sign-out.

**You cannot expect:**

- Real security from the mock API. The mock users, passwords and tokens exist only to run the demo; switch `api.mode` to `http` and use your backend before going live.
- Authorization in the browser. Hidden menu items and disabled buttons are convenience; your API must check every permission again.
- Fixes for releases older than the latest.

## Reporting a vulnerability

Please do not open a public issue, discussion or pull request for a security problem.

Report it privately through GitHub: [**Report a vulnerability**](https://github.com/kulakovskyi/tectra-moss/security/advisories/new) (Security tab → Report a vulnerability). A problem inside a tectra component goes to the [kit's security policy](https://github.com/kulakovskyi/tectra-ng/security/policy).

Include the Moss version or commit, what an attacker can do and under which conditions, and steps to reproduce it.

## What happens next

- You get a first answer within **3 working days**.
- The report is confirmed or declined, with the reason, within **10 working days**.
- A confirmed vulnerability is fixed and released as soon as possible, and within **90 days** at the latest, then published as a GitHub security advisory with credit to you unless you prefer to stay anonymous.

## Secrets

The only secrets are the Cloudflare API token and account id of the `demo` environment, used by the deploy job on `main`. Nothing secret is committed; GitHub secret scanning and push protection are on once the repository is public.
