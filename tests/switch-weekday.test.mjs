import { deepEqual, equal, match } from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { runInNewContext } from "node:vm";

const html = readFileSync(new URL("../Programs/switch.html", import.meta.url), "utf8");
const script = html.match(/<script>([\s\S]*?)<\/script>/i)?.[1];

function createLesson() {
    let submit;
    const input = { value: "" };
    const result = { textContent: "" };
    const form = { addEventListener(event, listener) {
        equal(event, "submit");
        submit = listener;
    }};
    const elements = new Map([["day-form", form], ["day-number", input], ["day-result", result]]);
    runInNewContext(script, { document: { getElementById: (id) => elements.get(id) } }, { timeout: 1000 });
    equal(result.textContent, "");
    equal(typeof submit, "function");
    return (value) => {
        input.value = value;
        let prevented = false;
        submit({ preventDefault() { prevented = true; } });
        equal(prevented, true);
        return result.textContent;
    };
}

test("switch lesson has a labeled weekday form and a default branch", () => {
    match(html, /<label for="day-number">/);
    match(html, /<p id="day-result" role="status">/);
    match(script, /switch\s*\(/);
    match(script, /default:/);
});

test("switch lesson returns all seven weekdays in order", () => {
    const run = createLesson();
    deepEqual(["1", "2", "3", "4", "5", "6", "7"].map(run),
        ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]);
});

test("switch lesson sends blank, fractional and out-of-range values to the default", () => {
    const run = createLesson();
    for (const value of ["", " ", "0", "8", "-1", "2.5", "Friday"]) {
        equal(run(value), "Enter a whole number from 1 to 7.");
    }
});

test("switch lesson recovers after invalid input without reloading", () => {
    const run = createLesson();
    equal(run("8"), "Enter a whole number from 1 to 7.");
    equal(run(" 7 "), "Sunday");
});
