import {
  formatFraction,
  makeFraction,
  parseFraction,
  type Fraction,
} from '../../lib/math/fraction';
import {
  formatExpression,
  solveSteps,
  variableNames,
  type GaussStep,
} from '../../lib/math/gauss';

export interface GaussianPreset {
  id: string;
  label: string;
  rows: number[][];
}

export const GAUSSIAN_PRESETS: GaussianPreset[] = [
  {
    id: 'unique',
    label: 'Unique solution',
    rows: [
      [0, 2, 1, 7],
      [2, 1, 0, 4],
      [1, 1, 1, 6],
    ],
  },
  {
    id: 'none',
    label: 'No solution',
    rows: [
      [1, 1, 0, 1],
      [2, 2, 0, 3],
      [1, 0, 1, 2],
    ],
  },
  {
    id: 'infinite',
    label: 'Infinitely many solutions',
    rows: [
      [1, 1, -1, 1],
      [0, 1, -4, 2],
      [2, 0, 6, -2],
    ],
  },
];

let instanceCounter = 0;

function el<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  className?: string,
  text?: string,
): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function makeButton(
  label: string,
  className: string,
  onClick: () => void,
): HTMLButtonElement {
  const btn = el('button', className, label);
  btn.type = 'button';
  btn.addEventListener('click', onClick);
  return btn;
}

function makeSelect(
  id: string,
  label: string,
  values: number[],
  current: number,
  onChange: (value: number) => void,
): { field: HTMLLabelElement; select: HTMLSelectElement } {
  const wrap = el('label', 'gs-field');
  wrap.htmlFor = id;
  const caption = el('span', undefined, label);
  const select = el('select', 'gs-select');
  select.id = id;
  for (const v of values) {
    const opt = el('option', undefined, String(v));
    opt.value = String(v);
    opt.selected = v === current;
    select.appendChild(opt);
  }
  select.addEventListener('change', () => {
    const v = Number(select.value);
    if (Number.isInteger(v)) onChange(v);
  });
  wrap.appendChild(caption);
  wrap.appendChild(select);
  return { field: wrap, select };
}

