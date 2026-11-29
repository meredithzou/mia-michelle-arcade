#!/usr/bin/env node
"use strict";
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

class Element {
  constructor() {
    this.children = [];
    this.attributes = {};
    this.classList = { toggle() {} };
    this.style = {};
    this.hidden = false;
    this.disabled = false;
    this.innerHTML = "";
    this.textContent = "";
    this.defs = { innerHTML: "" };
  }
  setAttribute(name, value) { this.attributes[name] = String(value); }
  append(element) { this.children.push(element); }
  prepend(element) { this.children.unshift(element); }
  replaceChildren() { this.children = []; }
  querySelector(selector) {
    assert.equal(selector, "defs");
    return this.defs;
  }
  click() {
    assert.equal(this.disabled, false, "clicked a disabled control");
    assert.equal(typeof this.onclick, "function");
    this.onclick();
  }
}

const elements = new Map();
const document = {
  getElementById(id) {
    if (!elements.has(id)) elements.set(id, new Element());
    return elements.get(id);
  },
  createElement() { return new Element(); }
};
const $ = id => document.getElementById(id);
let tick = null;
let delay = 0;
const html = fs.readFileSync(path.join(__dirname, "../games/little-print-lab/index.html"), "utf8");
const code = html.match(/<script>([\s\S]*?)<\/script>/)[1];
vm.runInNewContext(code, {
  document, Math, console,
  setInterval(callback, ms) { tick = callback; delay = ms; return 1; },
  clearInterval() { tick = null; }
}, { filename: "little-print-lab/index.html" });

assert.equal($("models").children.length, 18);
assert.equal($("colors").children.length, 24);
assert.equal($("colors2").children.length, 24);
assert.equal($("patterns").children.length, 12);
assert.equal($("money").textContent, 20);

// Exercise every pattern and ensure it has a fill definition and selected state.
for (let i = 0; i < 12; i++) {
  $("patterns").children[i].click();
  assert.equal($("patterns").children[i].attributes["aria-pressed"], "true");
  assert.match($("object").innerHTML, /id="mainToy"/);
  assert.equal($("second").hidden, i === 0 || i === 11);
}
$("setup").click();
assert.equal($("patterns").children[0].attributes["aria-pressed"], "true");
assert.equal($("colors").children[11].attributes["aria-pressed"], "true");
$("fast").click();
$("start").click();
const initialDelay = delay;
assert.equal($("models").children[0].disabled, true);
tick();
$("pause").click();
assert.equal(tick, null);
assert.equal($("percent").textContent, "5%");
$("pause").click();
for (let i = 0; i < 19; i++) tick();
assert.equal($("status").textContent, "done");
assert.equal($("money").textContent, 45);
assert.equal($("count").textContent, 1);
assert.equal($("shelf").children.length, 1);
$("shop").children[0].children[0].click();
assert.equal($("money").textContent, 25);
assert.match($("rank").textContent, /^Level 2/);
$("models").children[6].click();
$("patterns").children[5].click();
$("colors2").children[17].click();
assert.equal($("colors2").children[17].attributes["aria-pressed"], "true");
$("start").click();
assert.ok(delay < initialDelay, "turbo motor must actually speed printing");
tick();
$("clear").click();
assert.equal(tick, null);
assert.equal($("percent").textContent, "0%");
$("start").click();
for (let i = 0; i < 20; i++) tick();
assert.equal($("count").textContent, 2);
assert.equal($("shelf").children.length, 2);
assert.match($("shelf").children[0].innerHTML, /Butterfly/);
console.log("Little Print Lab tests passed: models, patterns, colors, orders, upgrades, pause/resume, cancel, collection.");
