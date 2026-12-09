# Gaussian Elimination Stepper Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking. (Executed inline in this session per user instruction "tự hành động tự review".)

**Goal:** Embed a guided Gauss–Jordan elimination stepper in Part 2 where readers enter a 2–4 × 2–4 system and step through exact-rational row operations to a classified solution.

**Architecture:** Pure TS layers (`fraction.ts`, `gauss.ts`) with no DOM, one DOM-mount module (`gaussian-stepper.ts`), token-based CSS in `components.css`, a placeholder `<div data-gaussian-stepper>` in the Part 2 markdown, and a dynamic import in the post-page script (same pattern as Mermaid).

**Tech Stack:** Astro 5, TypeScript, Vitest (devDependency only, tests only).

## Global Constraints

- Exact rational arithmetic; floats never represent values (decimals parsed from string).
- 2–4 equations × 2–4 unknowns; input grammar: integer, fraction `p/q` (positive den ≠ 0), decimal.
- iOS 15 / Safari 15.8 bar: no `color-mix(`, `oklch(`, `:has(`, container queries, or `dvh` in widget CSS; use existing design tokens from `tokens.css` (hsl fallback layer applies automatically).
- Touch targets ≥ 44px; inputs font-size ≥ 16px (prevents iOS focus zoom).
- No new runtime dependency. `vitest` is dev-only for tests.
- Do not touch unrelated dirty files (e.g. `src/pages/about.astro`); stage/commit by explicit paths only.

---

### Task 1: Fraction module + tests

**Files:**
- Create: `src/lib/math/fraction.ts`
- Create: `src/lib/math/fraction.test.ts`
- Modify: `package.json` (add `"test": "vitest run"`, devDep `vitest`)

**Interfaces:**
- Produces: `interface Fraction { readonly num: number; readonly den: number }` (den > 0, reduced, zero = 0/1); `ZERO`, `ONE`; `makeFraction(num, den?)` (throws `RangeError` on den=0 or non-safe-integer); `parseFraction(string): Fraction | null`; `formatFraction(f): string`; `add/sub/mul/div/neg/isZero/equals(a, b)`. `div` throws `RangeError` on zero divisor. `mul`/`div` cross-reduce by gcd before multiplying.

- [ ] **Step 1: Install test runner** — `npm i -D vitest`, add `"test": "vitest run"` to scripts.
- [ ] **Step 2: Write failing tests** — cover: parse `3`, `-3/4`, `1.25 → 5/4`, `0.1 → 1/10` (exact), `.5`, ` 3 / 4 `, reject ``, `abc`, `1/0`, `3/-4`, `1e3`, `1/2/3`; format `0`, `-7/2`, `4/2 → "2"`; arithmetic `(1/2)+(1/3)=5/6`, `(2/3)*(3/4)=1/2`, div-by-zero throws; normalization `makeFraction(2,4) → 1/2`, `makeFraction(6,-3) → -2`.
- [ ] **Step 3: Run** — `npm run test` → FAIL (module missing).
- [ ] **Step 4: Implement** `fraction.ts` per interface; decimal parsed by string scaling, never `parseFloat` on the value path.
- [ ] **Step 5: Run** — `npm run test` → PASS. Commit `feat(math): add exact Fraction type with tests`.

### Task 2: Gauss engine + tests

**Files:**
- Create: `src/lib/math/gauss.ts`
- Create: `src/lib/math/gauss.test.ts`

