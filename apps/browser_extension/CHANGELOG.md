# @a11y-visualizer/browser-extension

## 7.3.0

### Minor Changes

- 6361e96: Complete the Korean (ko) translation and fix wording inconsistencies in the UI texts:

  - Korean: translate all remaining untranslated messages (state texts such as `Checked` / `Expanded` / `Pressed`, list structure errors, `Nested interactive element`, etc.), unify terms with the Korean User's Guide (e.g. 라벨, 폼 컨트롤), and fix a broken phrase (연결되지 없음 → 연결되지 않음)
  - Japanese: unify table size wording (表の大きさ / テーブルのサイズ → 表のサイズ), shorten the form controls label (フォームコントロール → 入力欄) to reduce UI footprint, remove polite endings left in two messages, and fix a typo (それらまとめる → それらをまとめる)
  - English: fix typos and inconsistencies (`Langage` → `Language`, `Settings has been` → `Settings have been`, stray apostrophes after `role`, capitalization of tip labels and `Speed`)

### Patch Changes

- 4c506e6: Tips are no longer shown for the elements that Accessibility Visualizer itself adds to the page to display live region announcements and keystrokes.
- 4fb39b9: Fix crashes and hangs when analyzing tables with unusual or invalid markup:

  - Tables with no rows, or whose rows contain no cells, no longer throw while being parsed.
  - Invalid `rowspan` / `colspan` / `aria-rowspan` / `aria-colspan` values (non-numeric or negative) now fall back to the default of 1, instead of producing `NaN` sizes that made header lookup throw.
  - Invalid `aria-rowindex` / `aria-colindex` values now fall back to the position implied by document order, instead of producing `NaN` coordinates.
  - `aria-rowspan` / `aria-colspan` are clamped to the same limits as their HTML counterparts, so an extreme value no longer blocks the page for several seconds during header lookup.
  - The reported row count now accounts for every row, so a trailing row without cells no longer reports the table as empty, and a `rowspan` reaching past the last row extends the row count as the HTML table model requires.

- f21ecac: Target size: a small control whose clickable area is expanded to at least 24×24px by a `::before` or `::after` pseudo-element is no longer reported as a small target. Pseudo-elements without content, or with `display: none`, `visibility: hidden` or `pointer-events: none`, are not counted.
- Updated dependencies [4fb39b9]
- Updated dependencies [f21ecac]
  - @a11y-visualizer/table@1.0.2
  - @a11y-visualizer/rules@1.0.2

## 7.2.1

### Patch Changes

- e7a246f: Show the keystroke display in the top layer using the Popover API, so it appears above `<dialog>` elements and popovers, the same way the live region display does.
- 5ace999: Validate `lang` / `xml:lang` values as BCP 47 (RFC 5646) language tags. Syntactically invalid values (e.g. `lang="japanese"`) are now reported as an error, since WCAG 3.1.1 / 3.1.2 require a valid language tag.
- cb72cc2: Improve live region announcement detection to better match ARIA semantics:

  - An explicit `aria-atomic="false"` on `role="status"` / `role="alert"` regions is now honored instead of always being treated as atomic.
  - Text changes are only announced when `aria-relevant` includes `text` (or `all`). Because inserting text into a region is a text-node addition (not an element addition), regions such as `aria-relevant="additions"` no longer announce inserted or mutated text, matching NVDA's behavior.

- b6d8191: Improve live region announcement accuracy:

  - An explicit `aria-live` value now overrides the implicit level of a role, so `role="alert" aria-live="polite"` is announced politely.
  - Announcement text now excludes descendants hidden with `aria-hidden="true"` or CSS (`display:none` / `visibility:hidden`), matching what screen readers actually read.
  - Elements whose effective role is not a live region (e.g. `role="button status"`) and invalid `aria-live` values are no longer treated as live regions.
  - For atomic regions, the accessible name is taken from the atomic element that is announced.
  - Live regions added inside existing Shadow DOM are now detected.

- 359b5df: Announce alerts that become visible after being hidden. Previously, a `role="alert"` element that was hidden (via `display:none`, the `hidden` attribute, `aria-hidden`, `inert`, or `aria-busy`) when first scanned would never be announced even after it became visible. Such alerts are now re-checked on subsequent scans and announced once they become renderable.
- 2a847ca: Improve rendering performance on complex web applications:

  - Stop re-collecting and re-evaluating the whole page on every mouse move. Pointer-driven re-collection now happens only when the element under the pointer changes (`mouseover`/`mouseout`), which still picks up CSS `:hover`-driven UI such as dropdown menus.
  - Throttle pointer-tracking updates in interactive mode with `requestAnimationFrame`, and memoize each tip so only tips whose hover state changed re-render.
  - Use stable React keys based on the target element, avoiding unnecessary unmount/remount of tips when the collected list shifts.
  - Share the language setting across all tips through a single store, instead of reading extension storage and registering a listener per tip.
  - Skip scroll-container lookup (which walks ancestors with `getComputedStyle`) for elements outside the viewport, and cache lookup results within a collection pass.

- 42f0d01: Refine target-size warnings to distinguish crowded targets from isolated small targets:

  - A small target that is close to another target (inadequate spacing) is now reported as "Crowded small targets".
  - A small target with adequate spacing (including an isolated target with no nearby targets) is now consistently reported as "Small target", instead of being suppressed when other targets exist elsewhere on the page.

- Updated dependencies [8cb03cd]
- Updated dependencies [9f3c493]
- Updated dependencies [5ace999]
- Updated dependencies [4a27514]
- Updated dependencies [42f0d01]
  - @a11y-visualizer/rules@1.0.1
  - @a11y-visualizer/dom-utils@1.0.1
  - @a11y-visualizer/table@1.0.1
