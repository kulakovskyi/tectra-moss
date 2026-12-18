# tectra fixes found in Moss

Kit issues found while building Moss, to be fixed in the tectra repository. Moss runs on `@tectra-ng/*` 0.4.4. Each item lists where it shows, the cause, the proposed fix and what Moss drops once the fix is released.

How to check: Moss in mock mode (`npx ng serve --port 4401`), the classic `tectra` style from the Moss preset, light and dark theme. Kit paths are relative to the tectra repository.

Nothing is open. Everything reported up to 0.4.3 shipped in 0.4.4 or was closed in tectra as intended behaviour:

- `tx-data-view` in the list layout has no inner padding on purpose: rows carry their own padding and full-width dividers. A frame that needs an inset sets `dataView.content.padding`.
- Table templates stay untyped without `txTableCellOf` and the other `…Of` inputs: Angular cannot pass the type of `value` into a template.
- Component tokens exist only on pages that render the component. A frame that matches a kit surface uses the semantic `--tx-content-radius` and `--tx-content-shadow` (Theming page, "A frame like a card").

---

## Add new items below

<!-- new item: where, cause, fix, what Moss drops after the release -->

### Kanban columns block horizontal scrolling of the board

- **Where:** Deals board (`/deals`), any `tx-kanban` with a fixed `height`.
- **Cause:** `.tx-kanban__list` in fixed-height mode sets `overscroll-behavior: contain` on both axes, so a horizontal wheel or trackpad swipe over a column stops there instead of scrolling the board.
- **Fix:** `overscroll-behavior-y: contain` only (`packages/blocks/kanban/src/kanban.component.scss`).
- **Moss drops:** the `.tx-kanban__list` rule at the end of `src/styles.scss`.
