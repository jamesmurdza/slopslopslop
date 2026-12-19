// Simulate a sparse Game of Life generation
// Run with Node.js 22+ using node life.mjs
import assert from 'node:assert/strict';

function step(cells) {
  const counts = new Map();
  for (const cell of cells) {
    const [x, y] = cell.split(',').map(Number);
    for (let dx = -1; dx <= 1; dx++) {
      for (let dy = -1; dy <= 1; dy++) {
        if (!dx && !dy) continue;
        const key = [x + dx, y + dy].join(',');
        counts.set(key, (counts.get(key) ?? 0) + 1);
      }
    }
  }
  const next = new Set();
  for (const [key, n] of counts) {
    if (n === 3 || (n === 2 && cells.has(key))) next.add(key);
  }
  return next;
}

const row = new Set(['-1,0', '0,0', '1,0']);
assert.deepEqual(step(row), new Set(['0,-1', '0,0', '0,1']));
assert.deepEqual(step(step(row)), row);
assert.equal(step(new Set(['0,0'])).size, 0);
