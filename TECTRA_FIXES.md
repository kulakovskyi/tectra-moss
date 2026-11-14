# tectra fixes found in Moss

Kit issues found while building Moss, to be fixed in the tectra repository. Moss runs on `@tectra-ng/*` 0.4.1. Each item lists where it shows, the cause, the proposed fix and what Moss drops once the fix is released.

How to check: Moss in mock mode (`npx ng serve --port 4401`), the `soft` style from the Moss preset, light and dark theme.

---

## 1. The expanded `tx-app-layout` sidebar goes under the page content

**Priority:** bug, fix first.

**Where:** fold the sidebar ("Let the menu fold"), hover it — it expands, and the page cards and the sticky profile navigation (`/profile`) are drawn over it.

**Cause:** `packages/blocks/app-layout/src/app-layout.component.scss`

```scss
.tx-app-layout__slot {
  position: sticky;
  flex-shrink: 0;
}
```

`position: sticky` creates its own stacking context, so `z-index: var(--tx-app-layout-sidebar-z-index)` on `.tx-app-layout__sidebar` only works inside the slot, while the slot itself sits on level 0. Any positioned or transformed content that comes after the slot in the DOM (`position: relative | sticky`, an element with a running or filled `transform` animation) is painted over the expanded sidebar.

**Fix:**

```scss
.tx-app-layout__slot {
  position: sticky;
  flex-shrink: 0;
  z-index: var(--tx-app-layout-sidebar-z-index);
}
```

On narrow screens the `narrow` mixin sets the slot to `position: static`, where `z-index` has no effect. Check that the mask (`z-index` 998) and the mobile drawer behave as before.

**Second symptom — the sidebar jerks while it opens:** once the expanding sidebar slides under positioned content, the pointer is over that content, the sidebar gets `mouseleave` and folds, the content is uncovered, the sidebar gets `mouseenter` again — open / fold flicker. Measured in Moss on `/profile`: without the fix the width drops 101 → 74px while the pointer stays at x=150; with the fix it stays at 224px.

**Check:** a page with a `position: sticky` block and a block under a `transform` animation next to the folded sidebar; on hover the expanded sidebar is on top and opens without flicker.

**Moss drops after the release:** the `.tx-app-layout__slot { z-index: … }` rule in `src/styles.scss`.

---

## 2. The `tx-popover` arrow sits on the rounded corner

**Where:** the account popover in the Moss top bar (`placement="bottom-end"`, the trigger is a 37px avatar). The arrow hangs apart from the panel, with a gap and a cut shadow at the corner.

**Cause:** `packages/ui/popover`, the arrow position:

```css
inset-inline-start: clamp(
  var(--tx-popover-arrow-size),
  var(--tx-popover-arrow-offset),
  100% - var(--tx-popover-arrow-size)
);
```

`--tx-popover-arrow-offset` is the trigger centre; with `*-end` and a small trigger that is ~18px from the panel edge. The `clamp` bounds only count the arrow size, not the corner radius: in the `soft` style the popover has `borderRadius: 18px` (`packages/themes/src/styles/soft/overlays.tokens.ts`), so the arrow lands on the curve.

**Fix:** include the radius in both bounds:
`clamp(calc(var(--tx-popover-border-radius) + var(--tx-popover-arrow-size)), var(--tx-popover-arrow-offset), calc(100% - var(--tx-popover-border-radius) - var(--tx-popover-arrow-size)))`.
The same for the `left` / `right` sides (`top: clamp(…)`). If the arrow then leaves the trigger centre, shift the panel a little for `*-start` / `*-end` rather than draw the arrow on the curve.

**Same in `tx-table-actions`:** the overflow popover of row actions (`…`, `placement="bottom-end"`, a small round trigger) shows the same detached arrow on its rounded corner.

**Moss drops after the release:** `ACCOUNT_POPOVER_DT` in `src/app/pages/auth/shell/data/account-menu.data.ts` and `[dt]="popoverDt"` in `auth-top-bar.component.html` (the radius is lowered to `radius-md` there for now).

---

## 3. The `tx-tooltip` arrow does not meet the panel

**Where:** the "Let the menu fold" tooltip on the sidebar pin button (`side=right`, one line of text). A gap shows where the arrow joins the tooltip body.

**Cause (from the code):** `packages/ui/tooltip/src/tooltip-panel.component.scss`

- the arrow is a square rotated by 45° (`--tx-tooltip-arrow-size: 5px`), half outside the edge (`left: calc(var(--tx-tooltip-arrow-size) / -2)`), `background: inherit`;
- in the `soft` style the tooltip has `borderRadius: radius-xl` (`overlays.tokens.ts`), so a one-line tooltip is a pill and its side is an arc, not a straight line; the square meets the arc, the body edge recedes above and below the centre, and a gap appears;
- `box-shadow` sits on the host and the arrow, its child, has no shadow, so the joint also shows a shadow step.

**Fix (direction, verify at 2x zoom):**

- draw the arrow as a `clip-path` triangle instead of a rotated square and tuck its base 1–2px into the body so the joint overlaps;
- for the `left` / `right` sides account for the radius: cap the tooltip radius (`min(var(--tx-tooltip-border-radius), …)`) or move the arrow inwards by the curve depth;
- use the same `clamp` with the radius as the popover (item 2).

**Check:** all four sides, one-line and multi-line text, the `soft` and the base style, light and dark theme.

---

## 4. A static `title` on `tx-app-layout` gives a native tooltip over the whole app

**Where:** Moss had `<tx-app-layout title="Moss">` — a native "Moss" tooltip followed the cursor everywhere in the app.

