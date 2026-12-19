// Verify a recursive Tower of Hanoi solver
// Run with Node.js 22+ using node hanoi.mjs
import assert from 'node:assert/strict';

function* moves(n, from, to, spare) {
  if (!n) return;
  yield* moves(n - 1, from, spare, to);
  yield [from, to];
  yield* moves(n - 1, spare, to, from);
}

for (let n = 0; n <= 10; n++) {
  const tower = Array.from({ length: n }, (_, i) => n - i);
  const pegs = [[...tower], [], []];
  let count = 0;
  for (const [from, to] of moves(n, 0, 2, 1)) {
    const disk = pegs[from].pop();
    assert.ok(disk < (pegs[to].at(-1) ?? Infinity));
    pegs[to].push(disk);
    count++;
  }
  assert.deepEqual(pegs, [[], [], tower]);
  assert.equal(count, 2 ** n - 1);
}
