# tectra fixes found in Moss

Kit issues found while building Moss, to be fixed in the tectra repository. Moss runs on `@tectra-ng/*` 0.4.2. Each item lists where it shows, the cause, the proposed fix and what Moss drops once the fix is released.

How to check: Moss in mock mode (`npx ng serve --port 4401`), the classic `tectra` style from the Moss preset, light and dark theme. Kit paths are relative to the tectra repository.

---

## 1. Pagination helpers pull the paginator and `tx-select` into the initial bundle

**Where:** any app that converts a table `lazyLoad` event into a page outside a lazy route. In Moss `toListQuery()` (`@moss-api/shared/http`, reached from `app.config.ts`) imported `firstToPage` from `@tectra-ng/ui/paginator`.

**Cause:** `firstToPage` / `pageToFirst` are pure functions, but they live in the `@tectra-ng/ui/paginator` entry next to the component. Importing them keeps the paginator and `tx-select` in the bundle: about 86 kB in the Moss initial bundle, which pushed it over the 1 MB budget.

**Fix:** move the pagination math to a light entry (for example `@tectra-ng/utils/pagination` or `@tectra-ng/utils/http`) and re-export it from the paginator for compatibility.

**Moss today:** `toListQuery()` computes `Math.floor(first / rows) + 1` itself. **Moss drops after the release:** that line, back to the kit helper.

---

## 2. The second chart series colour clashes with green primaries

**Where:** every chart with two or more series, Moss preset (emerald primary): Dashboard "Revenue" (revenue vs plan), "Deals by stage". The two series are hard to tell apart.

**Cause:** `packages/themes/src/components/chart.tokens.ts` sets `series.color1` to `primary-400` and `series.color2` to a fixed mint `#5ccfb6`. With an emerald, green or teal primary both are green. `rankLine.color2` is a fixed teal `#1f9d90` with the same problem.

**Fix:** pick the series palette so that colour 2 always contrasts with the primary (for example a hue rotated from the primary, or a fixed blue when the primary is green or teal); keep `rankLine` colours on the series palette.

**Moss today:** `MOSS_PRESET_OVERRIDES` sets `chart.series.color2` and `chart.rankLine.color2` to `var(--tx-blue-400)`. **Moss drops after the release:** those two overrides.

---

## 3. `tx-column-chart` stacks series by default

**Where:** Dashboard "Deals by stage" — two series (this quarter, last quarter) were drawn as one stacked column.

**Cause:** `packages/charts/column` declares `stacked = input(true)`. The README lists "stacked, 100% and grouped" as options, and a chart of two comparable series reads as grouped first.

**Fix:** default `stacked` to `false` (stacking is a choice), or document the default in the overview with the grouped example first.

**Moss today:** `[stacked]="false"` on the column charts. **Moss drops after the release:** nothing has to go.

---

## 4. Charts have no currency value format

**Where:** every money chart in Moss (dashboard, sales, finance, report builder).

**Cause:** `TxChartValueFormat` offers `number`, `integer`, `compact`, `percent` or a function. Money needs a function per chart that knows the locale and the currency and follows the language switch.

**Fix:** a `currency` format (with a `currency` input or `{ style: 'currency', currency }` options) formatted on the active tectra locale, compact on axes and full in tooltips.

**Moss today:** `chartMoneyFormat(intl, currency)` in `@moss-pages/shared/charts`, used in a `computed` on `TxLocaleService.locale()`. **Moss drops after the release:** that helper.

---

## 5. `tx-gauge` shrinks its arc for long labels and the value overlaps it

**Where:** Dashboard "Team quota" in Ukrainian: tick labels "200 тис. USD" made the arc about half its size and the centre value "586,2 тис. USD" was drawn over the arc.

**Cause:** the gauge reserves room for the widest tick label on both sides and scales the arc down; the centre value is not fitted to the inner radius.

**Fix:** keep a minimum arc size (move or drop ticks that do not fit), and scale the centre value down to the inner radius.