**Cause:** the component input is named `title`. Written statically, Angular passes the value to the input, but the `title` attribute stays on the host element, and the browser shows it as a native tooltip for every descendant.

**Fix (pick one):**

- drop the attribute from the host: `host: { '[attr.title]': 'null' }`;
- or rename the input (`brand` / `name`) with a transition period and a note in `UPGRADING.md`.

Check the other components with a `title` input (`tx-card`, `tx-page-header`, `tx-empty-state`, …) — they share the trap.

**Moss after the release:** may go back to a static `title="Moss"` instead of `[title]="brandName"` in `auth-layout` (optional).

---

## 5. `tx-avatar` always gives a native tooltip with the name

**Where:** avatars in the account popover, the profile navigation and the photo block show a native tooltip with the name on hover, while the name is written next to them.

**Cause:** `tx-avatar` has `"[attr.title]": "showsTooltip() ? null : (name() ?? null)"` — the only choice is the kit tooltip or a native `title`; there is no way to have none.

**Fix:** a mode without any hint — `tooltip: boolean | 'none'` or a separate flag; keep the current default.

**Moss after the release:** turn the hint off on avatars that sit next to the written name (`auth-account-menu`, `profile-aside`, `profile-photo`).

---

## 6. A blinking text caret in a read-only field

**Where:** `/profile`, the "Email" field (`<input txInput readonly>`). The field looks disabled, but a click puts a blinking caret in it, as if it could be edited.

**Cause:** `packages/ui/styles/_form-field.scss`

```scss
@mixin readonly {
  background-color: var(--tx-form-field-readonly-background);
  cursor: default;
}
```

The field already changes its background and mouse cursor, but a native `readonly` input still shows the caret on focus, so the field looks disabled and editable at once.

**Fix:** add `caret-color: transparent;` to the `readonly` mixin. Selecting and copying the text, focus and screen reader reading stay. Check `txInput`, `tx-password`, `tx-textarea`, `tx-input-number`, `tx-datepicker` — every control that uses the mixin or styles `[readonly]` itself.

**In Moss (possible now, without a release):** make the "Email" field in `profile-general` `disabled` with a `lock` icon — no caret right away, but the field leaves the tab order.

---

## 7. The sidebar brand name sits higher than the logo

**Where:** the `tx-app-layout` sidebar header — "Moss" next to the logo reads about 1.5 device pixels too high on a retina screen.

**Cause:** `.tx-app-layout__brand` centres the logo and the name with `align-items: center`, but the name box includes the font's ascent and descent. With Onest (and most UI fonts) the descent space is larger than the space above the capitals, so the glyphs sit above the box centre. Line height does not change this: the half-leading is symmetric. Measured at 4x: the glyph centre is 6.5 device pixels (1.6 CSS px) above the logo centre.

**Fix:** trim the name box to the glyphs so centring works on the letters:

```scss
.tx-app-layout__name {
  text-box: trim-both cap alphabetic;
}
```

Measured with it: 2.5 device pixels (0.6 CSS px), the rest comes from the logo artwork. Apply the same to `tx-public-header` and any other brand block that pairs a logo with a name. Browsers without `text-box` keep the current look.

**Moss drops after the release:** the `.tx-app-layout__name` rule in `src/styles.scss`.

---

## 8. The folded sidebar jumps down and back up while it opens

**Where:** fold the `tx-app-layout` sidebar, switch Moss to `ua`, hover the sidebar — while it widens, the whole menu below the first section title drops by ~17px and comes back up. In `us` it does not show, because "Workspace" fits on one line.

**Cause:** `packages/ui/panel-menu/src/panel-menu.component.scss` sets `white-space: nowrap` on `.tx-panel-menu__section` only in the collapsed state (`:host(... .tx-panel-menu--collapsed)`). On hover the collapsed class goes away at once, while the sidebar width is still animating from the rail width (74px) to the full one (224px). The section title loses `nowrap` and wraps in the narrow column: measured per frame, "Робоча область" grows from 39 to 56px for a few frames and pushes every item below down, then unwraps. Item labels do not jump, because `.tx-panel-menu__label` has `white-space: nowrap` in every state.

**Fix:** give the sidebar section title the same treatment as the item label, in every state:

```scss
:host([data-styled][data-variant='sidebar']) .tx-panel-menu__section {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
```

**Check:** long section titles in every bundled locale, hover open and close of the folded sidebar, per-frame positions stay the same.

**Moss drops after the release:** the `.tx-app-layout__sidebar .tx-panel-menu__section` rule in `src/styles.scss`.

---

## 9. The `tx-filters-panel` buttons stay square in the `soft` style

**Where:** `/contacts`, the filters panel — the layout button (sliders icon) is a rounded square next to the round reset `txButton`, and every other button in Moss is a pill.

**Cause:** the `soft` style rounds `button.root.borderRadius` to `22px` (`packages/themes/src/styles/soft/controls.tokens.ts`), but `filtersPanel.button.borderRadius` keeps the base `radius-md`; the panel draws its own buttons (`.tx-filters-panel__menu-button`, the folded "Filters" toggle) from that token.

**Fix:** in the `soft` style set `filtersPanel.button.borderRadius` to the same value as the button (`'22px'`, or a reference to the button token so they cannot drift). Check every component that draws its own button-like control (`tx-filters-panel`, `tx-table-settings`, paginator links, `tx-command-palette` trigger) against `txButton` in each bundled style.

**Moss drops after the release:** the `definePreset` override of `filtersPanel.button.borderRadius` in `src/app/pages/shared/theme/data/moss-preset.data.ts`.

---

