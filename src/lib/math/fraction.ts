/**
 * Exact rational numbers for the elimination stepper.
 *
 * A Fraction is always normalized: denominator > 0, numerator and
 * denominator coprime, and zero is exactly { num: 0, den: 1 }.
 * Values are JS numbers restricted to the safe-integer range; overflow
 * throws RangeError instead of silently losing precision.
 */

export interface Fraction {
  readonly num: number;
  readonly den: number;
}

export const ZERO: Fraction = Object.freeze({ num: 0, den: 1 });
export const ONE: Fraction = Object.freeze({ num: 1, den: 1 });

function gcd(a: number, b: number): number {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y !== 0) {
    const t = x % y;
    x = y;
    y = t;
  }
  return x;
}

function assertSafe(value: number): void {
  if (!Number.isSafeInteger(value)) {
    throw new RangeError('fraction value out of safe integer range');
  }
}

/** Build a normalized fraction. Throws RangeError on den = 0 or overflow. */
export function makeFraction(num: number, den = 1): Fraction {
  assertSafe(num);
  assertSafe(den);
  if (den === 0) throw new RangeError('denominator must not be zero');
  if (num === 0) return ZERO;
  let n = num;
  let d = den;
  if (d < 0) {
    n = -n;
    d = -d;
  }
  const g = gcd(n, d);
  const rn = n / g;
  const rd = d / g;
  assertSafe(rn);
  assertSafe(rd);
  return Object.freeze({ num: rn, den: rd });
}

const INTEGER_RE = /^[+-]?\d+$/;
const FRACTION_RE = /^([+-]?\d+)\s*\/\s*(\d+)$/;
const DECIMAL_RE = /^([+-]?)(?:(\d+)(?:\.(\d*))?|\.(\d+))$/;

/**
 * Parse an integer ("-12"), fraction ("-3/4", positive denominator only),
 * or decimal ("1.25", ".5") into an exact Fraction. Decimals are parsed
 * from the string (scaled by a power of 10), never via binary floats.
 * Returns null for anything else.
 */
export function parseFraction(input: string): Fraction | null {
  const s = input.trim();
  if (s === '') return null;

  const frac = FRACTION_RE.exec(s);
  if (frac) {
    const num = Number(frac[1]);
    const den = Number(frac[2]);
    if (!Number.isSafeInteger(num) || !Number.isSafeInteger(den) || den === 0) return null;
    try {
      return makeFraction(num, den);
    } catch {
      return null;
    }
  }

  const dec = DECIMAL_RE.exec(s);
  if (dec) {
    const sign = dec[1] === '-' ? -1 : 1;
    const intPart = dec[2] ?? '0';
    const fracPart = dec[3] ?? dec[4] ?? '';
    if (fracPart === '') {
      const num = sign * Number(intPart);
      if (!Number.isSafeInteger(num)) return null;
      return makeFraction(num);
    }
    const scale = 10 ** fracPart.length;
    const num = sign * Number(intPart + fracPart);
    if (!Number.isSafeInteger(num) || !Number.isSafeInteger(scale)) return null;
    try {
      return makeFraction(num, scale);
    } catch {
      return null;
    }
  }

  if (INTEGER_RE.test(s)) {
    const num = Number(s);
    if (!Number.isSafeInteger(num)) return null;
    return makeFraction(num);
  }

  return null;
}

export function formatFraction(f: Fraction): string {
  if (f.num === 0) return '0';
  if (f.den === 1) return String(f.num);
  return `${f.num}/${f.den}`;
}

export function isZero(f: Fraction): boolean {
  return f.num === 0;
}

export function equals(a: Fraction, b: Fraction): boolean {
  return a.num === b.num && a.den === b.den;
}

export function neg(f: Fraction): Fraction {
  return f.num === 0 ? ZERO : makeFraction(-f.num, f.den);
}

export function add(a: Fraction, b: Fraction): Fraction {
  return makeFraction(a.num * b.den + b.num * a.den, a.den * b.den);
}

export function sub(a: Fraction, b: Fraction): Fraction {
  return makeFraction(a.num * b.den - b.num * a.den, a.den * b.den);
}

export function mul(a: Fraction, b: Fraction): Fraction {
  if (a.num === 0 || b.num === 0) return ZERO;
  // Cross-reduce before multiplying to stay in safe-integer range longer.
  const g1 = gcd(a.num, b.den);
  const g2 = gcd(b.num, a.den);
  return makeFraction((a.num / g1) * (b.num / g2), (a.den / g2) * (b.den / g1));
}

export function div(a: Fraction, b: Fraction): Fraction {
  if (b.num === 0) throw new RangeError('division by zero fraction');
  return mul(a, makeFraction(b.den, b.num));
}
