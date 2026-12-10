import { equal, match } from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { runInNewContext } from "node:vm";

const html = readFileSync(new URL("../Programs/palindrome.html", import.meta.url), "utf8");
const script = html.match(/<script>([\s\S]*?)<\/script>/i)?.[1];

function createLesson() {
    let submit;
    const input = { value: "" };
    const result = { textContent: "" };
    const form = { addEventListener(event, callback) {
        equal(event, "submit");
        submit = callback;
    }};
    const elements = new Map([["palindrome-form", form], ["palindrome-input", input], ["palindrome-result", result]]);
    runInNewContext(script, { document: { getElementById: (id) => elements.get(id) } }, { timeout: 1000 });
    equal(typeof submit, "function");
    equal(result.textContent, "");

    return (value) => {
        input.value = value;
        let prevented = false;
        submit({ preventDefault() { prevented = true; } });
        equal(prevented, true);
        return result.textContent;
    };
}

test("palindrome lesson associates the form label and announces results", () => {
    match(html, /<label for="palindrome-input">/);
    match(html, /<p id="palindrome-result" role="status">/);
    equal(createLesson()("racecar"), "Palindrome.");
});

test("palindrome lesson ignores case, spaces and punctuation", () => {
    equal(createLesson()("A man, a plan, a canal: Panama!"), "Palindrome.");
});

test("palindrome lesson rejects a word that reads differently backward", () => {
    equal(createLesson()("hello"), "Not a palindrome.");
});

test("palindrome lesson treats blank or punctuation-only input as empty", () => {
    const check = createLesson();
    for (const value of ["", "   ", "-!?."]) {
        equal(check(value), "Enter at least one letter or number.");
    }
});

test("palindrome lesson preserves accents, grapheme clusters and digits", () => {
    const check = createLesson();
    equal(check("éte\u0301"), "Palindrome.");
    equal(check("కనక"), "Palindrome.");
    equal(check("కాక"), "Not a palindrome.");
    equal(check("12 21"), "Palindrome.");
});

test("palindrome lesson updates the result on repeated submissions", () => {
    const check = createLesson();
    equal(check("abc"), "Not a palindrome.");
    equal(check("abba"), "Palindrome.");
});
