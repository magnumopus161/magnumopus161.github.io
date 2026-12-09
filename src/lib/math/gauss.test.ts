import { describe, expect, it } from 'vitest';
import { makeFraction, mul, sub, ZERO, type Fraction } from './fraction';
import {
  classifySolution,
  formatExpression,
  renderOpLabel,
  solveSteps,
  variableNames,
  type RowOp,
} from './gauss';

function fromNumbers(rows: number[][]): Fraction[][] {
  return rows.map((r) => r.map((n) => makeFraction(n)));
}

function applyOp(cells: Fraction[][], op: RowOp): Fraction[][] {
  const out = cells.map((r) => [...r]);
  if (op.type === 'swap') {
    [out[op.a], out[op.b]] = [out[op.b], out[op.a]];
  } else if (op.type === 'scale') {
    out[op.row] = out[op.row].map((v) => mul(v, op.factor));
  } else {
    out[op.target] = out[op.target].map((v, i) => sub(v, mul(op.factor, cells[op.source][i])));
  }
  return out;
}

describe('presets from the spec', () => {
  const unique = solveSteps(
    fromNumbers([
      [0, 2, 1, 7],
      [2, 1, 0, 4],
      [1, 1, 1, 6],
    ]),
  );

  it('unique preset: first op is a swap, solution is (1, 2, 3)', () => {
    expect(unique[0].phase).toBe('start');
    expect(unique[0].op).toBeNull();
    const firstOp = unique[1].op;
    expect(firstOp?.type).toBe('swap');
    const last = unique[unique.length - 1];
    expect(last.phase).toBe('done');
    expect(last.result).toEqual({
      kind: 'unique',
      values: [makeFraction(1), makeFraction(2), makeFraction(3)],
    });
    expect(last.cells).toEqual(
      fromNumbers([
        [1, 0, 0, 1],
        [0, 1, 0, 2],
        [0, 0, 1, 3],
      ]),
    );
  });

  it('no-solution preset is classified inconsistent', () => {
    const steps = solveSteps(
      fromNumbers([
        [1, 1, 0, 1],
        [2, 2, 0, 3],
        [1, 0, 1, 2],
      ]),
    );
    expect(steps[steps.length - 1].result).toEqual({ kind: 'none' });
  });

  it('infinite preset reproduces Example 4b general solution', () => {
    const steps = solveSteps(
      fromNumbers([
        [1, 1, -1, 1],
        [0, 1, -4, 2],
        [2, 0, 6, -2],
      ]),
    );
    const last = steps[steps.length - 1];
    expect(last.result?.kind).toBe('infinite');
    if (last.result?.kind !== 'infinite') throw new Error('unreachable');
    const lines = last.result.expressions.map(
      (e, i) => `${variableNames(3)[i]} = ${formatExpression(e)}`,
    );
    expect(lines).toEqual(['x = -1 - 3t', 'y = 2 + 4t', 'z = t']);
    expect(last.cells).toEqual(
      fromNumbers([
        [1, 0, 3, -1],
        [0, 1, -4, 2],
        [0, 0, 0, 0],
      ]),
    );
  });

  it('every step replays its op and label matches renderOpLabel', () => {
    for (const steps of [unique]) {
      for (let i = 1; i < steps.length; i++) {
        const step = steps[i];
        if (step.op) {
          expect(applyOp(steps[i - 1].cells, step.op)).toEqual(step.cells);
          expect(step.label).toBe(renderOpLabel(step.op));
          expect(step.changedRows.length).toBeGreaterThan(0);
        } else {
          expect(step.phase).toBe('done');
          expect(step.cells).toEqual(steps[i - 1].cells);
        }
      }
    }
  });
});

