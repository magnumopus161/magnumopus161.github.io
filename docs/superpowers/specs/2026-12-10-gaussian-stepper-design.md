# Gaussian Elimination Stepper — Design Spec

- **Date:** 2026-12-10
- **Status:** Approved design, pending implementation plan
- **Widget:** Guided, step-by-step Gauss–Jordan elimination stepper
- **Home:** Part 2 post, "The ordered elimination procedure" section
  (`src/content/posts/gauss-jordan-elimination.md`)

## 1. Context

The blog's core content is a 5-part linear algebra series. Part 2 teaches the
ordered elimination procedure (forward phase to row echelon form, then backward
phase to reduced row echelon form — RREF) entirely with static worked examples.
A guided stepper lets a reader run the same procedure on their own system,
one elementary row operation at a time, without any server: the blog is a
static Astro site on GitHub Pages.

### Locked decisions (from brainstorming)

| Decision | Choice |
|---|---|
| First widget | Gaussian stepper (Part 2), not a multi-tool lab |
| Interaction mode | Guided auto-stepper (Next/Back), not free-form sandbox |
| Scope | 2–4 equations × 2–4 unknowns, arbitrary combination |
| Arithmetic | Exact rational arithmetic internally; float is never used for values |
| Implementation | Custom TypeScript engine + DOM mount; no new runtime dependency, no iframe embed (GeoGebra/Desmos rejected: heavy, third-party, iOS 15 risk, notation mismatch) |

### Prerequisite

The working tree currently contains an uncommitted rename of the series posts
(Vietnamese slugs → English slugs) plus a new `TranslateButton` component.
This widget embeds into `gauss-jordan-elimination.md`, so that rename must be
committed before implementation starts. The spec assumes it has landed.

## 2. Goals / Non-goals

**Goals**

- Reader enters any system of 2–4 equations in 2–4 unknowns and steps through
  Gauss–Jordan elimination exactly as Part 2 teaches it: swap if needed,
  scale pivot to 1, eliminate below (forward), then eliminate above (backward).
- Every step is labelled with the operation in the post's notation
  (`R2 ← R2 − 3R1`, `R1 ← (1/2)R1`, `R1 ↔ R2`) and highlights the pivot.
- Final card classifies the system and shows the result: unique solution,
  **no solution**, or infinitely many solutions as a parametric general
  solution (Part 2, Definition 1).
- Works on iOS 15 / Safari 15.8 (the compatibility bar set by the previous fix),
  with no-JS degradation: the post remains fully readable without the widget.

**Non-goals (future specs, not this MVP)**

- Sandbox mode (reader picks their own row operations).
- Inverse-matrix mode for Parts 4–5 (the engine is designed to be reusable,
  but no UI for it ships here).
- Geometric visualisation (Part 1), matrix-operations calculator (Part 3),
  PWA/offline, comments, analytics.

## 3. Architecture

Three layers, only the last touches the DOM:

```
src/lib/math/fraction.ts                 exact rational numbers (pure)
src/lib/math/gauss.ts                    step generator + classifier (pure)
src/components/widgets/gaussian-stepper.ts   DOM mount + UI state
src/styles/components.css                widget styles (token-based)
src/pages/posts/[slug].astro             dynamic-imports the mount when a
                                         placeholder is present on the page
src/content/posts/gauss-jordan-elimination.md
                                         <div data-gaussian-stepper>…</div>
```

### Why a DOM mount, not an Astro component or MDX

Posts are plain `.md` files, so an Astro component cannot be embedded
mid-article. Converting Part 2 to `.mdx` would add the MDX integration and
risks breaking on the post's heavy LaTeX/`{}` content. Instead the markdown
contains a placeholder `<div data-gaussian-stepper>` with a `<noscript>`-style
fallback sentence inside it; the post-page script (which already dynamically
imports Mermaid the same way) mounts the widget into every such placeholder.
The mount function is framework-free, so multiple instances per page work,
and Part 4/5 reuse is just another placeholder in a future spec.

