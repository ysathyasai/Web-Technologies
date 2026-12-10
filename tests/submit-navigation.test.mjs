import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
const programs = new URL('../Programs/', import.meta.url);
const page = readFileSync(new URL('Submit_button.html', programs), 'utf8');
const entries = readdirSync(programs);
test("submit lesson uses a native GET form without fields", () => {
  const form = /<form\b([^>]*)>([\s\S]*?)<\/form>/i.exec(page);
  assert.equal((page.match(/<form\b/gi) ?? []).length, 1);
  assert.match(form[1], /\bmethod="get"/);
  assert.match(form[2], /^\s*<button type="submit">Open the hello page<\/button>\s*$/);
  assert.doesNotMatch(page, /<script\b|\bonunload=|\blogin\b/i);
});
test("submit lesson action resolves with the exact tracked filename", () => {
  const action = /<form\b[^>]*\baction="([^"]+)"/.exec(page)?.[1];
  assert.equal(action, 'HellO.html');
  assert.ok(entries.includes(action));
  assert.match(readFileSync(new URL(action, programs), 'utf8'), /<title>HellO<\/title>/);
});
test("submit lesson links back to the practice index", () => {
  assert.match(page, /<a href="index\.html">Back to the practice index<\/a>/);
  assert.ok(entries.includes('index.html'));
});
