import { describe, expect, it } from 'vitest';
import {
  add,
  div,
  equals,
  formatFraction,
  makeFraction,
  mul,
  neg,
  parseFraction,
  sub,
} from './fraction';

describe('makeFraction normalization', () => {
  it('reduces by gcd', () => {
    expect(makeFraction(2, 4)).toEqual({ num: 1, den: 2 });
    expect(makeFraction(6, -3)).toEqual({ num: -2, den: 1 });
  });

  it('normalizes zero to 0/1', () => {
    expect(makeFraction(0, 7)).toEqual({ num: 0, den: 1 });
    expect(makeFraction(0, -3)).toEqual({ num: 0, den: 1 });
  });

  it('keeps denominator positive', () => {
    expect(makeFraction(-1, -2)).toEqual({ num: 1, den: 2 });
    expect(makeFraction(1, -2)).toEqual({ num: -1, den: 2 });
  });

  it('throws on zero denominator', () => {
    expect(() => makeFraction(1, 0)).toThrow(RangeError);
  });
});

describe('parseFraction', () => {
  it('parses integers', () => {
    expect(parseFraction('3')).toEqual(makeFraction(3));
    expect(parseFraction('-12')).toEqual(makeFraction(-12));
    expect(parseFraction('+7')).toEqual(makeFraction(7));
  });

  it('parses fractions, allowing spaces around the slash', () => {
    expect(parseFraction('-3/4')).toEqual(makeFraction(-3, 4));
    expect(parseFraction(' 3 / 4 ')).toEqual(makeFraction(3, 4));
    expect(parseFraction('6/8')).toEqual(makeFraction(3, 4));
  });

  it('parses decimals exactly from the string', () => {
    expect(parseFraction('1.25')).toEqual(makeFraction(5, 4));
    expect(parseFraction('0.1')).toEqual(makeFraction(1, 10));
    expect(parseFraction('-0.5')).toEqual(makeFraction(-1, 2));
    expect(parseFraction('.5')).toEqual(makeFraction(1, 2));
    expect(parseFraction('2.')).toEqual(makeFraction(2));
  });

  it('rejects invalid input', () => {
    for (const bad of ['', ' ', 'abc', '1/0', '3/-4', '1e3', '1/2/3', '1.2.3', '--1', '/4', '3/']) {
      expect(parseFraction(bad), bad).toBeNull();
    }
  });
});

describe('formatFraction', () => {
  it('formats zero, integers, and fractions', () => {
    expect(formatFraction(makeFraction(0))).toBe('0');
    expect(formatFraction(makeFraction(4, 2))).toBe('2');
    expect(formatFraction(makeFraction(-7, 2))).toBe('-7/2');
    expect(formatFraction(makeFraction(7, 2))).toBe('7/2');
  });
});

describe('arithmetic', () => {
  const half = makeFraction(1, 2);
  const third = makeFraction(1, 3);

  it('adds and subtracts exactly', () => {
    expect(add(half, third)).toEqual(makeFraction(5, 6));
    expect(sub(half, third)).toEqual(makeFraction(1, 6));
    expect(sub(third, half)).toEqual(makeFraction(-1, 6));
  });

  it('multiplies with cross-reduction', () => {
    expect(mul(makeFraction(2, 3), makeFraction(3, 4))).toEqual(half);
    expect(mul(makeFraction(-2, 3), makeFraction(3, 4))).toEqual(makeFraction(-1, 2));
  });

  it('divides exactly and throws on zero divisor', () => {
    expect(div(makeFraction(3, 4), makeFraction(2, 5))).toEqual(makeFraction(15, 8));
    expect(() => div(half, makeFraction(0))).toThrow(RangeError);
  });

  it('negates and compares', () => {
    expect(neg(makeFraction(3, 4))).toEqual(makeFraction(-3, 4));
    expect(neg(makeFraction(-3, 4))).toEqual(makeFraction(3, 4));
    expect(equals(makeFraction(2, 4), half)).toBe(true);
    expect(equals(half, third)).toBe(false);
  });
});
