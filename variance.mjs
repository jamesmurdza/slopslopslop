// Compute sample variance in one pass
// Run with Node.js 22+ using node variance.mjs
import assert from 'node:assert/strict';

function variance(values) {
  let n = 0, mean = 0, sum = 0;
  for (const x of values) {
    if (!Number.isFinite(x)) throw new TypeError();
    const delta = x - mean;
    mean += delta / ++n;
    // Welford update uses the old and new means.
    sum += delta * (x - mean);
  }
  return n < 2 ? undefined : sum / (n - 1);
}

assert.equal(variance([1, 2, 3]), 1);
assert.equal(variance([1, 2, 3].map(x => 1e12 + x)), 1);
assert.equal(variance([7, 7]), 0);
assert.equal(variance([7]), undefined);
assert.throws(() => variance([1, NaN]), TypeError);