**Interfaces:**
- Consumes: `Fraction`, `makeFraction`, `formatFraction`, arithmetic from Task 1.
- Produces:
  - `type RowOp = {type:'swap';a:number;b:number} | {type:'scale';row:number;factor:Fraction} | {type:'replace';target:number;source:number;factor:Fraction}` (`replace` = `row[target] − factor·row[source]`).
  - `interface GaussStep { cells: Fraction[][]; op: RowOp | null; label: string; phase: 'start'|'forward'|'backward'|'done'; pivot?: {row:number;col:number}; changedRows: number[]; result?: SolutionInfo }` — `result` present only on the final `done` step.
  - `type SolutionInfo = {kind:'unique'; values: Fraction[]} | {kind:'none'} | {kind:'infinite'; freeColumns: number[]; expressions: VariableExpression[]}` where `VariableExpression = { constant: Fraction; terms: { param: string; coeff: Fraction }[] }` (one per variable, in variable order; a free variable's expression is `{constant: 0, terms:[{param, 1}]}`).
  - `solveSteps(augmented: Fraction[][]): GaussStep[]` — step 0 is `start` (op null, label `"Original system"`); then forward (per Part 2: swap → scale pivot to 1 → eliminate below, one step per op), then backward (eliminate above pivots bottom-up), then a final `done` step repeating the RREF cells with `result`, label `"Reduced row echelon form"`.
  - `classifySolution(rref: Fraction[][], nVars: number): SolutionInfo` — no-solution if a row is all-zero coefficients with nonzero RHS; unique if every column has a pivot (values = pivot-row RHS in column order); else parametric with params from pool `t,s,r,u` by free-column order.
  - `renderOpLabel(op: RowOp): string` — swap `R1 ↔ R2`; scale `R1 ← (1/2)R1`; replace rules: f=1 → `RT ← RT − RS`, f=−1 → `RT ← RT + RS`, f>0 → `RT ← RT − (f)RS`, f<0 → `RT ← RT + (|f|)RS`.
  - `formatExpression(expr): string` — constant first, then `+ coeff·param` terms; coeff ±1 renders as bare param; zero terms omitted; all-zero renders `0`.
  - `variableNames(nVars): string[]` — 2 → `[x,y]`, 3 → `[x,y,z]`, 4 → `[x1,x2,x3,x4]`.

- [ ] **Step 1: Write failing tests** — presets from spec §6 (unique `[0,2,1|7;2,1,0|4;1,1,1|6]` → `(1,2,3)` + first op is swap; no-solution `[1,1,0|1;2,2,0|3;1,0,1|2]` → `none`; infinite `[1,1,-1|1;0,1,-4|2;2,0,6|-2]` → expressions format to `x = -1 - 3t` style lines matching Example 4b: `x=-1-3t, y=2+4t, z=t`); all-zero 2×2 → infinite with 2 free vars; rectangular 3×2 inconsistent → none; invariant: replay each `op` on previous cells equals next cells, and `label === renderOpLabel(op)`; final cells are valid RREF (leading 1s, zeros above/below pivots).
- [ ] **Step 2: Run** — FAIL (module missing).
- [ ] **Step 3: Implement** per Interfaces + spec §5 algorithm. Deep-copy snapshots (cells arrays copied; Fractions immutable).
- [ ] **Step 4: Run** — PASS. Commit `feat(math): add Gauss-Jordan step generator with tests`.

### Task 3: Widget UI + CSS + embedding

**Files:**
- Create: `src/components/widgets/gaussian-stepper.ts`
- Modify: `src/styles/components.css` (append `.gs-*` section)
- Modify: `src/content/posts/gauss-jordan-elimination.md` (placeholder div after the "If we stop after the forward phase…" paragraph, before Example 5)
- Modify: `src/pages/posts/[slug].astro` (in `initPostPage`: if `[data-gaussian-stepper]` exists, dynamic-import and call `mountGaussianSteppers()`)
- Test: `src/components/widgets/gaussian-stepper.test.ts` — mount into a jsdom-less minimal fake? Vitest default env is node without DOM; instead keep DOM tests out and cover UI by build + manual smoke (spec §8 allows this). Add only a pure helper test if a helper is exported (e.g. preset dimensions). No jsdom dependency added.

**Interfaces:**
- Consumes: Task 1–2 APIs; presets defined locally: unique/no-solution/infinite matrices from spec §6 as number grids.
- Produces: `export function mountGaussianSteppers(doc: Document = document): void` — mounts into every `[data-gaussian-stepper]` not yet marked `data-gs-mounted`.

UI behavior (spec §7): preset buttons; Equations/Unknowns selects (2–4, resize preserves overlap); input table `[A|b]`; Start validates via `parseFraction` (invalid cells `aria-invalid` + summary alert; engine `RangeError` → too-large message); stepping view = read-only `<table>` snapshot + phase caption + `aria-live="polite"` label + `Step k/N` + Back/Next/Restart/Edit buttons; final step shows result card (unique values / no-solution row note / parametric lines via `formatExpression`) and disables Next only. All DOM built with `createElement`/`textContent` (no `innerHTML` with user data).

- [ ] **Step 1: Implement** `gaussian-stepper.ts`.
- [ ] **Step 2: Append CSS** using tokens only (`.gs-*`), ≥44px buttons, 16px inputs, horizontal scroll wrapper for the matrix.
- [ ] **Step 3: Embed** placeholder div + fallback text in Part 2 markdown; wire dynamic import in `[slug].astro`.
- [ ] **Step 4: Run** — `npm run test && npm run check && npm run build` → PASS; built Part 2 HTML contains `data-gaussian-stepper`; built CSS contains `.gs-` and no `color-mix(`/`oklch(` outside `@supports`.
- [ ] **Step 5: Commit** `feat(widget): add Gaussian elimination stepper to Part 2` (explicit paths only).

---

## Self-Review Checklist

1. **Spec coverage:** §4→Task 1; §5→Task 2; §6 presets→Task 2 tests + Task 3; §7 UI/a11y/iOS→Task 3; §8 tests/gates→Tasks 1–3 + final verification; §9 rollout→commit order. Non-goals (sandbox, inverse, geometry) excluded by design.
2. **Placeholder scan:** no TBD/TODO; every test case named with exact inputs/outputs.
3. **Type consistency:** `Fraction`, `RowOp`, `GaussStep`, `SolutionInfo`, `VariableExpression`, `renderOpLabel`, `formatExpression`, `variableNames`, `mountGaussianSteppers` used identically across tasks.