**Moss today:** `[showTicks]="false"` and money with `currencyDisplay: 'narrowSymbol'`. **Moss drops after the release:** `showTicks` can come back.

---

## 6. The `soft` style rounds cards but not stat tiles

**Where:** Dashboard, Projects, Org chart, Report builder — `tx-stat-tiles` above `tx-card`s. The tiles have smaller corners and no shadow, so they read as a different surface.

**Cause:** `packages/themes/src/styles/soft` overrides `card.root.borderRadius` (22px) and `card.root.shadow`, but not `statTile`. `statTile` has no shadow token at all.

**Fix:** give `statTile` a `shadow` token and let the `soft` style set the tile radius and shadow like the card (or default the tile to the card tokens).

**Moss today:** `MOSS_PRESET_OVERRIDES` sets `statTile.root.borderRadius` to `var(--tx-radius-lg)`, the same as the card (item 37); the shadow cannot be set. **Moss drops after the release:** that override.

---

## 7. A long stat tile label wraps next to the aside pill

**Where:** Dashboard key numbers at about 1300px: "New contacts" wraps to two lines because of the change pill, so its value sits lower than the other tiles; the meta line is cut to "vs last mo…".

**Cause:** the tile head puts the label and `txStatTileAside` in one row with the label allowed to wrap.

**Fix:** truncate the label to one line with a tooltip, or move the aside under the label when the row is narrow; keep values on one baseline across tiles.

**Moss today:** nothing. **Moss drops after the release:** nothing.

---

## 8. `tx-rank-chart` shows a single rank label at the wrong place

**Where:** Team report "Leaderboard" (4 reps): the y axis shows only "1", drawn above the real rank-1 line.

**Cause:** `rankTickStep()` in `packages/charts/rank-line/src/rank-line-layout.ts` returns 5 for any `maxRank` up to 20, so `tickCount = ceil(4 / 5) = 1`, and the label format turns position 0 into "1".

**Fix:** step 1 for small `maxRank`, ticks only from 1 to `maxRank`.

**Moss today:** nothing. **Moss drops after the release:** nothing.

---

## 9. `tx-rank-chart` tooltip always shows a time of day

**Where:** Team report "Leaderboard": monthly points read "Jan 1, 2026, 1:00 AM".

**Cause:** the tooltip formats dates with date and time; there is no input for the date format.

**Fix:** a `dateFormat` input (or pick the format from the time step of the data, like the line chart axis).

**Moss today:** nothing. **Moss drops after the release:** nothing.

---

## 10. `tx-candlestick-chart` repeats month labels on weekly candles

**Where:** Finance "Weekly pipeline value" with Date categories: "May, May, Jun, Jun…".

**Cause:** `candleLabels()` in `packages/charts/candlestick/src/candlestick-layout.ts` picks a monthly tick format for the range and then applies it to every candle.

**Fix:** format each candle by day for weekly data, or blank out repeated labels.

**Moss today:** passes week labels as text categories ("Aug 17"). **Moss drops after the release:** the text labels, back to dates.

---

## 11. `tx-waterfall-chart` has no start value and labels collide

**Where:** Sales "Revenue bridge" and Finance "Cash flow".

**Cause:**

- There is no "start" bar kind: `total: true` ignores its value, so the opening value has to be an increase and its label reads "+$36.4K" (`packages/charts/waterfall/src/waterfall-chart.component.ts`, the sign of every non-total bar).
- `waterfall.totalColor` defaults to `primary-base`, which is nearly the same green as `upColor` with an emerald primary.
- Data labels collide at phone width; nothing skips them.

**Fix:** a `start` kind (or let a total take a value), a neutral or info default for `totalColor`, and collision handling for data labels.

**Moss today:** the opening bar gets the total colour through its `color`; `MOSS_PRESET_OVERRIDES` sets `chart.waterfall.totalColor` to `var(--tx-chart-series-color6)`; Sales turns `dataLabels` off on phones. **Moss drops after the release:** the colour override and the phone switch.

---

## 12. `tx-sankey-chart` labels overlap on narrow screens