## 10. Paging, sorting and filtering scroll the page to the top

**Where:** `/contacts` — scroll down, click page 2 (or sort, or change a filter): the page jumps to the top.

**Cause:** `txFilterState({ url: true })` writes the filters into the URL through a router navigation, and an app with `withInMemoryScrolling({ scrollPositionRestoration: 'enabled' | 'top' })` scrolls to the top on every new navigation, including one that only changes the query string. Every template that keeps list state in the URL hits this.

**Fix (pick one or both):**

- ship a router helper with the kit, for example `provideTxScrolling()` / `withTxScrolling()`: restore the saved position on back / forward, scroll to the top only when the path changes, leave anchors to the router, do nothing on query-only navigations;
- document in `txFilterState` that `url: true` needs it, and show it in the list examples.

**Moss today:** `scrollPositionRestoration: 'disabled'` in `src/app/app.config.ts` plus `provideMossScrolling()` (`src/app/pages/shared/scrolling`) doing exactly that. **Moss drops after the release:** the `scrolling` library, replaced by the kit helper.

---

## 11. `tx-table` `lazyLoad` and `txFilterState.patch` reload a list forever

**Where:** a lazy `tx-table` whose list comes from `rxResource({ params: () => filters.value(), … })` — the list never leaves the loading state.

**Cause, two parts that meet:**

- `txFilterState.patch()` always stores a new object, even when every patched value equals the current one, so `filters.value()` changes by reference and every consumer re-runs;
- `tx-table` emits `lazyLoad` on init (`lazyLoadOnInit`, default `true`) with the state it was given. When the page shows a skeleton while the resource has no value (a new `params` value resets `rxResource.value`), the table is destroyed and created again on every load, emits `lazyLoad` again, the patch makes a new object, the resource reloads — a loop. Measured in Moss: five `listContacts` calls in 1.5s, each cancelling the previous one.

**Fix:**

- `txFilterState.patch()` / `set()` keep the current object when nothing changed (`isSameValue`), and `value` uses value equality;
- `tx-table` skips `lazyLoad` when the new event equals the last emitted state;
- the kit candidate "CRUD resource helper" (ROADMAP) keeps the last page while the next one loads, so pages never fall back to the skeleton on paging.

**Moss today:** `ContactsService` compares the query with `isSameValue` in a `computed`, keeps the last page in a `linkedSignal`, and the table has `[lazyLoadOnInit]="false"`. **Moss drops after the release:** nothing has to go, but the `computed` with `isSameValue` becomes unnecessary.

---

## 12. `TxTitle.setPage()` cannot take a ready text

**Where:** `/contacts/:id` — the tab should read "Ava Varga · Moss", and it read "mossTitles.Ava Varga · Moss" with a missing-translation warning in the console.

**Cause:** `packages/utils/title` sends every page value through `TX_TITLE_CONFIG.translate` — both the route `title` keys from `TxTitleStrategy` and whatever a page passes to `setPage()`. A detail page that shows a record name (a contact, a deal, an invoice) has no way to say "this is already text, do not translate it", so an app that translates titles gets its record names looked up as keys.

**Fix:** let the caller say what it passes, for example `setPage(text, { translate: false })` or a separate `setPageText(text)`, and keep translating route keys as now. The docs example for a detail page should use it.

**Moss today:** `provideMossTitle()` (`src/app/pages/shared/i18n/providers/moss-title.provider.ts`) translates a value only when the key exists in the `mossTitles` scope and passes anything else through unchanged. **Moss drops after the release:** that existence check; `contact-detail` calls the new API instead.

---

## 13. An open popover stays above a modal's backdrop

**Where:** `/contacts` — open the row actions `…` popover, click "Delete": the confirm dialog opens, but the popover with the delete button stays open and is drawn above the dark backdrop, next to the dialog.

**Cause, two parts:**

- `TxDialogService` (`packages/ui/dialog/src/dialog.service.ts`) creates its overlay with `usePopover: false` and stacks it with `z-index: var(--tx-layer-modal)` (1300). `TxOverlay` (`packages/core/overlay/src/overlay.service.ts`), which `tx-popover`, menus, selects and tooltips use, does not set `usePopover`, so the CDK puts those overlays into the browser top layer (popover API). The top layer is painted above any `z-index`, so every open popover, menu or tooltip ends up above a modal backdrop, whatever the layer tokens say (`popover` 1100 < `modal` 1300).
- `tx-table-actions` (`packages/ui/table/src/table-actions.component.ts`) does not close its overflow popover when one of the actions inside it is clicked.

**Fix:**

- put both on the same stacking model: either `usePopover: false` in `TxOverlay` (the layer tokens then work as designed), or open dialogs in the top layer too, so later-opened layers stack in order;
- close transient overlays (popovers, menus) when a modal dialog opens;
- in `tx-table-actions`, hide the overflow popover after an action inside it is activated.

**Check:** a row action in the `…` popover that opens `TxConfirmService.dialog()`; a `tx-select` open when a dialog opens from a keyboard shortcut; a tooltip shown when a dialog opens.

---

## 14. `tx-pinned-tabs` has no default pins and no way to pin from code

**Where:** `/contacts` — the saved views row. On a first visit it shows only the "Customize" button, no tabs at all; a view the user just saved does not appear as a tab until they open "Customize" and pin it by hand.

**Cause:** `packages/blocks/pinned-tabs/src/pinned-tabs.component.ts` keeps `pinned` in a `linkedSignal` read from `localStorage[stateKey]`, defaulting to `[]`; it is written only from the settings dialog. There is no input for the initial pins and no public way to pin or unpin from the host.

