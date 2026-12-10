import { deepEqual, equal, match } from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { runInNewContext } from "node:vm";

const html = readFileSync(new URL("../Programs/prime.html", import.meta.url), "utf8");
const script = html.match(/<script>([\s\S]*?)<\/script>/i)?.[1];

function check(inputs) {
    const pending = [...inputs];
    const result = { textContent: "" };
    let click;
    const button = { addEventListener(event, handler) {
        equal(event, "click");
        click = handler;
    }};
    runInNewContext(script, {
        document: { getElementById: (id) => {
            if (id === "check-prime") return button;
            if (id === "prime-result") return result;
            throw new Error("Unexpected element: " + id);
        }},
        prompt: () => {
            if (pending.length === 0) throw new Error("Unexpected extra prompt");
            return pending.shift();
        },
    }, { timeout: 1000 });

    equal(typeof click, "function");
    const results = inputs.map(() => {
        runInNewContext("click()", { click }, { timeout: 1000 });
        return result.textContent;
    });
    equal(pending.length, 0);
    return results;
}

test("prime demo does not prompt at load and exposes a visible result", () => {
    match(html, /<p id="prime-result" role="status"><\/p>/);
    deepEqual(check([]), []);
});

test("prime demo distinguishes primes from composites including squares", () => {
    deepEqual(check(["2", "17", "49", "100", "2147483647"]),
        ["Prime.", "Prime.", "Composite.", "Composite.", "Prime."]);
});

test("prime demo does not label numbers below two as prime", () => {
    deepEqual(check(["0", "1", "-7"]), Array(3).fill("Neither prime nor composite."));
});

test("prime demo rejects fractions, text, and unsafe integers", () => {
    deepEqual(check(["2.5", "abc", "9007199254740992"]),
        Array(3).fill("Enter a whole number within JavaScript's safe integer range."));
});

test("prime demo handles canceled or blank prompts and supports repeated checks", () => {
    deepEqual(check([null, "  ", "3", "9"]), ["No number entered.", "No number entered.", "Prime.", "Composite."]);
});
