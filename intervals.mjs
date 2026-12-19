// Merge overlapping time windows without mutating inputs
// Run with Node.js 22+ using node intervals.mjs
import assert from 'node:assert/strict';

// Windows are finite [start, end] pairs in the same time unit.
function merge(windows) {
  const result = [];
  for (const [start, end] of windows.toSorted((a, b) => a[0] - b[0])) {
    if (!Number.isFinite(start) || !Number.isFinite(end) || start > end) {
      throw new RangeError('Invalid window');
    }
    const last = result.at(-1);
    if (!last || start > last[1]) result.push([start, end]);
    else last[1] = Math.max(last[1], end);
  }
  return result;
}

const input = [[8,10], [1,5], [2,3], [5,6]];
const before = structuredClone(input);
assert.deepEqual(merge(input), [[1,6], [8,10]]);
assert.deepEqual(input, before);
assert.deepEqual(merge([]), []);
assert.throws(() => merge([[5,4]]), RangeError);
