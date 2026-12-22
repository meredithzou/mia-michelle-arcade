// Fast deterministic regression checks for the game and custom boards.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const elements = new Map();
const saved = new Map();
const noop = () => {};
const drawing = new Proxy({
  createLinearGradient: () => ({addColorStop: noop}),
}, {get: (obj, key) => obj[key] || noop, set: (obj, key, value) => (obj[key] = value, true)});
function makeElement() {
  return {
    children: [], listeners: {}, style: {setProperty: noop},
    classList: {toggle: noop, add: noop, remove: noop},
    setAttribute: noop,
    addEventListener(type, fn) { this.listeners[type] = fn; },
    click() { this.listeners.click?.(); },
    appendChild(child) { this.children.push(child); },
    append(...children) { this.children.push(...children); },
    replaceChildren(...children) { this.children = children; },
    getContext: () => drawing,
    getBoundingClientRect: () => ({width: 500, height: 500, left: 0, top: 0}),
    width: 500, height: 500,
  };
}
const document = {
  body: makeElement(),
  getElementById(id) {
    if (!elements.has(id)) elements.set(id, makeElement());
    return elements.get(id);
  },
  createElement: makeElement,
  querySelectorAll: () => [],
};
const context = vm.createContext({
  document, console, assert,
  localStorage: {getItem: key => saved.get(key), setItem: (key, value) => saved.set(key, value)},
  ResizeObserver: class { observe() {} }, matchMedia: () => ({matches: false}), devicePixelRatio: 1,
  performance: {now: () => 0},
  requestAnimationFrame: fn => setImmediate(() => fn(3000)),
  setTimeout: fn => setImmediate(fn), clearTimeout,
});
const html = fs.readFileSync(path.join(__dirname, '../games/snakes-and-ladders/index.html'), 'utf8');
vm.runInContext(html.match(/<script>([\s\S]*?)<\/script>/)[1], context);
vm.runInContext(`(async () => {
  // Human movement is manual, one square per tap, and cannot skip squares.
  reset(2, 'easy'); rand = () => 3; await rollDice();
  assert.equal(players[0].position, 0);
  assert.equal(manualDestination(), 1);
  await moveManual(); assert.equal(players[0].position, 1);
  await moveManual(); assert.equal(players[0].position, 2);
  await moveManual(); assert.equal(players[0].position, 3); assert.equal(turn, 1);

  // Every requested giant ladder or snake uses the level's own layout.
  for (const [difficulty, kind, start, end] of [
    ['easy', 'ladder', 10, 91],
    ['medium', 'ladder', 9, 89], ['medium', 'snake', 99, 19],
    ['hard', 'snake', 94, 7], ['hard', 'snake', 99, 2],
  ]) {
    reset(2, difficulty); players[0].position = start - 1; rand = () => 1; await rollDice();
    await moveManual(); assert.equal(players[0].position, start);
    assert.equal(manual.kind, kind); assert.equal(manualDestination(), end);
    await moveManual(); assert.equal(players[0].position, end); assert.equal(turn, 1);
  }

  // The computer moves its own pawn, leaving the human's pawn untouched.
  reset(1, 'easy'); turn = 1; players[0].position = 6; rand = () => 4; await rollDice();
  assert.equal(players[0].position, 6); assert.equal(players[1].position, 4); assert.equal(turn, 0);

  // No overshoot; reach exactly square 100 to win.
  reset(2, 'easy'); players[0].position = 99; rand = () => 2; await rollDice();
  assert.equal(players[0].position, 99); assert.equal(turn, 1);
  players[1].position = 99; rand = () => 1; await rollDice(); await moveManual();
  assert.equal(players[1].position, 100); assert.equal(won, true);

  // Custom endpoints keep their direction, avoid collisions, and survive new games.
  reset(2, 'easy'); $('editBoard').click();
  const ladder = boardItems.find(item => item.kind === 'ladder' && item.from === 2);
  editSelected = ladder.id;
  assert.equal(applyItem({...ladder, from: 8, to: 23}), false);
  assert.equal(applyItem({...ladder, from: 23, to: 3}), false);
  assert.equal(applyItem({...ladder, from: 3, to: 23}), true);
  assert.equal(loadLayouts().easy.find(item => item.id === ladder.id).from, 3);
  $('editBoard').click(); reset(2, 'medium'); assert.equal(ladders[9], 89);
  reset(2, 'easy'); assert.equal(ladders[3], 23);
  rand = () => 3; await rollDice(); await moveManual(); await moveManual(); await moveManual();
  assert.equal(manualDestination(), 23); await moveManual(); assert.equal(players[0].position, 23);

  // Renew restores the original board and starts a normal round.
  $('resetLayout').click();
  assert.equal(ladders[2], 22); assert.equal(ladders[3], undefined);
  assert.equal(players[0].position, 0); assert.equal(turn, 0); assert.equal(customized(), false);
  assert.equal(loadLayouts().easy.find(item => item.id === ladder.id).from, 2);
  console.log('Snakes and Ladders checks passed: manual moves, difficulty, computer, win, editor, and Renew.');
})()`, context).catch(error => { console.error(error); process.exitCode = 1; });
