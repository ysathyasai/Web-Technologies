import { equal, match } from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { runInNewContext } from "node:vm";

const html = readFileSync(new URL("../Programs/even_odd.html", import.meta.url), "utf8");
const script = html.match(/<script>([\s\S]*?)<\/script>/i)?.[1];

function createLesson() {
    let submit;
    const input = { value: "" };
    const output = { textContent: "" };
    const form = { addEventListener(event, callback) {
        equal(event, "submit");
        submit = callback;
    }};
    const elements = new Map([["parity-form", form], ["parity-input", input], ["parity-result", output]]);
    runInNewContext(script, { document: { getElementById: (id) => elements.get(id) } }, { timeout: 1000 });
    equal(typeof submit, "function");
    equal(output.textContent, "");

    return (value) => {
        input.value = value;
        let prevented = false;
        submit({ preventDefault() { prevented = true; } });
        equal(prevented, true);
        return output.textContent;
    };
}

test("parity lesson presents a labeled form and a status result", () => {
    match(html, /<label for="parity-input">/);
    match(html, /<p id="parity-result" role="status">/);
    equal(createLesson()("12"), "Even.");
});

test("parity lesson classifies positive, negative and zero integers", () => {
    const check = createLesson();
    for (const value of ["0", "-0", "14", "-14", " +6 "]) {
        equal(check(value), "Even.");
    }
    for (const value of ["1", "-1", "-19", "+23"]) {
        equal(check(value), "Odd.");
    }
});

test("parity lesson rejects empty, fractional and non-decimal input", () => {
    const check = createLesson();
    for (const value of ["", "  ", "2.5", "1e2", "0x10", "abc"]) {
        equal(check(value), "Enter an integer written as digits.");
    }
});

test("parity lesson rejects integers JavaScript cannot represent exactly", () => {
    const check = createLesson();
    equal(check("9007199254740991"), "Odd.");
    for (const value of ["9007199254740992", "-9007199254740992"]) {
        equal(check(value), "Enter an integer within JavaScript's safe integer range.");
    }
});

test("parity lesson updates without reloading on a second submission", () => {
    const check = createLesson();
    equal(check("-3"), "Odd.");
    equal(check("18"), "Even.");
});
