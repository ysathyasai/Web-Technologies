import { equal, match } from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { runInNewContext } from "node:vm";

const html = readFileSync(new URL("../Programs/age_to_vote.html", import.meta.url), "utf8");
const script = html.match(/<script>([\s\S]*?)<\/script>/i)?.[1];

function createLesson() {
    let submit;
    const input = { value: "" };
    const result = { textContent: "" };
    const form = { addEventListener(event, listener) {
        equal(event, "submit");
        submit = listener;
    }};
    const elements = new Map([["age-form", form], ["qualifying-age", input], ["age-result", result]]);
    runInNewContext(script, { document: { getElementById: (id) => elements.get(id) } }, { timeout: 1000 });
    return (value) => {
        input.value = value;
        let prevented = false;
        submit({ preventDefault() { prevented = true; } });
        equal(prevented, true);
        return result.textContent;
    };
}

test("age lesson is scoped to completed years on the qualifying date", () => {
    match(html, /<label for="qualifying-age">Completed years on the qualifying date:/);
    match(html, /not determine\s+full eligibility/);
    match(html, /https:\/\/www\.eci\.gov\.in\/faq\/en\/how-to-register/);
    match(html, /<output id="age-result" for="qualifying-age" role="status">/);
});

test("age lesson treats eighteen as meeting the age condition only", () => {
    const run = createLesson();
    const qualifies = "Meets the age requirement in this example. Check the other registration requirements.";
    equal(run("17"), "Below the 18-year age threshold in this example.");
    equal(run("18"), qualifies);
    equal(run("19"), qualifies);
    equal(run("0"), "Below the 18-year age threshold in this example.");
    equal(run("130"), qualifies);
});

test("age lesson rejects blank, fractional and unreasonable sample ages", () => {
    const run = createLesson();
    for (const value of ["", " ", "17.5", "-1", "131", "1e2", "eighteen"]) {
        equal(run(value), "Enter a whole number from 0 to 130.");
    }
});

test("age lesson refreshes the result without navigating or submitting data", () => {
    const run = createLesson();
    equal(run("18"), "Meets the age requirement in this example. Check the other registration requirements.");
    equal(run(""), "Enter a whole number from 0 to 130.");
    equal(run("17"), "Below the 18-year age threshold in this example.");
});
