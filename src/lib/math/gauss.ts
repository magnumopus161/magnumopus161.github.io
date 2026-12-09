/**
 * Gauss–Jordan elimination step generator.
 *
 * Pure functions over exact Fractions: given an augmented matrix, produce
 * the sequence of snapshots a student would write by following the ordered
 * elimination procedure from Part 2 of the series — forward phase (swap if
 * needed, scale pivot to 1, eliminate below) then backward phase
 * (eliminate above the pivots), ending in reduced row echelon form (RREF)
 * with a classified solution.
 */

import {
  div,
  equals,
  formatFraction,
  isZero,
  makeFraction,
  mul,
  neg,
  ONE,
  sub,
  ZERO,
  type Fraction,
} from './fraction';

export type RowOp =
  | { type: 'swap'; a: number; b: number }
  | { type: 'scale'; row: number; factor: Fraction }
  | { type: 'replace'; target: number; source: number; factor: Fraction };
// `replace` means: row[target] ← row[target] − factor · row[source]

export interface GaussStep {
  cells: Fraction[][];
  op: RowOp | null;
  label: string;
  phase: 'start' | 'forward' | 'backward' | 'done';
  pivot?: { row: number; col: number };
  changedRows: number[];
  result?: SolutionInfo;
}

export interface VariableExpression {
  constant: Fraction;
  terms: { param: string; coeff: Fraction }[];
}

export type SolutionInfo =
  | { kind: 'unique'; values: Fraction[] }
  | { kind: 'none' }
  | { kind: 'infinite'; freeColumns: number[]; expressions: VariableExpression[] };

const PARAM_POOL = ['t', 's', 'r', 'u'] as const;

function paramForIndex(index: number): string {
  return index < PARAM_POOL.length ? PARAM_POOL[index] : `t${index + 1}`;
}

/** Variable names as used in the posts: x,y / x,y,z / x1..x4. */
export function variableNames(nVars: number): string[] {
  if (nVars === 1) return ['x'];
  if (nVars === 2) return ['x', 'y'];
  if (nVars === 3) return ['x', 'y', 'z'];
  return Array.from({ length: nVars }, (_, i) => `x${i + 1}`);
}

/** Render a row operation in the notation used in Part 2 (1-based rows). */
export function renderOpLabel(op: RowOp): string {
  if (op.type === 'swap') {
    return `R${op.a + 1} ↔ R${op.b + 1}`;
  }
  if (op.type === 'scale') {
    return `R${op.row + 1} ← (${formatFraction(op.factor)})R${op.row + 1}`;
  }
  const t = op.target + 1;
  const s = op.source + 1;
  const f = op.factor;
  if (equals(f, ONE)) return `R${t} ← R${t} − R${s}`;
  if (equals(f, neg(ONE))) return `R${t} ← R${t} + R${s}`;
  if (f.num > 0) return `R${t} ← R${t} − (${formatFraction(f)})R${s}`;
  return `R${t} ← R${t} + (${formatFraction(neg(f))})R${s}`;
}

/** Format one variable's expression, e.g. "-1 - 3t", "2 + 4t", "t", "0". */
export function formatExpression(expr: VariableExpression): string {
  const chunks: { negative: boolean; text: string }[] = [];
  if (!isZero(expr.constant) || expr.terms.length === 0) {
    const abs = expr.constant.num < 0 ? neg(expr.constant) : expr.constant;
    chunks.push({ negative: expr.constant.num < 0, text: formatFraction(abs) });
  }
  for (const term of expr.terms) {
    if (isZero(term.coeff)) continue;
    const absCoeff = term.coeff.num < 0 ? neg(term.coeff) : term.coeff;
    const text = equals(absCoeff, ONE)
      ? term.param
      : `${formatFraction(absCoeff)}${term.param}`;
    chunks.push({ negative: term.coeff.num < 0, text });
  }
  if (chunks.length === 0) return '0';
  let out = chunks[0].negative ? `-${chunks[0].text}` : chunks[0].text;
  for (const chunk of chunks.slice(1)) {
    out += chunk.negative ? ` - ${chunk.text}` : ` + ${chunk.text}`;
  }
  return out;
}

/**
 * Classify a matrix already in reduced row echelon form.
 * `rref` rows have `nVars + 1` entries (last column is the RHS).
 */
