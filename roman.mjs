// Explore canonical Roman numeral formatting
// Run with Node.js 22+ using node roman.mjs
import assert from 'node:assert/strict';

function roman(n) {
  if (!Number.isInteger(n) || n < 1 || n > 3999) throw new RangeError();
  const digits = [
    [1000,'M'], [900,'CM'], [500,'D'], [400,'CD'], [100,'C'],
    [90,'XC'], [50,'L'], [40,'XL'], [10,'X'], [9,'IX'],
    [5,'V'], [4,'IV'], [1,'I'],
  ];
  let result = '';
  for (const [value, symbol] of digits) {
    result += symbol.repeat(Math.floor(n / value));
    n %= value;
  }
  return result;
}

assert.equal(roman(1994), 'MCMXCIV');
assert.equal(roman(444), 'CDXLIV');
assert.equal(roman(3999), 'MMMCMXCIX');
for (const n of [0, 4000, 1.5]) assert.throws(() => roman(n), RangeError);
