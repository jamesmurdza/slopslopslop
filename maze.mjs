// Find shortest paths through ASCII mazes
// Run with Node.js 22+ using node maze.mjs
import assert from 'node:assert/strict';

function path(grid, start, goal) {
  const queue = [start];
  const parent = new Map([[String(start), null]]);
  for (const point of queue) {
    if (String(point) === String(goal)) {
      const route = [];
      for (let p = point; p; p = parent.get(String(p))) route.push(p);
      return route.reverse();
    }
    const [r, c] = point;
    for (const next of [[r-1,c], [r+1,c], [r,c-1], [r,c+1]]) {
      const [y, x] = next;
      if (grid[y]?.[x] !== '.' || parent.has(String(next))) continue;
      parent.set(String(next), point);
      queue.push(next);
    }
  }
  return null;
}

const grid = ['.#.', '...', '...'];
assert.deepEqual(path(grid, [0,0], [0,2]), [[0,0],[1,0],[1,1],[1,2],[0,2]]);
assert.equal(path(['.#.'], [0,0], [0,2]), null);
assert.deepEqual(path(['.'], [0,0], [0,0]), [[0,0]]);
