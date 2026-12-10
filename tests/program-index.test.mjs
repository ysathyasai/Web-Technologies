import { deepEqual, equal, match, ok } from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import test from "node:test";

const indexUrl = new URL("../Programs/index.html", import.meta.url);
const masterUrl = new URL("../index.html", import.meta.url);
const readmeUrl = new URL("../README.md", import.meta.url);
const catalog = readFileSync(indexUrl, "utf8");
const master = readFileSync(masterUrl, "utf8");
const readme = readFileSync(readmeUrl, "utf8");
const links = [...catalog.matchAll(/<a href="([^"]+)">([^<]+)<\/a>/gi)];
const groups = [
    [
        "Numbers and decisions",
        [
            "prime.html",
            "even_odd.html",
            "Calculator.html",
            "switch.html",
            "operators_switch.html",
            "age_to_vote.html"
        ]
    ],
    [
        "Loops",
        [
            "for.html",
            "while.html"
        ]
    ],
    [
        "Text, arrays and time",
        [
            "palindrome.html",
            "arrays.html",
            "Date_func.html",
            "prompt_addition.html",
            "../JavaScript-2.html#escape-characters"
        ]
    ],
    [
        "Forms and controls",
        [
            "select_tab.html",
            "submit_reset.html",
            "Submit_button.html"
        ]
    ],
    [
        "Scripts and styles",
        [
            "JS.html",
            "External_linking.html"
        ]
    ]
];

test("program index lists eighteen static lessons grouped by topic", () => {
    match(catalog, /<h1>Web Technologies Practice Programs<\/h1>/i);
    const actual = [...catalog.matchAll(/<h2>([^<]+)<\/h2>\s*<ul>([\s\S]*?)<\/ul>/gi)]
        .map(([, heading, content]) => [heading, [...content.matchAll(/href="([^"]+)"/g)].map(([, href]) => href)]);
    deepEqual(actual, groups);
    equal(links.length, 19);
});

test("program index checks exact filenames and the escape section anchor", () => {
    for (const [, location, label] of links) {
        if (location === "../index.html") continue;
        const [path, fragment] = location.split("#");
        if (path.startsWith("../")) {
            equal(path, "../JavaScript-2.html");
            equal(fragment, "escape-characters");
        } else {
            match(path, /^[A-Za-z_]+\.html$/);
            equal(fragment, undefined);
        }
        const target = new URL(path, indexUrl);
        const directory = new URL(".", target);
        ok(readdirSync(directory).includes(path.split("/").at(-1)), "Case-exact file: " + path);
        ok(label.trim().length > 4);
        const source = readFileSync(target, "utf8");
        match(source, /<!DOCTYPE html>/i);
        match(source, /<title>[^<]+<\/title>/i);
        if (fragment) match(source, /<section id="escape-characters"(?:\s|>)/i);
    }
});

test("program index links back to the HTML master page", () => {
    const back = links.find(([, href]) => href === "../index.html");
    ok(back);
    equal(new URL(back[1], indexUrl).href, masterUrl.href);
    match(master, /HTML COMPLETE ECET MASTER FILE/);
});

test("program index is discoverable from both the master page and the README", () => {
    const link = master.match(/<a href="(Programs\/index\.html)">Browse the static practice programs<\/a>/i);
    const docs = readme.match(/\[Browse the static practice programs\]\((Programs\/index\.html)\)/);
    ok(link);
    ok(docs);
    equal(new URL(link[1], masterUrl).href, indexUrl.href);
    equal(new URL(docs[1], readmeUrl).href, indexUrl.href);
});