## 4. Fraction module (`fraction.ts`)

- Representation: normalized `numerator/denominator` using JS numbers
  (safe-integer range; `BigInt` deliberately avoided for iOS 15 simplicity).
  Invariants after every construction: denominator > 0, `gcd(|num|, den) = 1`,
  zero is exactly `0/1`.
- Operations: `add`, `sub`, `mul`, `div` (divisor ≠ 0 asserted), `neg`,
  `isZero`, `sign`, `equals`, `toString`.
- `parse(input: string): Fraction | null` — accepts exactly three forms,
  after trimming whitespace:
  - integer: `-12`, `+7`
  - fraction: `-3/4` (optional sign, positive integer denominator, no sign
    inside the denominator, denominator ≠ 0)
  - decimal: `1.25`, `-0.5`, `.5` — parsed **from the string** (scale by a
    power of 10, then reduce), never via binary float, so `0.1` is exactly
    `1/10`.
  Anything else (`1/2/3`, `1e3`, empty, letters, `3/-4`) returns `null`.
- `format(f): string` — `0`, integer `n`, or `p/q`; leading `-` for negatives
  (e.g. `-7/2`). UI renders ASCII `-`/`/` inside cells (KaTeX is not used
  inside the widget, keeping it dependency-free).
- Overflow guard: if any intermediate numerator/denominator leaves the safe
  integer range, throw `RangeError`; the UI catches it and shows the same
  error summary as invalid input ("numbers too large — try smaller values").
  Classroom-sized inputs (≤ 4×4) will not reach this in practice.

## 5. Gauss engine (`gauss.ts`, pure, no DOM)

### Input / output

```ts
solveSteps(matrix: Fraction[][]): Step[]   // rows = equations, last col = RHS
```

Each `Step` is an immutable snapshot:

```ts
type RowOp =
  | { type: 'swap'; a: number; b: number }
  | { type: 'scale'; row: number; factor: Fraction }
  | { type: 'replace'; target: number; source: number; factor: Fraction };
  // replace means: row[target] ← row[target] − factor · row[source]

interface Step {
  cells: Fraction[][];                 // full augmented matrix AFTER the op
  op: RowOp | null;                    // null only for the initial 'start' step
  label: string;                       // human rendering of op, see below
  phase: 'start' | 'forward' | 'backward' | 'done';
  pivot?: { row: number; col: number };
  changedRows: number[];               // rows the op touched (highlight)
}
```

Keeping the structured `op` next to the rendered `label` is deliberate: tests
replay `op` on the previous snapshot to prove label and matrix never drift
(Section 8).

The final step has `phase: 'done'` and carries the classification (below).
Step count is bounded (≤ 4 swaps + ≤ 4 scales + ≤ 16 eliminations), so the
list is always small.

### Algorithm (mirrors Part 2's ordered procedure verbatim)

Forward phase, `pivotRow = 0`, for each column `col` left → right:

1. Find the first row `r ≥ pivotRow` with a nonzero entry in `col`.
   If none, skip the column (it is a free variable) — no step emitted.
2. If `r ≠ pivotRow`, swap rows → emit step `R{pivotRow+1} ↔ R{r+1}`.
3. If the pivot value ≠ 1, multiply the pivot row by its reciprocal →
   emit step `R{pivotRow+1} ← ({1/a})R{pivotRow+1}`, factor formatted as a
   fraction (e.g. pivot 2 → `(1/2)`, pivot −2 → `(-1/2)`, pivot 1/2 → `(2)`).
4. For each row below with a nonzero entry `b` in `col`, replace it with
   `row − b·(pivot row)` → one step per row.

Label rendering for `replace` (target T, source S, factor f ≠ 0 is guaranteed
by the caller, which only emits steps for nonzero entries):

- `f = 1` → `RT ← RT − RS`
- `f = -1` → `RT ← RT + RS`
- `f > 0` → `RT ← RT − ({f})RS`
- `f < 0` → `RT ← RT + ({|f|})RS`