**Fix:**

- a `defaultPinned` input used while the storage has no entry for `stateKey`;
- make `pinned` a `model()` (or add `pin(value)` / `unpin(value)` methods that also write the storage), so a host can pin what it just created;
- read the storage in an SSR-safe way (it reads `document.defaultView.localStorage` during render, so a server render always shows no tabs and the client then differs).

**Moss:** tried for saved contact views and dropped from the page; nothing to remove after the release.

---

## 15. Selected `tx-table` rows colour all their text with the accent

**Where:** `/contacts` — select rows: every cell's text turns primary green on a light green background, so dates and names lose contrast and look like links.

**Cause:** `packages/themes/src/components/table.tokens.ts` sets `row.selectedColor` to `highlight-color` (the primary soft text). Marking a selected row with a background and the checkbox is enough; recolouring all text lowers contrast and mixes with real links in cells.

**Fix:** default `row.selectedColor` to `text-primary` and keep `selectedBackground` for the state; or apply the highlight colour only in styles that ask for it.

**Moss today:** the Moss preset sets `table.row.selectedColor` to `var(--tx-text-primary)`. **Moss drops after the release:** that override.

---

## 16. `tx-multiselect` chips wrap into a tall stack

**Where:** `/contacts`, the Status filter with `display="chip"` — pick three statuses: the chips wrap one under another and the field grows to three lines, pushing the filters row around.

**Cause:** `packages/ui/select/src/_select-field.scss` (`@mixin chips`) gives `.tx-select__chips` `flex-wrap: wrap` with no height limit, and the summary ("3 selected") only replaces the chips above `maxSelectedLabels` (default `3`). In a filter-width field (about 13rem) even two chips wrap. In the `soft` style the chip background is close to the filled field background, so the stacked chips read as plain lines of text.

**Fix:**

- keep chips on one line (`flex-wrap: nowrap; overflow: hidden`) and show a `+N` chip for the ones that do not fit, measured from the field width;
- or document `display="comma"` / a lower `maxSelectedLabels` for narrow fields and use it in the filters-panel examples;
- give the chip a background with contrast against the filled field in the `soft` style.

**Moss today:** the Status filter uses `display="comma"` with `maxSelectedLabels` 2 and its own `selectedItemsLabel`. **Moss drops after the release:** nothing has to go; chips can come back once they stay on one line.

---

## 17. `tx-message` drops its projected actions when `text` is set

**Where:** `/contacts` with a failing request — the "Try again" button inside the error message was never shown; the same on the contact detail page and on reset password ("Send a new link" after an expired link).

**Cause:** `packages/ui/message/src/message.component.html` renders `@if (text()) { {{ text() }} } @else { <ng-content /> }`, so `[text]` and projected content exclude each other, and there is no separate slot for actions. The natural markup `<tx-message [text]="…"><button …>Retry</button></tx-message>` silently loses the button.

**Fix:** render the text and the projected content together, or add an actions slot (`[txMessageActions]`) placed at the end of the message; warn in dev mode when both are given and the content is dropped.

**Moss today:** the three messages put the text and the button inside the content (`<span>` + action in a BEM wrapper). **Moss drops after the release:** nothing has to go; `[text]` + actions slot reads better once it exists.

---

## 18. `txDate` does not follow the active locale

**Where:** dates in Moss lists and cards — `txDate` printed `12.11.2026` in both English and Ukrainian, while `tx-amount` and `txRelativeTime` switch with the language.

**Cause:** `packages/utils/date` (`TxDatePipe`) takes `locale` and the default `format` from the static `TX_DATE_FORMAT_CONFIG` (default `en-US`) instead of `TxLocaleService.locale()`, and Angular's `formatDate` also needs locale data registered for each language.

**Fix:** let `txDate` read the active locale (impure, like `txRelativeTime`) and format with `Intl.DateTimeFormat` styles (`date`, `dateTime`, `time`) when no explicit pattern is given; offer a matching number pipe so templates do not need their own.

**Moss today:** `mossDate` and `mossNumber` pipes in `@moss-pages/shared/i18n` format with `Intl` on `TxLocaleService.locale().intl`. **Moss drops after the release:** both pipes, replaced by the kit ones.

---

## 19. The previous active link flashes on fast clicks in `tx-panel-menu` and `tx-paginator`

**Where:** the sidebar menu and the table paginator on `/contacts` — clicking several links quickly keeps the old item green for a moment or shows two highlighted items at once, so the previous active link seems to blink.

**Cause:** two things add up.

- `packages/ui/panel-menu`: the active item comes from `url = toSignal(router.events.pipe(filter(NavigationEnd), …))`, so the old item stays active until the next navigation ends. That covers the lazy chunk, guards and resolvers. A fast second click cancels the first navigation with `NavigationCancel`, and the old item stays green until the last one finishes; then the highlight jumps.
- Both components fade the background both ways: `.tx-panel-menu__item` has `transition: background-color var(--_duration)` and `.tx-paginator__nav` has `transition: background var(--tx-paginator-transition-duration)`. When the active or selected class leaves an item, its fill fades out over 150 ms while the new item is already filled. Frames recorded in Moss show page 1 half filled next to a fully filled page 2, and the same in the menu. Clicking several items in a row leaves a trail of fading items.

**Fix:**

- Panel menu: mark the clicked router item active optimistically. Keep a `pendingKey` set in `onItemClick`, used by `activeKeys` until `NavigationEnd`, and cleared on `NavigationCancel` / `NavigationError` so the real url wins. Or read the target from `router.currentNavigation()` on `NavigationStart`.
- Both components: let only the newly active item fade in. Drop `background` from the transition list of the non-active state (`.tx-panel-menu__item:not(.tx-panel-menu__item--active)`, `.tx-paginator__page:not(.tx-paginator__page--selected)`), or give the active and selected state a zero-duration exit, so an item that loses the state clears at once.