**Where:** Pipeline "From lead source to outcome" at 390px: "Discovery 148" is drawn over "Lost 160".

**Cause:** the middle column's labels sit on the right of their nodes with no check against the next column.

**Fix:** flip labels to the side with room, or hide them when the gap between columns is too small.

**Moss today:** the chart sits in a scrolling canvas with `min-width: 36rem`. **Moss drops after the release:** the canvas wrapper.

---

## 13. `tx-sunburst-chart` labels spill out of their arcs

**Where:** Pipeline "Open pipeline by region" at about 370px: "North America" runs into the centre total.

**Cause:** labels are drawn without checking that they fit their arc.

**Fix:** draw a label only when it fits the arc length and ring width.

**Moss today:** `[showLabels]="false"`; names show in tooltips only. **Moss drops after the release:** the input.

---

## 14. `tx-pie-chart` is 200px wide by default and its legend cuts labels

**Where:** Pipeline "Won revenue by source", Report builder pie.

**Cause:** `chartWidth` defaults to a fixed 200px, so the donut does not fill its card and the toolbar sits off centre; the pie also uses `chartWidth` / `chartHeight` where the other charts use `height`. With `legendValues` and the legend at the bottom, labels are cut ("Рек…") while space is left.

**Fix:** default `chartWidth` to `100%` (the size is measured anyway), align the size inputs with the other charts, and let legend labels use the free width.

**Moss today:** `chartWidth="100%"`, `legendValues` off on Pipeline. **Moss drops after the release:** `chartWidth`.

---

## 15. Whole-number axes repeat tick labels for small values

**Where:** Sales combo second axis (`y2ValueFormat="integer"`: 0, 3, 5, 8, 10, 13, 15) and the Report builder column chart for one country and one week (0, 1, 1, 2, 2, 3, 3).

**Cause:** automatic ticks pick fractional steps and the integer format then rounds them.

**Fix:** with `integer` format never step below 1 and use whole-number steps.

**Moss today:** Sales sets `y2Max` to a multiple of 5. **Moss drops after the release:** `y2Max`.

---

## 16. `tx-funnel-chart` label column cuts Ukrainian labels

**Where:** Pipeline "Stage conversion" at one third of the page: "Кваліфіковано" is cut.

**Cause:** the label column is fixed at 30% of the width.

**Fix:** size the label column to the longest label within limits, or wrap labels.

**Moss today:** `[dt]` with `funnel.labelWidth: '0.4'`. **Moss drops after the release:** the `dt`.

---

## 17. Smaller chart gaps

- `tx-range-area-chart` has no `annotations` input (the combo and line charts have one), so a forecast cannot mark "today". Sales: no today marker on the forecast.
- `tx-segmented-bar` has no `loading` input, unlike the other charts.
- There is no `tx-select-button` (segmented single choice); the Report builder chart type uses `tx-tabs` in its segmented style.

**Moss drops after the release:** nothing.

---

## 18. `tx-gantt-chart` layout gaps

**Where:** Projects "Onboarding plan".

- A short range does not fill the card: the chart ends before the card edge and the last month and year labels are cut ("2027" → "2"). Cause: `width` in `packages/charts/gantt/src/gantt-chart.component.ts` is the range times the day width; ticks past the range end are clipped.
- After the scroll to today, the top tick label and bar labels at the left edge are cut ("зтень 2026 р.", "ata migration"). Fix: sticky labels at the left edge.
- In the one-row-per-group layout, overlapping tasks are drawn over each other (`ganttRows` in `gantt-layout.ts` puts a group on one lane without packing). Fix: pack overlapping tasks into sub-rows.
- No task dependencies.

**Moss today:** the customer layout shows one bar per project. **Moss drops after the release:** that mapping can go back to tasks.

---

## 19. `tx-org-chart` cards and phone fit

**Where:** Org chart.

- The default card (196px) cuts the second pill ("North Ame…") and long Ukrainian roles.
- On a phone, fit to screen shrinks the tree to about 25%, so no card can be read.