describe('classification edge cases', () => {
  it('all-zero system: infinitely many solutions, every variable free', () => {
    const steps = solveSteps(
      fromNumbers([
        [0, 0, 0],
        [0, 0, 0],
      ]),
    );
    expect(steps).toHaveLength(2); // start + done, no operations
    const result = steps[steps.length - 1].result;
    expect(result?.kind).toBe('infinite');
    if (result?.kind !== 'infinite') throw new Error('unreachable');
    expect(result.freeColumns).toEqual([0, 1]);
    expect(result.expressions.map(formatExpression)).toEqual(['t', 's']);
  });

  it('rectangular 3x2 inconsistent system has no solution', () => {
    const steps = solveSteps(
      fromNumbers([
        [1, 1, 1],
        [1, 1, 2],
        [2, 1, 3],
      ]),
    );
    expect(steps[steps.length - 1].result).toEqual({ kind: 'none' });
  });

  it('rectangular 2x3 consistent system is parametric', () => {
    const steps = solveSteps(
      fromNumbers([
        [1, 1, 1, 3],
        [1, -1, 1, 1],
      ]),
    );
    const result = steps[steps.length - 1].result;
    expect(result?.kind).toBe('infinite');
    if (result?.kind !== 'infinite') throw new Error('unreachable');
    const lines = result.expressions.map(
      (e, i) => `${variableNames(3)[i]} = ${formatExpression(e)}`,
    );
    expect(lines).toEqual(['x = 2 - t', 'y = 1', 'z = t']);
  });

  it('classifySolution detects a 0 = c row directly', () => {
    const rref = fromNumbers([
      [1, 0, 5],
      [0, 0, 1],
    ]);
    expect(classifySolution(rref, 2)).toEqual({ kind: 'none' });
  });
});

describe('renderOpLabel', () => {
  it('renders swap and scale', () => {
    expect(renderOpLabel({ type: 'swap', a: 0, b: 1 })).toBe('R1 ↔ R2');
    expect(renderOpLabel({ type: 'scale', row: 0, factor: makeFraction(1, 2) })).toBe(
      'R1 ← (1/2)R1',
    );
    expect(renderOpLabel({ type: 'scale', row: 1, factor: makeFraction(-1, 2) })).toBe(
      'R2 ← (-1/2)R2',
    );
  });

  it('renders replace with all sign cases', () => {
    expect(renderOpLabel({ type: 'replace', target: 1, source: 0, factor: makeFraction(1) })).toBe(
      'R2 ← R2 − R1',
    );
    expect(
      renderOpLabel({ type: 'replace', target: 1, source: 0, factor: makeFraction(-1) }),
    ).toBe('R2 ← R2 + R1');
    expect(renderOpLabel({ type: 'replace', target: 1, source: 0, factor: makeFraction(3) })).toBe(
      'R2 ← R2 − (3)R1',
    );
    expect(
      renderOpLabel({ type: 'replace', target: 0, source: 2, factor: makeFraction(-7, 2) }),
    ).toBe('R1 ← R1 + (7/2)R3');
  });
});

describe('formatExpression', () => {
  it('renders zero, bare parameters, and signed terms', () => {
    expect(formatExpression({ constant: ZERO, terms: [] })).toBe('0');
    expect(formatExpression({ constant: ZERO, terms: [{ param: 't', coeff: makeFraction(-1) }] })).toBe(
      '-t',
    );
    expect(formatExpression({ constant: makeFraction(2), terms: [] })).toBe('2');
  });

  it('uses subtraction for negative terms', () => {
    expect(
      formatExpression({
        constant: makeFraction(-1),
        terms: [{ param: 't', coeff: makeFraction(3) }],
      }),
    ).toBe('-1 + 3t');
  });
});

describe('variableNames', () => {
  it('matches the naming used in the posts', () => {
    expect(variableNames(2)).toEqual(['x', 'y']);
    expect(variableNames(3)).toEqual(['x', 'y', 'z']);
    expect(variableNames(4)).toEqual(['x1', 'x2', 'x3', 'x4']);
  });
});