export function classifySolution(rref: Fraction[][], nVars: number): SolutionInfo {
  for (const row of rref) {
    const allZero = row.slice(0, nVars).every(isZero);
    if (allZero && !isZero(row[nVars])) return { kind: 'none' };
  }

  const pivotRowByCol = new Map<number, number>();
  rref.forEach((row, r) => {
    const lead = row.slice(0, nVars).findIndex((v) => !isZero(v));
    if (lead !== -1) pivotRowByCol.set(lead, r);
  });

  if (pivotRowByCol.size === nVars) {
    const values: Fraction[] = Array.from({ length: nVars }, (_, col) => {
      const r = pivotRowByCol.get(col);
      if (r === undefined) throw new RangeError('unique solution missing a pivot row');
      return rref[r][nVars];
    });
    return { kind: 'unique', values };
  }

  const freeColumns: number[] = [];
  for (let c = 0; c < nVars; c++) {
    if (!pivotRowByCol.has(c)) freeColumns.push(c);
  }
  const paramByCol = new Map(freeColumns.map((c, i) => [c, paramForIndex(i)]));

  const expressions: VariableExpression[] = Array.from({ length: nVars }, (_, col) => {
    if (!pivotRowByCol.has(col)) {
      return {
        constant: ZERO,
        terms: [{ param: paramByCol.get(col) ?? paramForIndex(0), coeff: ONE }],
      };
    }
    const row = rref[pivotRowByCol.get(col) as number];
    const terms: VariableExpression['terms'] = [];
    for (const free of freeColumns) {
      const entry = row[free];
      if (!isZero(entry)) {
        terms.push({ param: paramByCol.get(free) as string, coeff: neg(entry) });
      }
    }
    return { constant: row[nVars], terms };
  });

  return { kind: 'infinite', freeColumns, expressions };
}

function cloneCells(cells: Fraction[][]): Fraction[][] {
  return cells.map((row) => [...row]);
}

/**
 * Run Gauss–Jordan elimination on an augmented matrix and return every
 * intermediate snapshot. Fractions are immutable, so snapshots only copy
 * the row arrays.
 */
export function solveSteps(augmented: Fraction[][]): GaussStep[] {
  if (augmented.length === 0 || augmented[0].length < 2) {
    throw new RangeError('augmented matrix needs at least one row and one RHS column');
  }
  const width = augmented[0].length;
  for (const row of augmented) {
    if (row.length !== width) throw new RangeError('augmented matrix rows must all have the same length');
  }
  const m = augmented.length;
  const nVars = width - 1;

  const work = cloneCells(augmented);
  const steps: GaussStep[] = [
    {
      cells: cloneCells(work),
      op: null,
      label: 'Original system',
      phase: 'start',
      changedRows: [],
    },
  ];

  const emit = (
    op: RowOp,
    phase: 'forward' | 'backward',
    pivot: { row: number; col: number },
    changedRows: number[],
  ): void => {
    steps.push({
      cells: cloneCells(work),
      op,
      label: renderOpLabel(op),
      phase,
      pivot,
      changedRows,
    });
  };

  const pivots: { row: number; col: number }[] = [];

  // Forward phase: reach row echelon form.
  let pivotRow = 0;
  for (let col = 0; col < nVars && pivotRow < m; col++) {
    let found = -1;
    for (let r = pivotRow; r < m; r++) {
      if (!isZero(work[r][col])) {
        found = r;
        break;
      }
    }
    if (found === -1) continue; // free column: no pivot here

    if (found !== pivotRow) {
      [work[pivotRow], work[found]] = [work[found], work[pivotRow]];
      emit({ type: 'swap', a: pivotRow, b: found }, 'forward', { row: pivotRow, col }, [
        pivotRow,
        found,
      ]);
    }

    const pivotValue = work[pivotRow][col];
    if (!equals(pivotValue, ONE)) {
      const factor = div(ONE, pivotValue);
      work[pivotRow] = work[pivotRow].map((v) => mul(v, factor));
      emit({ type: 'scale', row: pivotRow, factor }, 'forward', { row: pivotRow, col }, [
        pivotRow,
      ]);
    }

    for (let r = pivotRow + 1; r < m; r++) {
      const entry = work[r][col];
      if (isZero(entry)) continue;
      const source = work[pivotRow];
      work[r] = work[r].map((v, i) => sub(v, mul(entry, source[i])));
      emit(
        { type: 'replace', target: r, source: pivotRow, factor: entry },
        'forward',
        { row: pivotRow, col },
        [r],
      );
    }

    pivots.push({ row: pivotRow, col });
    pivotRow++;
  }

  // Backward phase: clear entries above each pivot, bottom-up.
  for (let p = pivots.length - 1; p >= 0; p--) {
    const { row: prow, col } = pivots[p];
    for (let r = 0; r < prow; r++) {
      const entry = work[r][col];
      if (isZero(entry)) continue;
      const source = work[prow];
      work[r] = work[r].map((v, i) => sub(v, mul(entry, source[i])));
      emit({ type: 'replace', target: r, source: prow, factor: entry }, 'backward', { row: prow, col }, [
        r,
      ]);
    }
  }

  steps.push({
    cells: cloneCells(work),
    op: null,
    label: 'Reduced row echelon form',
    phase: 'done',
    changedRows: [],
    result: classifySolution(work, nVars),
  });

  return steps;
}
