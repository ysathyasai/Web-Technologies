import { equal, match } from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { runInNewContext } from "node:vm";

const html = readFileSync(new URL("../Programs/select_tab.html", import.meta.url), "utf8");
const script = html.match(/<script>([\s\S]*?)<\/script>/i)?.[1];

function render() {
    const options = [...html.matchAll(/<option value="([^"]*)">([^<]*)<\/option>/g)]
        .map(([, value, textContent]) => ({ value, textContent }));
    const result = { textContent: "" };
    let onChange;
    let onClear;
    const picker = {
        value: "",
        get selectedOptions() {
            return options.filter((option) => option.value === this.value);
        },
        addEventListener(event, listener) {
            equal(event, "change");
            onChange = listener;
        },
    };
    const clearButton = { addEventListener(event, listener) {
        equal(event, "click");
        onClear = listener;
    }};
    const elements = new Map([["lesson-select", picker], ["selection-result", result], ["clear-selection", clearButton]]);
    runInNewContext(script, { document: { getElementById: (id) => elements.get(id) } }, { timeout: 1000 });

    return {
        result,
        change(value) {
            picker.value = value;
            onChange();
            return result.textContent;
        },
        clear() {
            onClear();
            equal(picker.value, "");
            return result.textContent;
        },
    };
}

test("select lesson uses a labeled dropdown with a default status", () => {
    match(html, /<label for="lesson-select">/);
    match(html, /<select id="lesson-select">/);
    match(html, /<p id="selection-result" role="status">/);
    equal(render().result.textContent, "No lesson selected.");
});

test("select lesson distinguishes option labels from values", () => {
    const lesson = render();
    equal(lesson.change("html"), "Selected: HTML structure (value: html).");
    equal(lesson.change("javascript"), "Selected: JavaScript behavior (value: javascript).");
});

test("select lesson clears the selected value and restores the placeholder", () => {
    const lesson = render();
    lesson.change("css");
    equal(lesson.clear(), "No lesson selected.");
    equal(lesson.change(""), "No lesson selected.");
});

test("select lesson handles no matching option without keeping stale output", () => {
    const lesson = render();
    lesson.change("css");
    equal(lesson.change("missing"), "No lesson selected.");
});
