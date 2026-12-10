import { equal, match } from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { runInNewContext } from "node:vm";

const html = readFileSync(new URL("../Programs/submit_reset.html", import.meta.url), "utf8");
const script = html.match(/<script>([\s\S]*?)<\/script>/i)?.[1];

function createForm() {
    const listeners = new Map();
    const input = { value: "" };
    const feedback = { textContent: "The form is ready." };
    const form = { addEventListener(event, listener) { listeners.set(event, listener); } };
    const elements = new Map([["practice-form", form], ["practice-input", input], ["form-feedback", feedback]]);
    runInNewContext(script, { document: { getElementById: (id) => elements.get(id) } }, { timeout: 1000 });

    return {
        input,
        feedback,
        submit(value) {
            input.value = value;
            let prevented = false;
            listeners.get("submit")({ preventDefault() { prevented = true; } });
            equal(prevented, true);
            return feedback.textContent;
        },
        reset() {
            let prevented = false;
            listeners.get("reset")({ preventDefault() { prevented = true; } });
            equal(prevented, false);
            // Model the browser's reset after the event, not in the script.
            input.value = "";
            return feedback.textContent;
        },
    };
}

test("form events lesson provides one labeled form with submit and reset controls", () => {
    equal((html.match(/<form\b/g) ?? []).length, 1);
    match(html, /<label for="practice-input">/);
    match(html, /<button type="submit">Submit<\/button>/);
    match(html, /<button type="reset">Reset<\/button>/);
    match(html, /<p id="form-feedback" role="status">/);
});

test("form events lesson keeps sample input on the page when submitting", () => {
    const lesson = createForm();
    equal(lesson.submit("  hello  "), "Preview: hello");
    equal(lesson.input.value, "  hello  ");
    equal(lesson.submit("world"), "Preview: world");
});

test("form events lesson rejects a blank sample without navigating away", () => {
    const lesson = createForm();
    equal(lesson.submit("first"), "Preview: first");
    equal(lesson.submit("   "), "Enter a practice word first.");
});

test("form events lesson clears old feedback when the form is reset", () => {
    const lesson = createForm();
    equal(lesson.submit("sample"), "Preview: sample");
    equal(lesson.reset(), "Form reset.");
    equal(lesson.input.value, "");
    equal(lesson.submit("again"), "Preview: again");
});
