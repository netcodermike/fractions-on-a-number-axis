import assert from 'node:assert/strict';
import { test } from 'node:test';
import { fraction, compare } from './app.mjs';

test('equivalent fractions reduce exactly and share a denominator', () => {
  assert.deepEqual(fraction(4, 6).reduced, [2, 3]);
  assert.deepEqual(compare(fraction(2, 3), fraction(4, 6)), { denominator: 6, converted: [4, 4], order: 0 });
});

test('negative and neighboring fractions compare by integer products', () => {
  assert.equal(compare(fraction(-5, 8), fraction(-2, 3)).order, 1);
  assert.deepEqual(compare(fraction(4, 7), fraction(5, 9)), { denominator: 63, converted: [36, 35], order: 1 });
});

test('zero reduces to zero over one', () => {
  assert.deepEqual(fraction(0, 10).reduced, [0, 1]);
});

test('requires a positive denominator and whole numerator', () => {
  assert.throws(() => fraction(3, 0), RangeError);
  assert.throws(() => fraction(.5, 1), RangeError);
});
