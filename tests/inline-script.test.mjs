import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const page = readFileSync(new URL('../Programs/JS.html', import.meta.url), 'utf8');
test("inline script lesson provides one greeting target before its script", () => {
  assert.equal((page.match(/\bid="greeting"/g) ?? []).length, 1);
  assert.equal((page.match(/<h1\b/gi) ?? []).length, 1);
  assert.equal((page.match(/<script\b/gi) ?? []).length, 1);
  assert.match(page, /<h2 id="greeting">[^<]+<\/h2>[\s\S]*<script>/i);
});
test("inline script lesson assigns plain text to the existing greeting", () => {
  const script = /<script>([\s\S]*?)<\/script>/i.exec(page)?.[1];
  assert.equal(script?.trim(), [
    "const greeting = document.querySelector('#greeting');",
    "greeting.textContent = 'Hello from inline JavaScript!';",
  ].join('\n    '));
  assert.doesNotMatch(page, /document\.write\s*\(/);
});
test("inline script lesson has a readable fallback and index link", () => {
  assert.match(page, /<h2 id="greeting">JavaScript has not run yet\.<\/h2>/i);
  assert.match(page, /<a href="index\.html">Back to the practice index<\/a>/i);
});
