// Exercise the actual game's delegated click handlers without a browser dependency.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const source = fs.readFileSync(path.join(__dirname, '../games/little-fashion-studio/game.js'), 'utf8');
const patternKey = 'little-fashion-patterns-v1';
const builtinsKey = 'little-fashion-hidden-builtins-v1';
const wardrobeKey = 'little-fashion-wardrobe-v1';
const personal = {id:'pattern-sample',name:'My stars',marks:[{type:'star',color:'#e92b96',x:120,y:120}]};
const outfit = {id:'saved-outfit',style:'dress',color:'#e68eb6',pattern:'Custom',customPattern:personal,decor:[]};
const storage = new Map([[patternKey, JSON.stringify([personal])], [wardrobeKey, JSON.stringify([outfit])]]);

function openGame() {
  const elements = new Map();
  const noop = () => {};
  const ctx = new Proxy({}, {get:(_, name) => name === 'createLinearGradient'
    ? () => ({addColorStop:noop}) : name === 'createPattern' ? () => ({}) : noop});
  function element() {
    return {width:420,height:460,innerHTML:'',textContent:'',style:{},listeners:{},
      classList:{add:noop,remove:noop,toggle:noop}, getContext:()=>ctx, append:noop,
      addEventListener(type, callback){this.listeners[type]=callback},
      scrollIntoView:noop, setAttribute:noop};
  }
  function get(selector) {
    if (!elements.has(selector)) elements.set(selector, element());
    return elements.get(selector);
  }
  const context = vm.createContext({
    document:{querySelector:get,querySelectorAll:()=>[],createElement:element},
    localStorage:{getItem:key=>storage.get(key)??null,setItem:(key,value)=>storage.set(key,value)},
    Path2D:class {},setTimeout:()=>0,clearTimeout:noop
  });
  vm.runInContext(source,context);
  return {
    click(id='',dataset={}) {
      get('#controls').listeners.click({target:{closest:()=>({id,dataset})}});
    },
    html:()=>get('#controls').innerHTML,
    current:()=>JSON.parse(vm.runInContext('JSON.stringify(draft)',context)),
  };
}

let game = openGame();
const original = game.current();
// A button tap enables selection, and cancel leaves the collection untouched.
game.click('startPutAway');
assert.match(game.html(), /Tap any pattern below/);
game.click('startPutAway');
assert.match(game.html(), /data-pattern="Polka dots"/);
assert.match(game.html(), /data-custom-pattern="pattern-sample"/);
assert.equal(storage.has(builtinsKey),false);
// Archive a ready-made pattern without first selecting it on the garment.
game.click('startPutAway');
game.click('',{pattern:'Polka dots'});
assert.doesNotMatch(game.html(),/data-pattern="Polka dots"/);
assert.match(game.html(),/Restore Polka dots/);
assert.deepEqual(JSON.parse(storage.get(builtinsKey)),['Polka dots']);
assert.deepEqual(game.current(),original);
// Archive a personal pattern; current outfit and saved wardrobe are unchanged.
game.click('startPutAway');
game.click('',{customPattern:personal.id});
assert.doesNotMatch(game.html(),/data-custom-pattern="pattern-sample"/);
assert.match(game.html(),/Restore My stars/);
assert.match(game.html(),/Put-away patterns \(2\)/);
assert.equal(JSON.parse(storage.get(patternKey))[0].archived,true);
assert.deepEqual(game.current(),original);
assert.deepEqual(JSON.parse(storage.get(wardrobeKey)),[outfit]);
// Reopen and restore both patterns, including the original artwork.
game = openGame();
assert.doesNotMatch(game.html(),/data-pattern="Polka dots"/);
assert.doesNotMatch(game.html(),/data-custom-pattern="pattern-sample"/);
game.click('togglePutAway');
assert.match(game.html(),/Restore Polka dots/);
assert.match(game.html(),/Restore My stars/);
game.click('',{restorePattern:'Polka dots',builtin:'true'});
game.click('',{restorePattern:personal.id});
assert.match(game.html(),/data-pattern="Polka dots"/);
assert.match(game.html(),/data-custom-pattern="pattern-sample"/);
assert.match(game.html(),/Put-away patterns \(0\)/);
assert.deepEqual(JSON.parse(storage.get(patternKey))[0].marks,personal.marks);
assert.equal(JSON.parse(storage.get(patternKey))[0].archived,false);
assert.deepEqual(JSON.parse(storage.get(wardrobeKey)),[outfit]);
console.log('Fashion Studio pattern collection tests passed');
