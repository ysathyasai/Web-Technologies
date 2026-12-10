import { deepEqual, equal, match } from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { runInNewContext } from "node:vm";

const html = readFileSync(new URL("../Programs/prompt_addition.html", import.meta.url), "utf8");
const script = html.match(/<script>([\s\S]*?)<\/script>/i)?.[1];

function createLesson() {
    let click;
    let queue = [];
    const status = { textContent: "Ready." };
    const text = { textContent: "—" };
    const number = { textContent: "—" };
    const button = { addEventListener(event, listener) {
        equal(event, "click");
        click = listener;
    }};
    const elements = new Map([["start-addition", button], ["addition-status", status],
        ["string-value", text], ["number-value", number]]);
    runInNewContext(script, {
        document: { getElementById: (id) => elements.get(id) },
        prompt: () => {
            if (queue.length === 0) throw new Error("Unexpected prompt");
            return queue.shift();
        },
    }, { timeout: 1000 });
    return (inputs) => {
        queue = [...inputs];
        runInNewContext("click()", { click }, { timeout: 1000 });
        equal(queue.length, 0);
        return [status.textContent, text.textContent, number.textContent];
    };
}

test("prompt addition starts only on user action and labels the two outputs", () => {
    match(html, /<button type="button" id="start-addition">/);
    match(html, /<dt>As text<\/dt>/);
    match(html, /<dt>As numbers<\/dt>/);
    equal(typeof createLesson(), "function");
});

test("prompt addition contrasts concatenation and numeric addition", () => {
    const run = createLesson();
    deepEqual(run(["2", "3"]), ["Both results use the same entries.", '"23"', "5"]);
    deepEqual(run([" -2.5 ", "0.5"]), ["Both results use the same entries.", '"-2.50.5"', "-2"]);
});

test("prompt addition stops when either prompt is canceled", () => {
    const run = createLesson();
    deepEqual(run([null]), ["Addition canceled.", "—", "—"]);
    deepEqual(run(["3", null]), ["Addition canceled.", "—", "—"]);
});

test("prompt addition rejects blank and invalid entries without treating them as zero", () => {
    const run = createLesson();
    for (const inputs of [[""], ["1", "   "], ["two"], ["0x10"], ["1e309"]]) {
        deepEqual(run(inputs), ["Enter a valid finite number.", "—", "—"]);
    }
    deepEqual(run(["0", "3"]), ["Both results use the same entries.", '"03"', "3"]);
});

test("prompt addition does not keep stale results after an overflow or canceled retry", () => {
    const run = createLesson();
    run(["1", "2"]);
    deepEqual(run(["1e308", "1e308"]), ["The sum is outside the supported number range.", "—", "—"]);
    deepEqual(run([null]), ["Addition canceled.", "—", "—"]);
    deepEqual(run(["1", "2"]), ["Both results use the same entries.", '"12"', "3"]);
});
