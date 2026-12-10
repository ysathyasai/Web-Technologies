import { equal, match } from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { runInNewContext } from "node:vm";

const url = new URL("../Programs/External_linking.html", import.meta.url);
const html = readFileSync(url, "utf8");
const script = readFileSync(new URL("linked-lesson.js", url), "utf8");
const css = readFileSync(new URL("linked-lesson.css", url), "utf8");

test("external assets lesson contains one HTML document", () => {
    for (const pattern of [/<!doctype html>/gi, /<html\b/gi, /<head\b/gi, /<body\b/gi, /<main\b/gi]) {
        equal((html.match(pattern) ?? []).length, 1);
    }
});

test("external assets lesson links one relative stylesheet and a deferred script", () => {
    match(html, /<link rel="stylesheet" href="linked-lesson\.css">/);
    match(html, /<script src="linked-lesson\.js" defer><\/script>/);
    equal((html.match(/<script\b/g) ?? []).length, 1);
    equal((html.match(/rel="stylesheet"/g) ?? []).length, 1);
    match(css, /\.preview\.is-highlighted\s*\{/);
});

test("external assets lesson toggles class, pressed state and text together", () => {
    let click;
    const classes = new Set();
    const preview = { classList: { toggle(name) {
        if (classes.delete(name)) return false;
        classes.add(name);
        return true;
    }}};
    const button = { pressed: "false", addEventListener(name, callback) {
        equal(name, "click");
        click = callback;
    }, setAttribute(name, value) {
        equal(name, "aria-pressed");
        this.pressed = value;
    }};
    const output = { textContent: "Highlight is off." };
    const elements = new Map([["linked-preview", preview], ["highlight-button", button], ["linked-status", output]]);
    runInNewContext(script, { document: { getElementById: (id) => elements.get(id) } }, { timeout: 1000 });
    equal(typeof click, "function");
    click();
    equal(classes.has("is-highlighted"), true);
    equal(button.pressed, "true");
    equal(output.textContent, "Highlight is on.");
    click();
    equal(classes.has("is-highlighted"), false);
    equal(button.pressed, "false");
    equal(output.textContent, "Highlight is off.");
});