**Moss today:** nothing. The menu state comes from the router inside the kit, and overriding the transition lists from outside would mean repeating the kit's durations (the menu's list also carries the 0.3 s `padding-inline-start` of the collapse animation). **Moss drops after the release:** nothing.

---

## 20. `tx-table-actions` reads an action's required input before it is set

**Where:** `/contacts` row actions wrapped in a condition (`@if (canEdit()) { <a *txTableAction="…"> }`, or any structural directive or `ngTemplateOutlet` around them) — the console fills with `NG0950: Input "txTableAction" is required but no value is available yet`, one per row and wrapped action.

**Cause:** `packages/ui/table` `TxTableActions` reads `action.id()` / `action.label()` of `contentChildren(TxTableAction, { descendants: true })` in its `present` computed, and the registering `effect` in its constructor reads `present`. That effect belongs to the view that declares `<tx-table-actions>` (the `txTableActions` template), and Angular runs a view's effects before it refreshes the embedded views nested in it (`refreshView` → `runEffectsInView`, then `detectChangesInEmbeddedViews`). A wrapped action's view already exists, so the query returns its `TxTableAction`, but its bindings have not run yet, and the required `txTableAction` input throws. Unwrapped actions are fine because their bindings belong to the declaring view itself.

**Fix:** make the config input optional (`input<TxTableActionConfig>()`) and skip actions without a config in `present`, or register the actions in `afterRenderEffect` instead of `effect`. Showing a row action only for some users or some rows is a normal case and should work without errors.

**Moss today:** row actions are not conditional. **Moss drops after the release:** nothing.

---

## 21. Sidebar menu badges blink every time the rail expands or collapses

**Where:** the Moss sidebar with the menu unpinned (rail). Hovering the rail and clicking a page, then moving away, makes the "3" badge on Tasks fade out and pop in again on every navigation. The rail expands on hover and collapses after the pick, so it looks like the badge restarts on every page change.

**Cause:** `packages/ui/panel-menu` gives the sidebar badge a mount animation, `animation: tx-panel-menu-settle …` (`0% { opacity: 0; scale: .6 }`). The collapsed state switches it with `animation-name: tx-panel-menu-settle-collapsed`. Changing `animation-name` restarts the animation, so each `tx-panel-menu--collapsed` toggle (from `[collapsed]="!wide()"` in `tx-app-layout`) replays the entrance from zero opacity. The badge element is not re-created: recorded in Moss, every `collapsed=true/false` is followed within ~25 ms by an `animationstart` of the other keyframes.

**Fix:** play the entrance only when a badge appears or its value changes, not on a layout change. Use one keyframes name for both states and move the collapsed position into plain properties (they can transition), or start the animation from a class added when the badge mounts or changes and removed on `animationend`.

**Moss today:** nothing. The badge stays and blinks on the rail. **Moss drops after the release:** nothing.

---

## 22. `tx-timeline` gives half its width to an empty opposite column

**Where:** the notifications popover in the Moss top bar (bell). With only `txTimelineContent` and `txTimelineMarker` templates, the text of each event is squeezed into the right half of the panel and the left half stays empty.

**Cause:** `packages/ui/timeline` always renders `.tx-timeline__opposite`, also when there is no `txTimelineOpposite` template, and gives it `flex: 1` and the vertical content padding, same as `.tx-timeline__content`. In the vertical layout the common case, events on one side with nothing opposite, loses half the width.

**Fix:** render the opposite cell only when `oppositeTemplate()` is set (or mark the event with a `data-opposite` state), and give `.tx-timeline__opposite` `flex: 0` and no padding when it is empty, so the content takes the whole row. The `alternate` align keeps both cells.

**Moss today:** `NOTIFICATIONS_TIMELINE_PT` in `src/app/pages/auth/shell/data/notifications.data.ts` sets `eventOpposite: { style: { flex: '0', padding: '0' } }`. **Moss drops after the release:** that `pt` constant and the `[pt]` binding.

---

## 23. `tx-timeline` templates give an untyped `let-event`

**Where:** the notifications popover. `<ng-template txTimelineMarker let-item>` gives `item` the type `any`, so `[name]="icons[item.kind]"` fails the strict template check with `TS7053`, and typos in `item.…` are not caught.

**Cause:** `TxTimelineContent`, `TxTimelineOpposite`, `TxTimelineMarker` and `TxTimelineConnector` have no `static ngTemplateContextGuard`, and the context type `TxTimelineEventContext<T>` is not linked to the `value` input of `tx-timeline`. Other kit templates (`TxCarouselIndicatorTemplate`, `TxPanelMenuItemTemplate`, `TxCountdownValue`) already have guards.

**Fix:** add `static ngTemplateContextGuard<T>(dir: TxTimelineContent<T>, ctx: unknown): ctx is TxTimelineEventContext<T>` to the four directives, and an optional typing input such as `txTimelineContentOf` (`[txTimelineContentOf]="items"`) so `T` is inferred, the way `ngFor` / `cdkVirtualFor` do it.

**Moss today:** the marker icon goes through the `mossNotificationIcon` pipe and the event content through the typed `moss-auth-notification-item` component, so the `any` stops at an input. **Moss drops after the release:** the pipe can go, the item component stays.

---

## 24. Vertical `tx-radio-group` tiles have different widths

