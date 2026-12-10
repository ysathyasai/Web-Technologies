import { equal, match } from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { runInNewContext } from "node:vm";

const html = readFileSync(new URL("../Programs/Calculator.html", import.meta.url), "utf8");
const script = html.match(/<script>([\s\S]*?)<\/script>/i)?.[1];

function createCalculator() {
    let submit;
    const first = { value: "" };
    const second = { value: "" };
    const operation = { value: "add" };
    const result = { textContent: "" };
    const form = { addEventListener(event, callback) {
        equal(event, "submit");
        submit = callback;
    }};
    const elements = new Map([
        ["calculator-form", form], ["first-number", first], ["second-number", second],
        ["operation", operation], ["calculator-result", result],
    ]);
    runInNewContext(script, { document: { getElementById: (id) => elements.get(id) } }, { timeout: 1000 });
    equal(typeof submit, "function");
    equal(result.textContent, "");

    return (a, b, choice) => {
        first.value = a;
        second.value = b;
        operation.value = choice;
        let prevented = false;
        submit({ preventDefault() { prevented = true; } });
        equal(prevented, true);
        return result.textContent;
    };
}

test("calculator labels both operands and reports the result in the page", () => {
    match(html, /<label for="first-number">/);
    match(html, /<label for="second-number">/);
    match(html, /<label for="operation">/);
    match(html, /<p id="calculator-result" role="status">/);
    equal(createCalculator()("2", "3", "add"), "Result: 5");
});

test("calculator handles all four operations with decimals and signs", () => {
    const run = createCalculator();
    equal(run("1.5", "2.25", "add"), "Result: 3.75");
    equal(run("-2", "0.5", "subtract"), "Result: -2.5");
    equal(run("-1.5", "-2", "multiply"), "Result: 3");
    equal(run("5", "2", "divide"), "Result: 2.5");
});

test("calculator distinguishes a missing operand from an explicit zero", () => {
    const run = createCalculator();
    equal(run("", "4", "add"), "Enter both numbers.");
    equal(run("5", "  ", "subtract"), "Enter both numbers.");
    equal(run("0", "4", "add"), "Result: 4");
});

test("calculator rejects zero divisors including negative zero", () => {
    const run = createCalculator();
    equal(run("7", "0", "divide"), "Cannot divide by zero.");
    equal(run("7", "-0", "divide"), "Cannot divide by zero.");
});

test("calculator explains invalid values and non-finite results", () => {
    const run = createCalculator();
    equal(run("abc", "3", "add"), "Enter valid finite numbers.");
    equal(run("1e309", "1", "add"), "Enter valid finite numbers.");
    equal(run("1e308", "10", "multiply"), "The result is outside the supported number range.");
});

test("calculator replaces an error with the next valid result", () => {
    const run = createCalculator();
    equal(run("4", "0", "divide"), "Cannot divide by zero.");
    equal(run("4", "2", "divide"), "Result: 2");
});
