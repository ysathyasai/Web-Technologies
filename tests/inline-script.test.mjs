import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
const page = readFileSync(new URL('../Programs/JS.html', import.meta.url), 'utf8');
test("inline script lesson provides one greeting target before its script", () => {
  assert.equal((page.match(/\bid="greeting"/g) ?? []).length, 1);
  assert.equal((page.match(/<h1\b/g) ?? []).length, 1);
  assert.equal((page.match(/<script\b/g) ?? []).length, 1);
  assert.match(page, /<h2 id="greeting">[^<]+<\/h2>[\s\S]*<script>/);
});
test("inline script lesson updates the existing greeting without creating headings", () => {
  const heading = { textContent: 'JavaScript has not run yet.' };
  const document = { querySelector(selector) {
    assert.equal(selector, '#greeting');
    return heading;
  } };
  runInNewContext(/<script>([\s\S]*?)<\/script>/.exec(page)[1], { document });
  assert.equal(heading.textContent, 'Hello from inline JavaScript!');
  assert.doesNotMatch(page, /document\.write\s*\(/);
});
test("inline script lesson has a readable fallback and index link", () => {
  assert.match(page, /<h2 id="greeting">JavaScript has not run yet\.<\/h2>/);
  assert.match(page, /<a href="index\.html">Back to the practice index<\/a>/);
});
