// Truncate Unicode labels at grapheme boundaries
// Run with Node.js 22+ using node graphemes.mjs
import assert from 'node:assert/strict';

const segmenter = new Intl.Segmenter('en', { granularity: 'grapheme' });

function shorten(text, limit) {
  if (!Number.isSafeInteger(limit) || limit < 0) throw new RangeError();
  if (!limit) return '';
  const parts = [];
  for (const { segment } of segmenter.segment(text)) {
    if (parts.length === limit) {
      parts.pop();
      return parts.join('') + '…';
    }
    parts.push(segment);
  }
  return parts.join('');
}

assert.equal(shorten('👩‍🚀abc', 2), '👩‍🚀…');
assert.equal(shorten('e\u0301xy', 2), 'e\u0301…');
assert.equal(shorten('🇨🇦!', 2), '🇨🇦!');
assert.equal(shorten('hello', 0), '');
assert.throws(() => shorten('x', -1), RangeError);