**Fix:** let card pills wrap or widen the default card; a minimum zoom when fitting, or start on the root when the canvas is narrow.

**Moss today:** `[dt]` with `orgChart.cardWidth: '232px'`. **Moss drops after the release:** the `dt`.

---

## 20. Table and tree-table gaps

**Where:** Finance "Revenue by region" (`tx-tree-table`), Report builder (`tx-tree-select`).

- Headers of columns with `align: 'end'` or `'center'` stay on the left: `.tx-table__header-content` is a flex box with no rule for `data-align` (`packages/ui/table/src/table.component.scss`). Fix: `justify-content: flex-end` / `center` by `data-align`.
- `txTableCellOf` in a tree table types the row as the tree node, but the cell gets the node's `data`, so the row stays untyped.
- `tx-tree-select` ignores `expanded: true` on a node; only `expandedKeys` opens rows (`packages/ui/tree-select/src/tree-select.component.ts`).

**Moss today:** untyped tree-table rows; `[expandedKeys]` on the tree select. **Moss drops after the release:** `expandedKeys`.

---

## 21. `tx-stepper` throws when its steps come from `@for` or `@if`

**Where:** Getting started — five `tx-step-item`s rendered in `@for` throw `NG0950: Input is required` and the stepper does not render.

**Cause:** `packages/ui/stepper/src`: `TxStepper.values` reads every step's value, and `TxStep.resolvedValue` falls back to `TxStepItem.value`, a required input. The first item's host bindings run before the second item's embedded view has set its inputs.

**Fix:** make `TxStepItem.value` optional and skip steps without a value, or read the values in `afterRenderEffect`.

**Moss today:** the five step items are written out by hand. **Moss drops after the release:** back to `@for`.

---

## 22. `tx-stepper` has no completed state of its own

**Where:** Getting started — a checklist finished out of order cannot show which steps are done; "completed" only means "before the active step".

**Fix:** a `completed` input on `tx-step` / `tx-step-item`.

**Moss today:** a "Done" tag on finished steps. **Moss drops after the release:** the tag.

---

## 23. `tx-truncate-text` does not clip to the available width

**Where:** Help center article previews: a long preview pushed the page wider than the phone screen.

**Cause:** it cuts by character count; the text has `white-space: nowrap` and nothing hides the overflow (`truncate-text.component.scss`).

**Fix:** `overflow: hidden; text-overflow: ellipsis` on the text, or a width-based mode.

**Moss today:** a smaller limit on phones and a clipping wrapper. **Moss drops after the release:** both.

---

## 24. `tx-speed-dial` ignores `routerLink` on its items

**Where:** Inbox speed dial (new task, new meeting).

**Cause:** `speed-dial.component.ts` (around line 193) only calls `command`.

**Fix:** navigate with the router when an item has `routerLink`, like `tx-menu`.

**Moss today:** handles `itemSelected` and navigates itself. **Moss drops after the release:** that handler.

---

## 25. `tx-confetti` pieces never fade out

**Where:** Getting started when every step is done — a few pieces stay over the page title.

**Fix:** fade the pieces out at the end of the keyframes and remove them.

**Moss today:** nothing. **Moss drops after the release:** nothing.

---

## 26. `tx-table` card view drops group headers

**Where:** Tasks list at phone width: Overdue / Due today / Later headers disappear although `groupRowsBy` and `txTableGroupHeader` work in the table view.

**Cause:** the card branch of `packages/ui/table/src/table.component.html` (around line 353) never renders group headers.

**Fix:** render the group header before the first card of each group.

**Moss today:** groups show on desktop only. **Moss drops after the release:** nothing.

---

## 27. Smaller component gaps found on the CRM pages