Examples: `R2 ← R2 − (3)R1`, `R2 ← R2 + (7/2)R3`, `R1 ← R1 − R3`.
5. `pivotRow++`; stop when `pivotRow` reaches the last row.

Backward phase: from the last pivot row upward, for each row above whose
entry in that pivot column is nonzero, replace it with
`row − (entry)·(pivot row)` → one step per row, same label style.

Zero rows sink naturally: rows never chosen as pivots stay at the bottom
after the forward phase; backwards elimination only targets pivot columns.

### Classification and general solution (from final RREF)

- **No solution:** some row is `0 … 0 | c` with `c ≠ 0`.
- **Unique solution:** every column is a pivot column. Result lists each
  variable's value (the RHS of its pivot row).
- **Infinitely many:** some column has no pivot (free variable). For each
  pivot row, the leading variable equals
  `RHS − Σ (entry × free variable)` over free columns. Parameters are
  assigned to free variables in column order from the pool
  `t, s, r, u` (first four); a free variable displays as its parameter
  (Part 2 Example 4b style: `z = t` when `z` is free).
  Formatting rules: terms joined with `+`/`−`; coefficient `1`/`-1` shown
  as bare parameter with sign; coefficient `0` terms omitted; a lone
  constant renders as just the constant.

### Variable naming

Matches the posts: 2 unknowns → `x, y`; 3 unknowns → `x, y, z`;
4 unknowns → `x1, x2, x3, x4`. Labels are used in column headers and in the
result card.

## 6. Presets

Presets load values into the input grid (editing state); the reader presses
Start. All within the 2–4 scope. The 5-unknown worked matrix in Part 2 is
explicitly **out of scope** for the widget; presets are smaller analogues
exercising the same moves.

| Preset | Starting augmented matrix | Expected outcome |
|---|---|---|
| Unique solution (default) | `[0 2 1 \| 7]`, `[2 1 0 \| 4]`, `[1 1 1 \| 6]` | `(1, 2, 3)`; exercises swap, scale by 1/2, forward + backward elimination |
| No solution | `[1 1 0 \| 1]`, `[2 2 0 \| 3]`, `[1 0 1 \| 2]` | Inconsistent; final RREF contains `0 = 1` (after `R2 ← R2 − 2R1`) |
| Infinitely many | `[1 1 -1 \| 1]`, `[0 1 -4 \| 2]`, `[2 0 6 \| -2]` | Same RREF as Part 2 Example 4b; general solution `x = -1 - 3t, y = 2 + 4t, z = t` |

## 7. UI component (`gaussian-stepper.ts`)

Progression (no-JS fallback text inside the placeholder div is cleared on
mount):

1. **Editing state**
   - Preset buttons: Unique / No solution / Infinitely many.
   - Selects: Equations (2–4), Unknowns (2–4). Resizing preserves the
     overlapping values already typed.
   - Grid of text inputs for `[A | b]` with a visual divider before the RHS
     column; column headers show variable names. `inputmode="text"`,
     `autocomplete="off"`, `spellcheck="false"` (fraction syntax needs `/`),
     font-size ≥ 16px so iOS Safari does not auto-zoom on focus.
   - **Start elimination** button. Validation: every cell must `parse()`;
     invalid cells get `aria-invalid` + error styling and a summary line
     ("Row 2, column 1: enter an integer, decimal, or fraction like -3/4").
     Engine `RangeError` shows the too-large message. On any error, remain
     in editing state.
2. **Stepping state**
   - Read-only matrix snapshot rendered as a real `<table>` (caption =
     current step label), pivot cell highlighted, changed rows tinted.
   - Controls: **Back**, **Next**, **Restart** (same input), **Edit system**
     (back to state 1). `Step k of N` indicator; phase caption
     ("Forward phase — eliminating below the pivot" /
     "Backward phase — eliminating above the pivots") while stepping.
   - Operation label in an `aria-live="polite"` region so screen readers
     announce each step; focus is never moved programmatically.
   - Final step: a result card appears below the matrix (the operation
     label region keeps showing the last operation) with the unique values,
     the no-solution statement pointing at the offending row, or the
     parametric general solution — and Back remains enabled (to re-read the
     steps) while Next disables; Restart / Edit system stay enabled.