**Where:** the style switch in the Moss top bar (palette button): four `tx-radio-button tile` options in `tx-radio-group orientation="vertical"` — each tile is as wide as its own text, so the right edges are ragged.

**Cause:** the `tx-radio-group` host is `display: flex; flex-direction: column; align-items: flex-start`, so in a column every tile shrinks to its content.

**Fix:** stretch tiles in a vertical group: `align-items: stretch` on the host when it holds tiles (for example `:host:has(.tx-radio-button--tile)` or a `data-tiles` state), keeping `flex-start` for plain radios.

**Moss today:** `STYLE_SWITCH_GROUP_PT` in `src/app/pages/auth/shell/data/style-switch.data.ts` sets `root: { style: { alignItems: 'stretch' } }`. **Moss drops after the release:** that constant and the `[pt]` binding.

---

## 25. No kit theme configurator: style, primary and surface at run time

**Where:** the Moss top bar (palette button). `tx-topbar-preferences` holds the language and the theme mode, but switching the style (`tectra`, `soft`, `edge`, `paper`), the primary colour and the surface palette has to be built by each template, the same way the docs site builds its own configurator.

**Cause:** `TxThemeService` has `applyPreset(preset)` and `preset()`, but no notion of the current style, primary or surface: a template must rebuild the preset with `createTectraPreset({ style, primary, surface })`, re-apply its own `definePreset` overrides, remember the choice in storage and restore it before the first paint. There is also no colour-swatch control, so a swatch row is either native buttons or radio buttons recoloured through `dt`.

**Fix:** a `tx-theme-configurator` block (primary swatches, surface swatches, style segments, ripple switch) on top of `TxThemeService.updateTheme({ style, primary, surface })`, which rebuilds the current preset with the app's own overrides (a `presetOverrides` option in `provideTectra`) and an optional `storageKey` to remember the choice; plus a `tx-color-swatches` control (a radiogroup of colour dots) that the block and colour fields can share.

**Moss today:** `MossThemeService.updateTheme()` / `setRipple()` / `restoreTheme()` with `createMossPreset(choice)`, the `moss-auth-theme-palette` module, and `swatchRadioDt()` that paints `tx-radio-button` as a swatch. **Moss drops after the release:** the palette module, `swatchRadioDt()`, `readMossPalette()` and the palette part of `MossThemeService`.

---

## 26. A `tx-radio-button` without a label keeps the label gap

**Where:** the colour swatches in the Moss theme palette — `tx-radio-button` with only `ariaLabel`. Each 22px swatch takes 30px, the circle sits at the left of its box, and a row of swatches cannot be aligned to the right edge of the panel.

**Cause:** `packages/ui/radio-button` always renders `.tx-radio-button__text` with the empty label and description, and the host keeps `gap: var(--tx-radio-button-gap)` between the box and that empty text. `tx-checkbox` and `tx-toggle-switch` have the same pattern.

**Fix:** render `.tx-radio-button__text` only when there is a label, a description or projected content (or drop the gap with `:host(:not([data-has-text]))`).

**Moss today:** `THEME_SWATCH_PT` in `src/app/pages/auth/shell/data/theme-palette.data.ts` sets `root: { style: { gap: '0' } }`. **Moss drops after the release:** that constant and the `[pt]` binding on the swatches.

---

## 27. `txPopoverHeader` content goes inside the popover title

**Where:** the notifications popover in the Moss top bar. A "Mark all as read" button put in `<div txPopoverHeader>` next to `[header]="…"` wraps under the title instead of sitting at the end of the header row, and screen readers announce the dialog as "Notifications Mark all as read".

**Cause:** `packages/ui/popover` projects `<ng-content select="[txPopoverHeader]" />` inside `.tx-popover__title`, the element whose `id` is the dialog's `aria-labelledby`. The title is a plain block with `flex: 1`, so the projected actions flow under the text, and their text becomes part of the accessible name. The slot's own doc says "header content after the `header` text", which reads as a sibling of the title.

**Fix:** move the slot out of `.tx-popover__title`, between the title and the close button (`.tx-popover__header` is already `display: flex; align-items: center` with a gap), so actions sit at the end of the row and `aria-labelledby` covers the title text only.

**Moss today:** "Mark all as read" lives in the `txPopoverFooter` slot next to "Notification settings". **Moss drops after the release:** nothing required; the button may move back to the header.

---

## 28. A `tx-breadcrumb` item without a link looks like a link

**Where:** found while trying breadcrumbs in the Moss shell (`Reports › Pipeline`, `Settings › Workspace`). "Reports" and "Settings" are groups with no page of their own, so their items have no `routerLink` or `url`. They render in the same muted colour and size as a linked item such as "Contacts", so people cannot tell which steps lead somewhere until they hover.

**Cause:** `packages/ui/breadcrumb` renders a text item (`kind: 'text'`) as `<span class="tx-breadcrumb__link">`, and every colour token applies to `.tx-breadcrumb__link` as a whole. Only the hover colour and `cursor: pointer` are limited to `a` / `button`, and the theme has no token for a plain text step.

**Fix:** give text items their own class (`tx-breadcrumb__text`) and tokens (`item.textColor`, default a step lighter than the link colour, or the link colour with links drawn `item.color` + underline on hover), so a step that only names a group reads as text, not as a link.

**Moss today:** Moss does not use breadcrumbs. **Moss drops after the release:** nothing.

---

## 29. The offline pill covers the cookie notice on a phone

**Where:** any Moss guest page at phone width (390px) with the cookie notice still open, when the connection drops. The `tx-network-status` pill ("No internet connection") is drawn on top of the `tx-cookie-notice` card, over its text and next to its "Got it" button. On a wide screen they do not meet: the notice sits bottom-left and the pill bottom-centre.

