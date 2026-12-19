// Demonstrate least recently used eviction with Map
// Run with Node.js 22+ using node cache.mjs
import assert from 'node:assert/strict';

function cache(capacity) {
  if (!Number.isSafeInteger(capacity) || capacity < 1) throw new RangeError();
  const items = new Map();
  function put(key, value) {
    items.delete(key);
    items.set(key, value);
    if (items.size > capacity) items.delete(items.keys().next().value);
  }
  return {
    put,
    has: key => items.has(key),
    get(key) {
      const value = items.get(key);
      if (items.has(key)) put(key, value);
      return value;
    },
  };
}

const c = cache(2);
c.put('a', undefined);
c.put('b', 2);
c.get('a');
c.put('c', 3);
assert.ok(c.has('a') && !c.has('b'));
c.put('a', 4);
c.put('d', 5);
assert.equal(c.get('a'), 4);
assert.ok(!c.has('c'));
assert.throws(() => cache(0), RangeError);
