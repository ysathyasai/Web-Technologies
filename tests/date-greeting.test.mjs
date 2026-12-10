import { equal, match } from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { runInNewContext } from "node:vm";

const html = readFileSync(new URL("../Programs/Date_func.html", import.meta.url), "utf8");
const script = html.match(/<script>([\s\S]*?)<\/script>/i)?.[1];

function createLesson(at = [5, 3]) {
    let onInput;
    let onCurrentTime;
    const input = { value: "", addEventListener(event, callback) {
        equal(event, "input");
        onInput = callback;
    }};
    const button = { addEventListener(event, callback) {
        equal(event, "click");
        onCurrentTime = callback;
    }};
    const result = { textContent: "" };
    const elements = new Map([["greeting-time", input], ["use-current-time", button], ["greeting-result", result]]);

    class FixtureDate {
        getHours() { return at[0]; }
        getMinutes() { return at[1]; }
    }
    runInNewContext(script, { Date: FixtureDate, document: { getElementById: (id) => elements.get(id) } }, { timeout: 1000 });
    return {
        input,
        result,
        change(value) {
            input.value = value;
            onInput();
            return result.textContent;
        },
        restore(hour, minute) {
            at = [hour, minute];
            onCurrentTime();
            return result.textContent;
        },
    };
}

test("date lesson shows the device local time in the labeled control", () => {
    match(html, /<label for="greeting-time">/);
    match(html, /<p id="greeting-result" role="status">/);
    const lesson = createLesson();
    equal(lesson.input.value, "05:03");
    equal(lesson.result.textContent, "05:03: Good morning.");
});

test("date lesson handles each transition minute and midnight", () => {
    const lesson = createLesson();
    for (const [time, greeting] of [
        ["00:00", "Good night"], ["04:59", "Good night"],
        ["05:00", "Good morning"], ["11:59", "Good morning"],
        ["12:00", "Good afternoon"], ["16:59", "Good afternoon"],
        ["17:00", "Good evening"], ["20:59", "Good evening"],
        ["21:00", "Good night"], ["23:59", "Good night"],
    ]) {
        equal(lesson.change(time), time + ": " + greeting + ".");
    }
});

test("date lesson rejects missing and malformed times without stale feedback", () => {
    const lesson = createLesson();
    lesson.change("12:00");
    for (const time of ["", "24:00", "12:60", "lunch"]) {
        equal(lesson.change(time), "Choose a valid time.");
    }
});

test("date lesson restores a fresh local time after a manual change", () => {
    const lesson = createLesson([8, 4]);
    equal(lesson.change("21:00"), "21:00: Good night.");
    equal(lesson.restore(17, 9), "17:09: Good evening.");
    equal(lesson.input.value, "17:09");
});
