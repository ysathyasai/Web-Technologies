import { deepEqual, equal, match } from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { runInNewContext } from "node:vm";

const html = readFileSync(new URL("../Programs/while.html", import.meta.url), "utf8");
const script = html.match(/<script>([\s\S]*?)<\/script>/i)?.[1];

function createLesson() {
    let submit;
    const input = { value: "" };
    const result = { textContent: "" };
    const form = { addEventListener(event, listener) {
        equal(event, "submit");
        submit = listener;
    }};
    const elements = new Map([["countdown-form", form], ["count-start", input], ["countdown-result", result]]);
    runInNewContext(script, { document: { getElementById: (id) => elements.get(id) } }, { timeout: 1000 });
    return (value) => {
        input.value = value;
        let prevented = false;
        runInNewContext("submit(event)", { submit, event: { preventDefault() { prevented = true; } } }, { timeout: 1000 });
        equal(prevented, true);
        return result.textContent;
    };
}

test("while lesson displays a labeled countdown form", () => {
    match(html, /<label for="count-start">/);
    match(html, /<output id="countdown-result" for="count-start" role="status">/);
    match(script, /while\s*\(/);
    equal(createLesson()("5"), "5, 4, 3, 2, 1");
});

test("while lesson stops exactly at one for both permitted bounds", () => {
    const run = createLesson();
    equal(run("1"), "1");
    const values = run("100").split(", ").map(Number);
    deepEqual(values, Array.from({ length: 100 }, (_, i) => 100 - i));
});

test("while lesson rejects blanks, fractions and out-of-range input", () => {
    const run = createLesson();
    for (const value of ["", " ", "0", "-2", "101", "2.5", "1e2", "hello"]) {
        equal(run(value), "Enter a whole number from 1 to 100.");
    }
});

test("while lesson replaces the result on a later submission", () => {
    const run = createLesson();
    equal(run("3"), "3, 2, 1");
    equal(run("0"), "Enter a whole number from 1 to 100.");
    equal(run("2"), "2, 1");
});
