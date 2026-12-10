import { deepEqual, equal, match } from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { runInNewContext } from "node:vm";

const html = readFileSync(new URL("../Programs/for.html", import.meta.url), "utf8");
const script = html.match(/<script>([\s\S]*?)<\/script>/i)?.[1];

function createLesson() {
    let submit;
    const input = { value: "" };
    const result = { textContent: "" };
    const form = { addEventListener(event, listener) {
        equal(event, "submit");
        submit = listener;
    }};
    const elements = new Map([["multiples-form", form], ["multiples-limit", input], ["multiples-result", result]]);
    runInNewContext(script, { document: { getElementById: (id) => elements.get(id) } }, { timeout: 1000 });

    return (value) => {
        input.value = value;
        let prevented = false;
        runInNewContext("submit(event)", { submit, event: { preventDefault() { prevented = true; } } }, { timeout: 1000 });
        equal(prevented, true);
        return result.textContent;
    };
}

test("for lesson has a labeled upper limit and a visible result", () => {
    match(html, /<label for="multiples-limit">/);
    match(html, /<output id="multiples-result" for="multiples-limit" role="status">/);
    match(script, /for\s*\(/);
    equal(createLesson()("100"), "15, 30, 45, 60, 75, 90");
});

test("for lesson excludes zero and includes a matching upper endpoint", () => {
    const run = createLesson();
    equal(run("1"), "No positive common multiples in this range.");
    equal(run("14"), "No positive common multiples in this range.");
    equal(run("15"), "15");
    equal(run("30"), "15, 30");
});

test("for lesson returns all twenty ordered multiples at the upper bound", () => {
    deepEqual(createLesson()("300").split(", ").map(Number), Array.from({ length: 20 }, (_, i) => 15 * (i + 1)));
});

test("for lesson rejects invalid limits without keeping prior output", () => {
    const run = createLesson();
    equal(run("45"), "15, 30, 45");
    for (const value of ["", "0", "-1", "15.5", "301", "1e2", "abc"]) {
        equal(run(value), "Enter a whole number from 1 to 300.");
    }
    equal(run(" 15 "), "15");
});