function mountStepper(root: HTMLElement): void {
  instanceCounter += 1;
  const uid = `gs-${instanceCounter}`;

  let eqCount = 3;
  let varCount = 3;
  let values: string[][] = GAUSSIAN_PRESETS[0].rows.map((r) => r.map((n) => String(n)));
  let steps: GaussStep[] = [];
  let stepIndex = 0;

  root.textContent = '';
  const box = el('div', 'gs-root');
  box.appendChild(el('h3', 'gs-title', 'Try it yourself: Gauss-Jordan stepper'));
  box.appendChild(
    el(
      'p',
      'gs-intro',
      'Enter a system with 2-4 equations and 2-4 unknowns (integers, decimals, or fractions like -3/4), then step through the elimination.',
    ),
  );

  const editor = el('div', 'gs-editor');
  const presetBar = el('div', 'gs-presets');
  presetBar.setAttribute('role', 'group');
  presetBar.setAttribute('aria-label', 'Example systems');
  const presetButtons: HTMLButtonElement[] = [];
  for (const preset of GAUSSIAN_PRESETS) {
    const btn = makeButton(preset.label, 'gs-preset', () => {
      loadPreset(preset);
    });
    btn.setAttribute('aria-pressed', preset.id === GAUSSIAN_PRESETS[0].id ? 'true' : 'false');
    presetButtons.push(btn);
    presetBar.appendChild(btn);
  }
  editor.appendChild(presetBar);

  const dims = el('div', 'gs-dims');
  const eqField = makeSelect(`${uid}-eq`, 'Equations', [2, 3, 4], eqCount, (v) => {
    syncValuesFromInputs();
    resizeTo(v, varCount);
  });
  const varField = makeSelect(`${uid}-vars`, 'Unknowns', [2, 3, 4], varCount, (v) => {
    syncValuesFromInputs();
    resizeTo(eqCount, v);
  });
  const eqSelect = eqField.select;
  const varSelect = varField.select;
  dims.appendChild(eqField.field);
  dims.appendChild(varField.field);
  editor.appendChild(dims);

  const gridWrap = el('div', 'gs-scroll');
  editor.appendChild(gridWrap);

  const errorEl = el('p', 'gs-error');
  errorEl.setAttribute('role', 'alert');
  errorEl.hidden = true;
  editor.appendChild(errorEl);

  const startBtn = makeButton('Start elimination', 'gs-btn gs-btn-primary', () => {
    startElimination();
  });
  editor.appendChild(startBtn);
  box.appendChild(editor);

  const stepper = el('div', 'gs-stepper');
  stepper.hidden = true;
  const phaseEl = el('p', 'gs-phase');
  const matrixWrap = el('div', 'gs-scroll');
  const labelEl = el('p', 'gs-label');
  labelEl.setAttribute('aria-live', 'polite');
  const progressEl = el('p', 'gs-progress');
  const resultEl = el('div', 'gs-result');
  resultEl.hidden = true;
  const controls = el('div', 'gs-controls');
  const backBtn = makeButton('Back', 'gs-btn', () => {
    if (stepIndex > 0) {
      stepIndex -= 1;
      renderStep();
    }
  });
  const nextBtn = makeButton('Next', 'gs-btn gs-btn-primary', () => {
    if (stepIndex < steps.length - 1) {
      stepIndex += 1;
      renderStep();
    }
  });
  const restartBtn = makeButton('Restart', 'gs-btn', () => {
    stepIndex = 0;
    renderStep();
  });
  const editBtn = makeButton('Edit system', 'gs-btn', () => {
    stepper.hidden = true;
    editor.hidden = false;
  });
  controls.appendChild(backBtn);
  controls.appendChild(nextBtn);
  controls.appendChild(restartBtn);
  controls.appendChild(editBtn);
  stepper.appendChild(phaseEl);
  stepper.appendChild(matrixWrap);
  stepper.appendChild(labelEl);
  stepper.appendChild(progressEl);
  stepper.appendChild(resultEl);
  stepper.appendChild(controls);
  box.appendChild(stepper);
  root.appendChild(box);

  function syncValuesFromInputs(): void {
    const inputs = gridWrap.querySelectorAll<HTMLInputElement>('input.gs-input');
    inputs.forEach((input) => {
      const r = Number(input.dataset.row);
      const c = Number(input.dataset.col);
      if (values[r]) values[r][c] = input.value;
    });
  }

  function clearPresetActive(): void {
    presetButtons.forEach((b) => b.setAttribute('aria-pressed', 'false'));
  }

  function showError(message: string): void {
    errorEl.textContent = message;
    errorEl.hidden = false;
  }

  function hideError(): void {
    errorEl.hidden = true;
    errorEl.textContent = '';
  }

  function resizeTo(newEq: number, newVars: number): void {
    eqCount = newEq;
    varCount = newVars;
    eqSelect.value = String(eqCount);
    varSelect.value = String(varCount);
    const next: string[][] = [];
    for (let r = 0; r < eqCount; r++) {
      const row: string[] = [];
      for (let c = 0; c < varCount + 1; c++) {
        row.push(values[r]?.[c] ?? '');
      }
      next.push(row);
    }
    values = next;
    clearPresetActive();
    hideError();
    buildGrid();
  }

  function loadPreset(preset: GaussianPreset): void {
    values = preset.rows.map((r) => r.map((n) => String(n)));
    eqCount = preset.rows.length;
    varCount = preset.rows[0].length - 1;
    eqSelect.value = String(eqCount);
    varSelect.value = String(varCount);
    presetButtons.forEach((b, i) => {
      b.setAttribute('aria-pressed', GAUSSIAN_PRESETS[i].id === preset.id ? 'true' : 'false');
    });
    hideError();
    stepper.hidden = true;
    editor.hidden = false;
    buildGrid();
  }

  function buildGrid(): void {
    gridWrap.textContent = '';
    const names = variableNames(varCount);
    const table = el('table', 'gs-grid');
    const thead = el('thead');
    const headRow = el('tr');
    names.forEach((name) => {
      const th = el('th', undefined, name);
      th.scope = 'col';
      headRow.appendChild(th);
    });
    const rhsHead = el('th', 'gs-rhs-cell', 'RHS');
    rhsHead.scope = 'col';
    headRow.appendChild(rhsHead);
    thead.appendChild(headRow);
    table.appendChild(thead);

    const tbody = el('tbody');
    for (let r = 0; r < eqCount; r++) {
      const tr = el('tr');
      for (let c = 0; c < varCount + 1; c++) {
        const td = el('td', c === varCount ? 'gs-rhs-cell' : undefined);
        const input = el('input', 'gs-input');
        input.type = 'text';
        input.value = values[r]?.[c] ?? '';
        input.dataset.row = String(r);
        input.dataset.col = String(c);
        input.autocomplete = 'off';
        input.spellcheck = false;
        input.setAttribute(
          'aria-label',
          c === varCount
            ? `Row ${r + 1}, right-hand side`
            : `Row ${r + 1}, ${names[c]} coefficient`,
        );
        input.addEventListener('input', () => {
          values[r][c] = input.value;
          input.removeAttribute('aria-invalid');
          input.classList.remove('gs-input-invalid');
          clearPresetActive();
        });
        td.appendChild(input);
        tr.appendChild(td);
      }
      tbody.appendChild(tr);
    }
    table.appendChild(tbody);
    gridWrap.appendChild(table);
  }

  function startElimination(): void {
    syncValuesFromInputs();
    const parsed: Fraction[][] = [];
    const invalid: { row: number; col: number; input: HTMLInputElement }[] = [];
    const inputs = gridWrap.querySelectorAll<HTMLInputElement>('input.gs-input');
    const byKey = new Map<string, HTMLInputElement>();
    inputs.forEach((input) => byKey.set(`${input.dataset.row}:${input.dataset.col}`, input));

    for (let r = 0; r < eqCount; r++) {
      const row: Fraction[] = [];
      for (let c = 0; c < varCount + 1; c++) {
        const text = values[r]?.[c] ?? '';
        const value = parseFraction(text);
        const input = byKey.get(`${r}:${c}`);
        if (value === null) {
          if (input) invalid.push({ row: r, col: c, input });
          row.push(makeFraction(0));
        } else {
          row.push(value);
        }
      }
      parsed.push(row);
    }

    if (invalid.length > 0) {
      const names = variableNames(varCount);
      const where = invalid
        .map(({ row, col }) =>
          col === varCount
            ? `row ${row + 1} RHS`
            : `row ${row + 1} ${names[col]}`,
        )
        .join(', ');
      for (const { input } of invalid) {
        input.setAttribute('aria-invalid', 'true');
        input.classList.add('gs-input-invalid');
      }
      showError(`Enter an integer, decimal, or fraction like -3/4 in: ${where}.`);
      invalid[0].input.focus();
      return;
    }

    try {
      steps = solveSteps(parsed);
    } catch (err) {
      if (err instanceof RangeError) {
        showError('Those numbers are too large to keep exact - try smaller values.');
        return;
      }
      throw err;
    }

    hideError();
    stepIndex = 0;
    editor.hidden = true;
    stepper.hidden = false;
    renderStep();
  }

  function renderMatrix(step: GaussStep): void {
    matrixWrap.textContent = '';
    const names = variableNames(varCount);
    const table = el('table', 'gs-matrix');
    table.setAttribute('aria-label', step.label);
    const thead = el('thead');
    const headRow = el('tr');
    names.forEach((name) => {
      const th = el('th', undefined, name);
      th.scope = 'col';
      headRow.appendChild(th);
    });
    const rhsHead = el('th', 'gs-rhs-cell', 'RHS');
    rhsHead.scope = 'col';
    headRow.appendChild(rhsHead);
    thead.appendChild(headRow);
    table.appendChild(thead);

    const tbody = el('tbody');
    step.cells.forEach((row, r) => {
      const tr = el('tr', step.changedRows.includes(r) ? 'gs-changed' : undefined);
      row.forEach((cell, c) => {
        const isPivot =
          step.pivot !== undefined && step.pivot.row === r && step.pivot.col === c;
        const td = el(
          'td',
          [c === varCount ? 'gs-rhs-cell' : '', isPivot ? 'gs-pivot' : '']
            .filter(Boolean)
            .join(' '),
          formatFraction(cell),
        );
        tr.appendChild(td);
      });
      tbody.appendChild(tr);
    });
    table.appendChild(tbody);
    matrixWrap.appendChild(table);
  }

  function renderResult(step: GaussStep): void {
    resultEl.textContent = '';
    const result = step.result;
    if (!result) {
      resultEl.hidden = true;
      return;
    }
    const names = variableNames(varCount);
    resultEl.appendChild(
      el(
        'h4',
        'gs-result-title',
        result.kind === 'unique'
          ? 'Unique solution'
          : result.kind === 'none'
            ? 'No solution'
            : 'Infinitely many solutions - general solution',
      ),
    );
    if (result.kind === 'unique') {
      const list = el('ul', 'gs-result-list');
      result.values.forEach((value, i) => {
        list.appendChild(el('li', undefined, `${names[i]} = ${formatFraction(value)}`));
      });
      resultEl.appendChild(list);
    } else if (result.kind === 'none') {
      const badRow = step.cells.findIndex(
        (row) => row.slice(0, varCount).every((v) => v.num === 0) && row[varCount].num !== 0,
      );
      resultEl.appendChild(
        el(
          'p',
          undefined,
          badRow === -1
            ? 'The system is inconsistent.'
            : `Row ${badRow + 1} reduces to 0 = ${formatFraction(step.cells[badRow][varCount])}, which no values can satisfy. The system is inconsistent.`,
        ),
      );
    } else {
      const list = el('ul', 'gs-result-list');
      result.expressions.forEach((expr, i) => {
        list.appendChild(el('li', undefined, `${names[i]} = ${formatExpression(expr)}`));
      });
      resultEl.appendChild(list);
    }
    resultEl.hidden = false;
  }

  function renderStep(): void {
    const step = steps[stepIndex];
    if (!step) return;
    phaseEl.textContent =
      step.phase === 'start'
        ? 'Original system'
        : step.phase === 'forward'
          ? 'Forward phase - eliminating below each pivot'
          : step.phase === 'backward'
            ? 'Backward phase - eliminating above the pivots'
            : 'Reduced row echelon form';
    renderMatrix(step);
    labelEl.textContent = step.label;
    progressEl.textContent = `Step ${stepIndex + 1} of ${steps.length}`;
    backBtn.disabled = stepIndex === 0;
    nextBtn.disabled = stepIndex === steps.length - 1;
    renderResult(step);
  }

  buildGrid();
}

export function mountGaussianSteppers(doc: Document = document): void {
  doc.querySelectorAll<HTMLElement>('[data-gaussian-stepper]').forEach((node) => {
    if (node.dataset.gsMounted === 'true') return;
    node.dataset.gsMounted = 'true';
    mountStepper(node);
  });
}