- `tx-analog-clock [time]` takes only a number or `Date`, while `tx-countdown` and `tx-month-calendar` take ISO strings. Moss parses the date in a `computed`.
- A disabled `tx-toggle-button` (busy calendar slot) is lighter than an unselected one in dark mode, so busy slots look more prominent than free ones.
- `tx-amount` with a currency drops the trailing zero: "$318.6". Moss passes `format="1.2-2"` on invoices.
- `tx-export` PDF title and subtitle are not wrapped and run off the page (`packages/ui/export/src/writers/pdf.ts`, around lines 171–175); table cells do wrap.
- `tx-app-layout` has no print styles, so printing a page prints the sidebar and top bar. The invoice page lays itself over the layout in `@media print`.
- `tx-country-select` inside a reactive form logs `NG01354`: its internal `tx-select [ngModel]` registers with the parent form (`country-select.component.html`, around lines 22 and 62). Fix: `[ngModelOptions]="{ standalone: true }"`. Moss binds the company facts controls with `[formControl]` outside a `<form>`.
- `tx-kanban` card and column templates are untyped (no `txKanbanCardOf`, like `txTableCellOf`). Moss passes the card straight into a typed input.
- `txFileSize` prints "124 byte" instead of "124 bytes" (`packages/core/i18n/src/format-bytes.ts`, the short unit display).
- `tx-stat-tiles` `minWidth` cannot go below the 210px `floorWidth` token unless `compact` is set (`stat-tiles.component.scss`). Moss uses `compact` on the company overview.
- `tx-data-view` content has no inner padding token; cards and the paginator touch the rounded edge. Moss pads its own grid.

**Moss drops after the release:** the `format`, the clock parsing, the print overlay and `compact` where noted.

---

## 28. `tx-table` card view has no row expansion

**Where:** Audit log at phone width: the change tree in `txTableExpansion` cannot be opened, there is no toggle on the cards.

**Cause:** the card markup in `packages/ui/table/src/table.component.html` (around lines 354–410) never renders the expansion template.

**Fix:** an expand toggle and the expansion content inside each card.

**Moss today:** cards show the "N fields" count only. **Moss drops after the release:** nothing.

---

## 29. `tx-input-otp` cannot clear a filled cell and repeats `completed`

**Where:** Profile → Two-step sign-in and the guest two-factor page.

**Cause:** `onInput` in `packages/ui/input-otp/src/input-otp.component.ts` writes the old character back when the typed value is empty, so Backspace only works on an empty cell; and `completed` fires on every edit once all cells are filled, so retyping sends several codes.

**Fix:** `setChars(index, [''])` for an empty value; emit `completed` only when the value turns complete.

**Moss today:** the security page cancels the previous confirmation when a new one starts. **Moss drops after the release:** that cancel.

---

## 30. The sidebar marks the next page active while a leave confirm is open

**Where:** Settings → Workspace with unsaved changes, click Appearance: while the "Leave without saving?" confirm is open, the sidebar already shows Appearance as active, and after Cancel the highlight may stay there.

**Cause:** the optimistic active item of `tx-panel-menu` (added in 0.4.2 against the flashing link) is set on click, before guards run.

**Fix:** clear the pending item on `NavigationCancel` (a `canDeactivate` that returns false cancels the navigation), or set it on `GuardsCheckEnd` with a positive result.

**Moss today:** nothing. **Moss drops after the release:** nothing.

---

## 31. Smaller gaps found on the account and admin pages

- `TxHttpStatusTone` includes `secondary`, which `TxPillTone` does not have (`neutral`), so `txHttpStatusTone` cannot drive a `tx-pill`. Moss uses `tx-tag rounded` in the request log.
- `tx-chips-input` has no public way to add a chip or clear the typed text; setting its `text` signal does not update the field. The invite dialog fixes typos only on chips already added.
- Table cell, actions and expansion templates are `any` unless the matching `…Of` input is set (`txTableCellOf`, `txTableActionsOf`, `txTableExpansionOf`); infer the row type from `value`, or show the `Of` inputs in the table docs first.

**Moss drops after the release:** nothing.

---

## 32. The paginator jump-to-page field hides the page number

**Where:** Components → Data → Paginator with a jump field.

