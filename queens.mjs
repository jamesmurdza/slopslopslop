// Count nonattacking queen placements by backtracking
// Run with Node.js 22+ using node queens.mjs
import assert from 'node:assert/strict';

function count(n) {
  const columns = new Set(), rising = new Set(), falling = new Set();
  function visit(row) {
    if (row === n) return 1;
    let total = 0;
    for (let col = 0; col < n; col++) {
      const a = row + col, b = row - col;
      if (columns.has(col) || rising.has(a) || falling.has(b)) continue;
      columns.add(col);
      rising.add(a);
      falling.add(b);
      total += visit(row + 1);
      columns.delete(col);
      rising.delete(a);
      falling.delete(b);
    }
    return total;
  }
  return visit(0);
}

assert.deepEqual([1,2,3,4,5,6,7,8].map(count), [1,0,0,2,10,4,40,92]);
