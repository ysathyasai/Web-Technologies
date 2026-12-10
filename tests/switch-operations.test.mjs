import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { describeOperation } from '../Programs/switch-operations.js';
const page = readFileSync(new URL('../Programs/operators_switch.html', import.meta.url), 'utf8');
test("operator switch lesson waits for a button click and exposes a status result", () => {
  assert.match(page, /<button id="choose-operator" type="button">/i);
  assert.match(page, /<p id="operation-result" role="status">/i);
  assert.match(page, /addEventListener\('click', \(\) => \{\s*result\.textContent = describeOperation\(window\.prompt\(/);
  assert.equal((page.match(/window\.prompt\(/g) ?? []).length, 1);
});
test("operator switch lesson returns the result of every arithmetic case", () => {
  assert.deepEqual(['+', '-', '*', '/'].map(describeOperation), ['12 + 4 = 16','12 − 4 = 8','12 × 4 = 48','12 ÷ 4 = 3']);
});
test("operator switch lesson distinguishes cancellation from the default case", () => {
  assert.equal(describeOperation(null), 'No operator chosen.');
  for (const input of ['', '  ', '%', '++']) assert.equal(describeOperation(input), 'Choose one of +, -, * or /.');
});
test("operator switch lesson can be used again after an invalid symbol", () => {
  assert.equal(describeOperation('?'), 'Choose one of +, -, * or /.');
  assert.equal(describeOperation(' / '), '12 ÷ 4 = 3');
});
