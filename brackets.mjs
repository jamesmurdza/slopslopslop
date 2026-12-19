// Locate mismatched delimiters in bracket sequences
// Run with Node.js 22+ using node brackets.mjs
import assert from 'node:assert/strict';

// Input is plain text, with no string or comment syntax.
function mismatch(text) {
  const pairs = { '(': ')', '[': ']', '{': '}' };
  const stack = [];
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (pairs[ch]) stack.push(i);
    else if (')]}'.includes(ch)) {
      const start = stack.pop();
      if (start === undefined || pairs[text[start]] !== ch) return i;
    }
  }
  return stack.at(-1) ?? -1;
}

assert.equal(mismatch('{a[(b)]}'), -1);
assert.equal(mismatch('([)]'), 2);
assert.equal(mismatch(']'), 0);
assert.equal(mismatch('a{['), 2);
assert.equal(mismatch('('), 0);
