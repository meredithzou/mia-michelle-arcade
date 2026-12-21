// Exercise the browser-local game logic and pointer handling without a browser.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');

class Element {
  constructor(id = '') {
    this.id = id;
    this.children = [];
    this.classes = new Set();
    this.style = { setProperty(k, v) { this[k] = v; } };
    this.classList = {
      add: x => this.classes.add(x),
      remove: x => this.classes.delete(x),
      toggle: (x, on) => on === undefined
        ? (this.classes.has(x) ? this.classes.delete(x) : this.classes.add(x))
        : on ? this.classes.add(x) : this.classes.delete(x)
    };
    this.textContent = '';
    this.handlers = {};
    this.clientWidth = 860;
    this.clientHeight = 440;
    this.value = 'slow';
    this.open = false;
  }
  replaceChildren(...children) { this.children = children; }
  appendChild(x) { this.children.push(x); x.parent = this; }
  remove() { if (this.parent) this.parent.children = this.parent.children.filter(x => x !== this); }
  setAttribute(k, v) { this[k] = v; }
  addEventListener(n, fn) { this.handlers[n] = fn; }
  setPointerCapture(i) { this.cap = i; }
  hasPointerCapture(i) { return this.cap === i; }
  releasePointerCapture() { this.cap = null; }
  getBoundingClientRect() {
    return this.id === 'catchTarget'
      ? { left: 290, right: 430, top: 295, bottom: 420 }
      : { left: 0, top: 0, right: 860, bottom: 440 };
  }
  showModal() { assert(!this.open); this.open = true; }
  close() { this.open = false; this.handlers.close?.(); }
}
const elements = {};
const document = {
  getElementById(id) { return elements[id] ??= new Element(id); },
  createElement() { return new Element(); }
};
let nextId = 0;
const frames = new Map(), timers = new Map();
const requestAnimationFrame = fn => { frames.set(++nextId, fn); return nextId; };
const cancelAnimationFrame = id => frames.delete(id);
const setTimeout = fn => { timers.set(++nextId, fn); return nextId; };
const clearTimeout = id => timers.delete(id);
let now = 0;
function tick() {
  assert.equal(frames.size, 1);
  const [id, fn] = frames.entries().next().value;
  frames.delete(id);
  now += 50;
  fn(now);
}
function runTimer() {
  assert.equal(timers.size, 1);
  const [id, fn] = timers.entries().next().value;
  timers.delete(id);
  fn();
}
const event = (x, y) => ({ pointerId: 1, button: 0, clientX: x, clientY: y, preventDefault() {} });
const gameDir = path.resolve(__dirname, '../games/santas-gift-express');
const html = fs.readFileSync(path.join(gameDir, 'index.html'), 'utf8');
const js = fs.readFileSync(path.join(gameDir, 'game.js'), 'utf8');
const ids = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]));
for (const m of js.matchAll(/\$\('([^']+)'\)/g)) assert(ids.has(m[1]), 'Missing element ' + m[1]);
const ctx = vm.createContext({
  document, window: { scrollTo() {}, addEventListener() {} }, innerWidth: 1200,
  console, assert, setTimeout, clearTimeout, requestAnimationFrame,
  cancelAnimationFrame, frames, timers, tick, runTimer, event
});
vm.runInContext(js, ctx);
vm.runInContext(`
for (const p of people) {
  assert(p.wants.length >= 2 && p.wants.length <= 3);
  assert.equal(new Set(p.wants).size, p.wants.length);
  assert(p.wants.every(id => gifts.some(g => g.id === id)));
}
for (let r = 0; r < 8; r++) {
  start();
  let expected = 0, rounds = 0;
  while (!finished) {
    assert(++rounds < 30);
    const wanted = person().wants;
    expected += wanted.length;
    const bad = choices.findIndex(g => !wanted.includes(g.id));
    $('gifts').children[bad].onclick();
    assert.equal($('sackParcels').children.length, 1);
    $('deliver').onclick();
    assert(!delivered.has(active));
    $('gifts').children[bad].onclick();
    assert.equal($('sackParcels').children.length, 0);
    wanted.forEach(id => $('gifts').children[choices.findIndex(g => g.id === id)].onclick());
    assert.equal($('sackParcels').children.length, wanted.length);
    $('colors').children[2].onclick();
    assert.equal(color, wrappers[2]);
    $('deliver').onclick();
    assert(delivered.has(active));
    assert.equal(total, expected);
    assert.equal($('sackParcels').children.length, 0);
    $('deliver').onclick();
  }
  assert.equal(total, expected);
}
start();
const original = person().name;
$('gifts').children[choices.findIndex(g => g.id === person().wants[0])].onclick();
const draft = [...selected];
$('goFactory').onclick();
assert(factoryOpen);
assert.equal(factoryPhase, 0);
runTimer();
assert.equal(factoryPhase, 1);
$('pauseFactory').onclick();
assert(factoryPaused);
assert.equal(timers.size, 0);
$('pauseFactory').onclick();
assert(!factoryPaused);
for (let k = 0; k < 4; k++) runTimer();
assert.equal(factoryMade, 1);
for (let i = 1; i < factoryRecipes.length; i++) {
  $('factoryToys').children[i].onclick();
  $('makeGift').onclick();
  for (let k = 0; k < 5; k++) runTimer();
  assert.equal(factoryCompleted[i].id, factoryRecipes[i].id);
}
$('goSecond').onclick();
assert(secondOpen && !factoryOpen);
assert.equal(timers.size, 0);
assert.equal(secondTotal, 7);
assert.equal(frames.size, 1);
function drag(g, x = 360, y = 350) {
  g.el.handlers.pointerdown(event(g.x, g.y));
  assert(secondDrag?.g === g);
  g.el.handlers.pointermove(event(x, y));
  g.el.handlers.pointerup(event(x, y));
  assert.equal(secondDrag, null);
}
assert(!$('packingPaper').open);
$('openPackingList').onclick();
assert(secondListOpen && $('packingPaper').open);
assert.equal(frames.size, 0);
assert.equal($('packingItems').children.length, 5);
assert.equal($('paperProgress').textContent, '0 of 7 gifts packed');
$('closePackingList').onclick();
assert(!secondListOpen && !$('packingPaper').open);
assert.equal(frames.size, 1);
const first = [...secondGifts.values()][0];
drag(first, 0, 0);
assert.equal(secondPacked, 0);
drag(first);
assert.equal(secondPacked, 1);
$('openPackingList').onclick();
assert.equal($('paperProgress').textContent, '1 of 7 gifts packed');
$('closePackingList').onclick();
$('beltPause').onclick();
assert(secondPaused && frames.size === 0);
$('openPackingList').onclick();
$('closePackingList').onclick();
assert(secondPaused && frames.size === 0);
$('beltPause').onclick();
let wait = 0;
while (![...secondGifts.values()].some(g => secondNeed(g.toy.id) === 0)) {
  tick(); assert(++wait < 500);
}
const wrong = [...secondGifts.values()].find(g => secondNeed(g.toy.id) === 0);
const before = secondPacked;
drag(wrong);
assert.equal(secondPacked, before);
assert($('beltMessage').className.includes('wrong'));
for (let round = 0; round < 12; round++) {
  newPackingList();
  // Miss several toys first; required ones must return.
  for (let i = 0; i < 290; i++) tick();
  let ticks = 0;
  while (!secondDone) {
    for (const g of [...secondGifts.values()]) {
      if (secondNeed(g.toy.id) > 0) drag(g);
      if (secondDone) break;
    }
    if (!secondDone) tick();
    assert(++ticks < 3000, 'Every packing list must be completable');
  }
  assert.equal(secondPacked, secondTotal);
  assert.equal(frames.size, 0);
  assert([...secondWants.values()].every(p => p.have === p.need));
}
$('openPackingList').onclick();
assert.equal($('paperProgress').textContent, '7 of 7 gifts packed');
assert($('packingItems').children.every(x => x.className.includes('complete')));
$('closePackingList').onclick();
assert.equal(frames.size, 0);
$('beltReplay').onclick();
assert.equal(secondPacked, 0);
assert.equal(frames.size, 1);
$('goSecond').onclick();
assert(!secondOpen && frames.size === 0);
assert.equal(person().name, original);
assert.deepEqual([...selected], draft);
`, ctx);
console.log('Santa’s Gift Express: delivery, factory recipes, sorter drag-and-drop, list dialog, replay, and navigation checks passed.');
