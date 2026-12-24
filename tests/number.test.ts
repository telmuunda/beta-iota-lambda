import assert from 'node:assert/strict';
import { test } from 'node:test';
import { parseNumber } from '../src/lib/number.ts';

const reads = (raw: string, ...expected: number[]) =>
  test(`parseNumber(${JSON.stringify(raw)})`, () => assert.deepEqual(parseNumber(raw), expected));

reads('14.4', 14.4);
reads(' 14,4 ', 14.4);
reads('.5', 0.5);
reads('3.2e3', 3200);
reads('3.2*10^3', 3200);
reads('3,2 · 10³', 3200);
reads('2 × 10^-5', 2e-5);
reads('2×10⁻⁵', 2e-5);
reads('2,0х10^5', 2e5); // Cyrillic х
reads('10^5', 1e5);
reads('10⁵', 1e5);
reads('−4.9', -4.9);
reads('3 178', 3178);
// a comma is a decimal point or a thousands separator: keep both
reads('3,178', 3.178, 3178);
reads('1,234,567', 1234567);
reads('0,125', 0.125);
// not numbers
reads('');
reads('abc');
reads('5 m');
reads('1.2.3');
