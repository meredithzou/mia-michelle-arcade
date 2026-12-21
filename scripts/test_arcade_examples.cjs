// Run with Node: verifies practice dialog behavior without a browser dependency.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.resolve(__dirname, '..');
const source = fs.readFileSync(path.join(root,'shared/arcade-examples.js'),'utf8');
const slugs = fs.readdirSync(path.join(root,'games')).filter(slug => {
  const entry = path.join(root,'games',slug,'index.html');
  return fs.existsSync(entry) && !/http-equiv=["']refresh/i.test(fs.readFileSync(entry,'utf8'));
});

function fakeDocument(slug) {
  let doc;
  class Element {
    constructor(tag) {
      this.tagName = tag.toUpperCase();
      this.children = [];
      this.dataset = {};
      this.attrs = {};
      this.listeners = {};
      this.textContent = '';
      this.className = '';
      this.disabled = false;
      this.open = false;
      this.classList = {
        add: name => { this.className += ' ' + name; },
        contains: name => this.className.split(/\s+/).includes(name)
      };
    }
    append(...children) { this.children.push(...children); }
    replaceChildren(...children) { this.children = children; }
    setAttribute(name, value) { this.attrs[name] = value; }
    addEventListener(type, fn) { (this.listeners[type] ||= []).push(fn); }
    dispatch(type) {
      const event = {stopped: false, stopPropagation() { this.stopped = true; }};
      for (const fn of this.listeners[type] || []) fn(event);
      return event;
    }
    click() { if (!this.disabled) this.dispatch('click'); }
    focus() { doc.activeElement = this; }
    showModal() { this.open = true; }
    close() { this.open = false; this.dispatch('close'); }
    querySelector(selector) {
      return all(this).find(el => selector === 'button:not(:disabled)' ? el.tagName === 'BUTTON' && !el.disabled : el.classList.contains(selector.slice(1))) || null;
    }
  }
  const opener = new Element('button');
  opener.dataset.example = slug;
  opener.className = 'arcade-example-open';
  const body = new Element('body');
  body.append(opener);
  doc = {
    body,
    querySelector: () => opener,
    createElement: tag => new Element(tag)
  };
  return {doc, opener};
}
function all(el) { return [el,...el.children.flatMap(all)]; }
function byClass(el, name) {
  return all(el).filter(node => node.classList.contains(name));
}

// Game-logic test fixtures intentionally do not implement a complete browser DOM.
assert.doesNotThrow(() => vm.runInNewContext(source, {document: {}}));
assert.doesNotThrow(() => vm.runInNewContext(source, {document: {querySelector: () => null}}));
for (const slug of slugs) {
  const {doc, opener} = fakeDocument(slug);
  const entry = fs.readFileSync(path.join(root,'games',slug,'index.html'),'utf8');
  assert.match(entry, /class="arcade-example-open"/, slug);
  assert.ok(entry.includes('data-example="' + slug + '"'), slug);
  vm.runInNewContext(source,{document:doc});
  const dialog = doc.body.children[1];
  assert.ok(dialog, 'missing example for ' + slug);
  assert.equal(dialog.id,'arcade-example-dialog');
  const steps = byClass(dialog,'ax-steps')[0].children;
  assert.equal(steps.length,3);
  assert.ok(steps.every(step => step.textContent.length > 5));
  opener.click();
  assert.equal(dialog.open,true);
  const feedback = byClass(dialog,'ax-feedback')[0];
  assert.equal(feedback.textContent,'');
  if (slug === 'five-in-a-row') {
    const cells = byClass(dialog,'ax-cell');
    assert.equal(cells.length,35);
    assert.equal(cells.filter(c=>c.dataset.stone==='black').length,4);
    assert.equal(cells.filter(c=>c.dataset.stone==='white').length,4);
    cells[0].click();
    assert.equal(feedback.dataset.result,'no');
    assert.equal(cells[0].dataset.stone,undefined);
    const winning = 2*7+5;
    cells[winning].click();
    assert.equal(feedback.dataset.result,'yes');
    assert.equal(cells[winning].dataset.stone,'black');
    assert.equal(byClass(dialog,'ax-win').length,5);
    cells[6].click();
    assert.equal(cells[6].dataset.stone,undefined);
  } else {
    const choices = byClass(dialog,'ax-choice');
    assert.equal(choices.length,2);
    choices[0].click();
    if (feedback.dataset.result === 'no') choices[1].click();
    assert.equal(feedback.dataset.result,'yes');
    const success = feedback.textContent;
    // After solving, extra taps must not change feedback.
    choices.forEach(c=>c.click());
    assert.equal(feedback.textContent,success);
    // Restart to test the other answer and the retry path.
    byClass(dialog,'ax-retry')[0].click();
    const secondChoices = byClass(dialog,'ax-choice');
    secondChoices[1].click();
    if (feedback.dataset.result === 'no') secondChoices[0].click();
    assert.equal(feedback.dataset.result,'yes');
  }
  assert.equal(dialog.dispatch('keydown').stopped,true);
  assert.equal(dialog.dispatch('click').stopped,true);
  byClass(dialog,'ax-retry')[0].click();
  assert.equal(feedback.textContent,'');
  assert.equal(feedback.dataset.result,undefined);
  if (slug === 'five-in-a-row') assert.equal(byClass(dialog,'ax-win').length,0);
  byClass(dialog,'ax-done')[0].click();
  assert.equal(dialog.open,false);
  assert.equal(doc.activeElement,opener);
  opener.click();
  byClass(dialog,'ax-close')[0].click();
  assert.equal(dialog.open,false);
  assert.equal(doc.activeElement,opener);
  assert.equal(doc.body.children.length,2,'practice must not add or modify live game elements');
}
console.log('Example interaction tests passed for ' + slugs.length + ' games');
