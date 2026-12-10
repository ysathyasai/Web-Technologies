import { deepEqual, equal, match } from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { runInNewContext } from "node:vm";

const html = readFileSync(new URL("../Programs/arrays.html", import.meta.url), "utf8");
const script = html.match(/<script>([\s\S]*?)<\/script>/i)?.[1];

function render() {
    function node(tag) {
        return { tag, children: [], textContent: "", append(child) { this.children.push(child); } };
    }
    const body = node("tbody");
    runInNewContext(script, {
        document: {
            getElementById: (id) => {
                equal(id, "array-steps");
                return body;
            },
            createElement: node,
        },
    }, { timeout: 1000 });
    return new Map(body.children.map((row) => {
        equal(row.tag, "tr");
        equal(row.children.length, 3);
        const [op, value, state] = row.children.map((cell) => cell.textContent);
        return [op, [JSON.parse(value), JSON.parse(state)]];
    }));
}

test("array lesson presents methods in a table without modal alerts", () => {
    match(html, /<caption>Array operations, in order<\/caption>/);
    equal(render().size, 11);
});

test("array lesson contrasts lexical sorting on a copy with numeric sorting", () => {
    const rows = render();
    deepEqual(rows.get("[...values].sort()"), [[10, 100, 2, 40, 50], [50, 40, 100, 2, 10]]);
    deepEqual(rows.get("sort((a, b) => a - b)"), [[2, 10, 40, 50, 100], [2, 10, 40, 50, 100]]);
});

test("array lesson distinguishes push and pop returns from the array contents", () => {
    const rows = render();
    deepEqual(rows.get("length"), [5, [10, 2, 100, 40, 50]]);
    deepEqual(rows.get("push(60)"), [6, [10, 2, 100, 40, 50, 60]]);
    deepEqual(rows.get("pop()"), [60, [10, 2, 100, 40, 50]]);
});

test("array lesson shows slice and lookup operations do not mutate the array", () => {
    const rows = render();
    deepEqual(rows.get("indexOf(50)"), [3, [2, 10, 40, 50, 100]]);
    deepEqual(rows.get("includes(30)"), [false, [2, 10, 40, 50, 100]]);
    deepEqual(rows.get("slice(1, 3)"), [[10, 40], [2, 10, 40, 50, 100]]);
});

test("array lesson shows shift and unshift returns and mutation", () => {
    const rows = render();
    deepEqual(rows.get("shift()"), [2, [10, 40, 50, 100]]);
    deepEqual(rows.get("unshift(30)"), [5, [30, 10, 40, 50, 100]]);
});