3. **Edge case — already-finished systems:** an all-zero coefficient matrix
   produces a single `done` step (initial snapshot → classification), so the
   reader still gets "no solution" / "every variable free" correctly.

### Styling constraints (iOS 15 bar)

- Styles go in `src/styles/components.css` using existing design tokens —
  therefore the `hsl()` fallback layer from the iOS 15 fix applies
  automatically. No `color-mix()`, `oklch()`, `:has()`, container queries,
  or `dvh` units in widget CSS.
- Buttons ≥ 44×44px touch targets, native `<button>`/`<select>`/`<input>`.
- Matrix wrapper scrolls horizontally on narrow screens (`overflow-x: auto`)
  rather than shrinking inputs below legibility.
- Light/dark themes both work via tokens; hue-slider setting is inherited
  because the widget uses the same CSS variables.

## 8. Testing and verification

Project currently has no test runner. Add `vitest` as a **devDependency only**
(no runtime bundle impact) and a `"test": "vitest run"` script.

Unit tests (pure layers):

- `fraction`: parse/format round-trips for integer, fraction, decimal
  (`0.1 → 1/10`), rejection of `3/-4`, `1/0`, empty, `1e3`; normalization
  (`2/4 → 1/2`, `-1/-2` impossible by construction, `6/-3 → -2`);
  arithmetic identities.
- `gauss`: 
  - unique preset → final RREF is `I|b`, classification unique, solution
    `(1,2,3)`; first emitted step is the row swap.
  - no-solution preset → classification no-solution.
  - infinite preset → general solution equals Example 4b's
    `x = -1 - 3t, y = 2 + 4t, z = t`.
  - all-zero matrix (2×2, RHS zero) → infinitely many, both variables free.
  - a rectangular case (3 equations, 2 unknowns, inconsistent) →
    no solution; and (2 equations, 3 unknowns, consistent) → parametric.
  - invariant check on every snapshot of every case: replaying the step's
    structured `op` on the previous snapshot yields the next snapshot, and
    the rendered `label` matches `op` under the Section 5 rendering rules
    (guards label/matrix drift).

Build gates (existing project commands, must stay green):

- `npm run test`, `npm run check`, `npm run build`.
- Static CSS check on built output, as done for the iOS 15 fix: widget CSS
  contains no `color-mix(`, `oklch(`, or `:has(` outside `@supports`.
- Manual smoke: widget loads on the Part 2 page, all three presets step to
  the expected result, edit/restart work, page still reads correctly with
  JS disabled. (No physical iOS 15 device test — same caveat as the CSS fix;
  compatibility is enforced by the CSS/JS constraints above.)

## 9. Rollout order

1. Land the in-flight EN-rename + `TranslateButton` commit (prerequisite).
2. `fraction.ts` + tests → `gauss.ts` + tests (pure, independently green).
3. `gaussian-stepper.ts` + CSS + placeholder in Part 2 + post-page mount.
4. Verify gates, commit, push (GitHub Pages deploy is automatic on `main`).

## 10. Risks

- **Label/matrix drift** — mitigated by the per-snapshot invariant test.
- **Fraction blow-up** on adversarial large inputs — safe-integer guard with
  a user-facing error (Section 4).
- **Markdown placeholder fragility** — the `<div data-gaussian-stepper>`
  must survive Astro's markdown HTML handling; it is a plain `<div>` with a
  data attribute, and the mount is a no-op if no placeholder exists, so
  worst case the widget silently doesn't appear (caught in smoke test).
- **Scope creep toward sandbox/inverse mode** — explicitly deferred;
  engine reusability is designed-in but no UI ships for it in this MVP.