**Cause:** `jumpToPageInput.maxWidth` is 31.5px in `packages/themes/src/components/paginator.tokens.ts` (lines 37–39), while the input keeps its 14px side padding.

**Fix:** about `4.5rem`, or padding plus a few characters.

**Moss today:** a `[dt]` override on that paginator. **Moss drops after the release:** the `dt`.

---

## 33. `tx-rank-chart` maps places to the wrong rows

Refines item 8: `rankY` in `packages/charts/rank-line/src/rank-line-layout.ts` maps 0…`maxRank` instead of 1…`maxRank`, so 1st place sits one row below the top; with `rankTickStep` returning 5 only "1" is labelled, at the empty top row. **Fix:** `(rank - 1) / (maxRank - 1)` and a tick step of 1 when `maxRank` is 10 or less.

Still open in 0.4.2 and reported again from the demo: the Team "Leaderboard" draws four lines with one "1" at the top and no other places, so the chart reads as broken. `rankTickStep` and `rankY` take no input, so Moss cannot work around it.

---

## 34. Smaller gaps found on the gallery pages

- `tx-field` `successText` shows only after the control is touched or dirty, even with `showImmediately` (`packages/ui/message/src/field-error.component.ts`, lines 99–108). Moss marks the demo control touched.
- A `tx-datepicker` in the error state outlines the input but not its calendar button.
- `tx-knob` value text does not scale with `size`: "128 GB" touches the ring at the default size. Moss uses `[size]="120"`.
- Solid buttons in `tx-button-group` have no divider and read as one pill; outlined groups are fine.
- Pie and radial-bar legends on the right cut labels to one letter at 390px; the kit could move the legend below on narrow widths. Moss moves it on phones.
- `tx-scroll-panel` stops scrolling when its host gets a display class; the kit's own `display: flex` is overridden.
- A contained `tx-network-status` preview still sets `--tx-bottom-overlay-offset` on `<body>` (`network-status.component.ts`, `afterRenderEffect`), so real toasts move up while the preview is offline.
- `@tectra-ng/utils/filter` imports `resolveField` from `@tectra-ng/ui/table` at run time, so the filter helpers pull table code into the chunk that uses them.

**Moss drops after the release:** the touched demo control, the knob size and the phone legend switch.

---

## 35. The `soft` style is not ready: take it out of the kit for now

**Where:** every Moss page while the preset used `soft` (Moss ran on it until this item; it is now on the classic `tectra` style and offers only `tectra`, `edge` and `paper` in the style switch).

**Cause:** `packages/themes/src/styles/soft` reshapes only part of the kit and leaves the rest on the base look, so a page mixes two styles. What showed in Moss:

- Light `surface.border` is `surface[100]` (`soft.semantic.ts`), almost the ground colour: card, table, tab and field outlines vanish on `tx-app-layout`, and the segmented tabs on the page lose their edge completely (item 36).
- Buttons, toggle buttons, tags and the paginator turn into pills, but `tx-tabs`, `tx-button-group`, `tx-pinned-tabs`, `tx-table` and `tx-stat-tile` keep the base radii (item 6), so pill buttons sit next to square segments.
- Radii are raw pixels (`22px`, `26px`, `18px`, `16px`, `6px`) instead of the radius scale, and the overlay and modal shadows are fixed `rgba(12, 16, 21, …)` that ignore the surface palette.
- Fields are filled with `surface-100` and their border is the same colour, so a field on a grey panel has no edge until hover.

**Fix:** remove `soft` from `TECTRA_STYLES` and the theme configurator until it covers every component and passes the light and dark gallery check; then bring it back on the radius scale and the surface tokens, with a border colour that stays visible on `surface-ground`.

**Moss today:** `MOSS_DEFAULT_THEME.style` is `TECTRA_STYLES.tectra`; `MOSS_STYLES` drops `soft`; a saved `soft` choice falls back to the default. **Moss drops after the release:** nothing; item 6 closes with this one.

---

## 36. Segmented and pill tabs disappear on the page ground

