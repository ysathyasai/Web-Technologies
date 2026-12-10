import { deepEqual, equal, match, ok } from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const indexUrl = new URL("../Programs/index.html", import.meta.url);
const masterUrl = new URL("../index.html", import.meta.url);
const readmeUrl = new URL("../README.md", import.meta.url);
const catalog = readFileSync(indexUrl, "utf8");
const master = readFileSync(masterUrl, "utf8");
const readme = readFileSync(readmeUrl, "utf8");
const links = [...catalog.matchAll(/<a href="([^"]+)">([^<]+)<\/a>/g)];
const lessons = [
    "Calculator.html", "Date_func.html", "arrays.html", "even_odd.html",
    "palindrome.html", "prime.html", "select_tab.html", "submit_reset.html", "switch.html",
];

test("program index lists exactly the nine static lessons", () => {
    match(catalog, /<h1>Web Technologies Practice Programs<\/h1>/);
    const paths = links.map(([, path]) => path).filter((path) => path !== "../index.html");
    deepEqual(paths.sort(), [...lessons].sort());
});

test("program index links resolve to their actual checked-out lesson files", () => {
    for (const [, path, label] of links) {
        if (path === "../index.html") continue;
        match(path, /^[A-Za-z_]+\.html$/);
        ok(label.trim().length > 4);
        const source = readFileSync(new URL(path, indexUrl), "utf8");
        match(source, /<!DOCTYPE html>/i);
        match(source, /<title>[^<]+<\/title>/i);
    }
});

test("program index links back to the HTML master page", () => {
    const back = links.find(([, href]) => href === "../index.html");
    ok(back);
    equal(new URL(back[1], indexUrl).href, masterUrl.href);
    match(master, /HTML COMPLETE ECET MASTER FILE/);
});

test("program index is discoverable from both the master page and the README", () => {
    const link = master.match(/<a href="(Programs\/index\.html)">Browse the static practice programs<\/a>/);
    const docs = readme.match(/\[Browse the static practice programs\]\((Programs\/index\.html)\)/);
    ok(link);
    ok(docs);
    equal(new URL(link[1], masterUrl).href, indexUrl.href);
    equal(new URL(docs[1], readmeUrl).href, indexUrl.href);
});
