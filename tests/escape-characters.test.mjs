import { equal, match, ok } from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { Script } from "node:vm";

const html = readFileSync(new URL("../JavaScript-2.html", import.meta.url), "utf8");
const lesson = html.match(/<section id="escape-characters"[\s\S]*?<\/section>/)?.[0];

function sample(name) {
    ok(lesson);
    const source = lesson.match(new RegExp('<code id="' + name + '-source">([^<]+)</code>'))?.[1];
    const output = lesson.match(new RegExp('<pre><code id="' + name + '-output">([^<]+)</code></pre>'))?.[1];
    return [source, output];
}

test("escape lesson preserves the newline from JavaScript notation", () => {
    const [source, output] = sample("newline");
    match(source, /\\n/);
    equal(output, "Line 1\nLine 2");
    equal(JSON.parse(source), output);
});

test("escape lesson preserves the actual tab in preformatted output", () => {
    const [source, output] = sample("tab");
    match(source, /\\t/);
    equal(output, "A\tB");
    equal(JSON.parse(source), output);
});

test("escape lesson identifies invisible control characters without writing them into HTML", () => {
    ok(lesson);
    for (const code of ["U+0008", "U+000C", "U+000D", "U+000B", "U+0000"]) {
        ok(lesson.includes(code));
    }
    equal(/[\u0000\u0008\u000b\u000c\u000d]/.test(lesson), false);
});

test("escape lesson leaves the following master script parsable", () => {
    const rest = html.match(/<script>([\s\S]*?)<\/script>/i)?.[1];
    ok(rest);
    match(rest, /2\. String Methods/);
    ok(new Script(rest));
});