**Where:** tabs placed straight on the `tx-app-layout` content, not inside a card: the period and filter tabs in `tx-page-header` (Projects, Org chart, Sales, Team and Finance reports), the meeting types on Calendar, the saved filters (`tx-pinned-tabs`) and the view switch on Tasks.

**Cause:** `packages/themes/src/components/tabs.tokens.ts` fills the `segmented` and `pills` track with `surface-ground`, the same colour as the page, with a thin `surface-border` ring, so the group has no visible edge and the inactive tabs float as loose text. The `raised` input fixes it per instance, but `tx-pinned-tabs` (`packages/blocks/pinned-tabs`) renders its own `tx-tabs` without forwarding `raised`, so its tabs cannot be raised at all.

**Fix:** forward `raised` from `tx-pinned-tabs`, and either default the `segmented` and `pills` track to the `raised` look or give the track `surface-card` when the tabs are not inside a card.

**Moss today:** `MOSS_PRESET_OVERRIDES` points `tabs.segmented.background` / `borderColor` and `tabs.pills.background` / `ringColor` / `tab.active*` at the `tabs.raised.*` tokens, so every tab group is raised. **Moss drops after the release:** that `tabs` block of the overrides.

---

## 37. Cards, panels and stat tiles do not match the filters panel

**Where:** every list page: the filters panel sits above a `tx-card`, a `tx-stat-tiles` row or a table frame, and the two surfaces have different corners and depth. The filters panel is the same kind of surface as a card, so they should look the same.

**Cause:** `packages/themes/src/components/filters-panel.tokens.ts` uses `radius-lg` (10px), a 1px `surface-border` ring and no shadow, while `layout.tokens.ts` gives `card` and `panel` a raw `16px` radius and `card` a shadow; `statTile` follows neither (item 6).

**Fix:** one surface radius token (`radius-lg`) and one surface shadow for `card`, `panel`, `statTile`, `dataView` and `filtersPanel`, so a style changes them together.

Component tokens make this harder: `--tx-card-*` and `--tx-filters-panel-*` exist only on a page that renders that component, so an app cannot build a matching frame from them and a preset cannot point one component at another's token.

**Moss today:** `MOSS_PRESET_OVERRIDES` sets the `card`, `panel` and `statTile` radius to `var(--tx-radius-lg)` and `card.root.shadow` to `none`; the `card-frame` utility in `src/tailwind.css` draws table frames and own cards from `surface-card`, `surface-border` and `radius-lg`. **Moss drops after the release:** the `card`, `panel` and `statTile` overrides.

---

## 38. The hidden data table of a chart overflows its container

**Where:** Pipeline report, "From lead source to outcome": the sankey sits in a horizontally scrolling wrapper, and the wheel scrolls it 170px down to an empty area, cutting off the top nodes.

**Cause:** the charts render their screen-reader `<table class="cdk-visually-hidden">` inside the chart host. A `<table>` ignores `height: 1px`, so it keeps its full height (560px for the sankey) and adds scroll height to any `overflow: auto` ancestor.

**Fix:** put the `cdk-visually-hidden` class on a wrapping `div` instead of the `table`, or give the chart host `overflow: clip` for the hidden table.

**Moss today:** `.pipeline-flows__canvas` uses `overflow-x-auto overflow-y-hidden`. **Moss drops after the release:** `overflow-y-hidden`.

---

## 39. `tx-analog-clock` turns into an oval when its width is set

**Where:** Components → Media, "Analog clock": three clocks in a grid, each with a max width, were drawn as tall ovals.

**Cause:** the host takes both `width` and `height` from the `size` token (210px), so any width from the layout keeps the 210px height; the ticks are placed by `size` too.

**Fix:** size the face with `aspect-ratio: 1` and `width: 100%` up to `size`, and place the ticks and hands in percent of the face.

**Moss today:** the gallery sets `[dt]="{ root: { size: '8rem' } }"` and no width. **Moss drops after the release:** nothing.

---

## Add new items below

<!-- new item: where, cause, fix, what Moss drops after the release -->