**Cause:** both blocks are `position: fixed` at the bottom of the window and know nothing about each other. Below its wide breakpoint the cookie notice stretches between `left` and `right` insets (`inset: 14px`, card about 123px high), while the network pill sits about 20px above the bottom edge in the middle, so it lands inside the card. `tx-network-status` already puts `tx-offline` on `<body>` while it is shown, but nothing uses it.

**Fix:** let bottom overlays share one offset: the network status writes its height to a `--tx-bottom-overlay-offset` variable on `<body>` (or the cookie notice lifts itself under `body.tx-offline`), and the cookie notice adds it to its `bottom`; or put the pill above the notice with a higher z-index and a top placement on narrow screens.

**Moss today:** nothing. On a phone the pill covers part of the cookie notice while offline. **Moss drops after the release:** nothing.

---

## 30. `tx-table`, `tx-data-view` and `tx-virtual-scroller` templates give an untyped row

**Where:** the deals tab of a Moss contact (`/contacts/:id`). In `<ng-template txTableCell="stage" let-deal>` the row is `any`, so `[tone]="stageTones[deal.stage]"` fails the strict template check with `TS7053`, and typos in `deal.…` are not caught. Same class of problem as item 23, in the table.

**Cause:** `packages/ui/table` `TxTableCell`, `TxTableEditor` and `TxTableHeaderCell` have no `static ngTemplateContextGuard`, and `TxTableCellContext<T>` is not linked to the `value` input of `tx-table`.

**Fix:** add context guards to the table template directives (`ctx is TxTableCellContext<T>`) and let `T` be inferred, either from a typing input on the directive (`[txTableCellOf]="deals"`) or by making `tx-table` generic over `value` and reading `T` from it the way `ngFor` does.

The same holds for `packages/ui/data-view` (`TxDataViewGrid`, `TxDataViewList`: `let-items` is `any`) and `packages/ui/virtual-scroller` (`TxVirtualScrollerItem`: `let-item` is `any`), found while trying card and virtual-list views of the Moss contacts.

**Moss today:** the stage tone goes through the `mossContactDealTone` pipe (`src/app/pages/contacts/features/detail/pipes/contact-deal-tone.pipe.ts`). **Moss drops after the release:** that pipe.

---

## 31. Uploaded files stay in the `tx-file-upload` list with no way to clear them

**Where:** the files tab of a Moss contact. With `auto` + `customUpload`, files that the app saved (`event.complete()`) stay in the upload list as "Uploaded" under the drop zone, while the same files already appear in the contact's own file grid, so every upload shows twice until the page is left.

**Cause:** `packages/ui/file-upload` moves completed entries into `uploadedEntries` and always renders them. `clear()` only removes waiting files, there is no input to hide uploaded ones, and the `uploadedEntries` signal is only writable by reaching into the component.

**Fix:** an input such as `keepUploaded` (default `true`; `false` drops an entry once it is uploaded, after a short "Uploaded" flash), and a public `clearUploaded()` method next to `clear()`.

**Moss today:** nothing. Uploaded files show both in the upload list and in the file grid. **Moss drops after the release:** nothing; Moss sets the new input.

---

## 32. Two file size formats in the kit, and `txFileSize` ignores the language

**Where:** the files tab of a Moss contact. The `tx-file-upload` list under the drop zone says "15 byte" and "1.1 kB", while the file grid next to it, built with the `txFileSize` pipe, says "15 B" and "1.1 KB" for the same files. In Ukrainian the pipe still prints `B` / `KB`.

**Cause:** `packages/ui/file-upload` formats sizes with its own `fileSizeParts()` and `Intl.NumberFormat` `style: 'unit'` (`byte`, `kilobyte`, … translated by the browser), while `packages/utils/file` `formatFileSize()` appends hard-coded English `UNITS = ['B', 'KB', 'MB', …]` and only localises the number.

**Fix:** one formatter for both: `formatFileSize()` uses `Intl.NumberFormat` with `style: 'unit'` and `unitDisplay: 'short'` on the active locale (the units come translated), and `tx-file-upload` calls it instead of its own `fileSizeParts()`.

**Moss today:** nothing; the two formats sit next to each other on the files tab. **Moss drops after the release:** nothing.

---

## 33. `tx-cookie-notice` cannot start closed or be previewed

**Where:** the Moss "System notices" page (`/system-notices`), which shows the cookie notice on demand. The notice opens on its own whenever its cookie is not set, so a page that wants to open it only from a button has to wrap it in `@if` and pass `[maxAgeDays]="0"` with a separate `cookieName`, so the choice is never kept and it opens as soon as it renders.

**Cause:** `packages/blocks/cookie-notice` sets `visible` from the cookie in the constructor; `show()` exists, but there is no input to keep it closed until `show()` (for a "Cookie settings" link or a preview), and no way to show it without writing the cookie on dismiss.

**Fix:** an `autoShow` input (default `true`; `false` keeps it closed until `show()`), and a `preview` input that shows it and skips writing the cookie on dismiss.

**Moss today:** `system-notices-page` renders the notice under `@if (isCookieNoticeShown())` with `cookieName="moss.cookies-preview"` and `[maxAgeDays]="0"`. **Moss drops after the release:** the `@if`, the preview cookie name and `maxAgeDays`.

---

## 34. `tx-network-status` can only be driven through the component instance

**Where:** the Moss "System notices" page, whose "Go offline" / "Reconnect" buttons drive the one network pill in the app root. The page cannot reach it: `onOffline()`, `onOnline()` and `status` live on the `TxNetworkStatus` component only.

**Cause:** `packages/blocks/network-status` keeps the state inside the component and listens to the window itself; there is no injectable service with the state, so anything outside the root template (a page, a guard, an HTTP interceptor that knows the API is unreachable) cannot read or set it.

**Fix:** a root `TxNetworkService` with `status` (signal), `markOffline()` and `markOnline()`, fed by the browser events; `tx-network-status` reads it and only draws the pill.

**Moss today:** `@moss-pages/shared/network` (`MossNetworkService`), fed by a `viewChild(TxNetworkStatus)` in `AppComponent`. **Moss drops after the release:** that library and the `viewChild` in `AppComponent`.

---

## 35. `tx-tabs` clips the last tabs on a narrow screen unless `scrollable` is set

**Where:** the tabs of a Moss contact (Activity, Notes, Deals, Files) at phone width: without `scrollable`, "Files" is cut off at the card edge and cannot be reached by touch or by looking; nothing shows that more tabs exist.

**Cause:** `packages/ui/tabs` keeps the tab list on one line with overflow hidden by default; scrolling and the previous / next buttons only come with the `scrollable` input.

**Fix:** turn scrolling on by itself when the list overflows (measure in `afterRenderEffect`), or make `scrollable` the default for the `line` and `pills` variants.

**Moss today:** the contact tabs set `scrollable`. **Moss drops after the release:** the input.

---

## 36. `tx-data-view` and `tx-wizard-stage` log `NG0956` on every change

**Where:** found while trying a card view of the Moss contacts list. Each press of the grid / list switch (`tx-data-view-layout`) prints in the console: "NG0956: The configured tracking expression (track by identity) caused re-creation of the entire collection of size 1".

**Cause:** `packages/ui/data-view` remounts its content on a layout change with `@for (mode of layoutKey(); track mode)` over a one-item array. When the key changes, Angular re-creates the whole collection and warns about it in development; the trick works, but every app that uses the switch gets a console warning.

`packages/blocks/wizard` does the same for the stage caption: `@for (current of [text]; track current)` re-creates the caption so it rises in again. On the Moss contacts import (`/contacts/import`) every step change prints the same `NG0956` warning.

**Fix:** remount with control flow instead of a one-item loop: `@switch (layout()) { @case ('grid') { … } @case ('list') { … } }`, or `@if` per layout, each holding the content block; for the wizard caption, replay the rise with the Web Animations API (or a class toggled in `afterRenderEffect`) when `caption` changes instead of re-creating the element.

**Moss today:** the import wizard shows the warning in development on each step; Moss does not use `tx-data-view`. **Moss drops after the release:** nothing.

---

## 37. `tx-wizard-progress` sets its label in capitals, which breaks Ukrainian

**Where:** the Moss contacts import (`/contacts/import`) in Ukrainian. The label "Крок 4 з 4" is drawn as "КРОК 4 З 4", where the capital "З" looks like the digit 3, so it reads "step 4 3 4". Moss writes "із" to avoid it.

**Cause:** `packages/blocks/wizard` styles `.tx-wizard-progress__label` with `text-transform: uppercase` and letter spacing, so any text passed in `label` is capitalised by CSS, whatever the language.

**Fix:** drop the forced `text-transform` (keep the small size and the muted colour), or move it to a token (`progress.labelTransform`, default `none`) so a design that wants capitals can opt in.

**Moss today:** the Ukrainian label uses "із" instead of "з". **Moss drops after the release:** nothing; the text can go back to "з".

---

## 38. The `tx-wizard-layout` stage ends before a tall step does

**Where:** the Moss contacts import, wide layout. When a step is taller than the layout's `minHeight` (the column mapping, the preview table), the illustrated stage on the right stops at `minHeight` and an empty strip of the layout background shows under it.

**Cause:** `packages/blocks/wizard` `wizard-layout.component.scss` gives `.tx-wizard-layout__visual` `position: sticky` and a fixed `height: var(--tx-wizard-layout-min-height)` in the wide layout. That fits a full-screen wizard that scrolls the window; in a layout embedded in a page the panel can grow past it and the stage does not follow.

**Fix:** let the stage fill the row when the panel is taller: `align-self: stretch` with `min-height: var(--tx-wizard-layout-min-height)` instead of a fixed `height`, and keep the inner stage `sticky` so it still stays in view while a long step scrolls.

**Moss today:** `CONTACTS_IMPORT_WIZARD_DT` sets `minHeight: '46rem'`, tall enough for the tallest step. **Moss drops after the release:** the larger `minHeight`.

---

## 39. A soft `tx-message` nearly disappears on the page background

**Where:** the Moss Demo states page (`/system-notices`) had an info `tx-message` placed straight on the page, not inside a card. Its pale blue fill on the grey `surface-ground` of the `soft` style and `ink` surface is barely visible; only the left accent bar and the icon show where the message is.

**Cause:** `packages/ui/message` uses a light tint of the severity colour for the background, picked to read well on `surface-card`. On `surface-ground`, which is itself a light grey, the tint and the ground are close in lightness, and the message has no border or shadow to separate it.

**Fix:** give the soft message a hairline ring in the severity colour (`ringColor` token, a mix of the severity colour at about 25%), or mix the background against `surface-card` instead of using a fixed tint, so it reads on both surfaces.

**Moss today:** the Demo states page shows a `tx-pill` and a Reset button in the page header instead of a message. **Moss drops after the release:** nothing.

---

## Add new items below

<!-- new item: where, cause, fix, what Moss drops after the release -->
