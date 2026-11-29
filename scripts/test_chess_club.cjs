const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const folder = path.join(__dirname, '../games/chess-club');
const Chess = require(path.join(folder, 'chess.js'));

function perft(s, depth) {
  return depth ? Chess.legal(s).reduce((n, m) => n + perft(Chess.apply(s, m), depth - 1), 0) : 1;
}
assert.deepEqual([1, 2, 3, 4].map(d => perft(Chess.initial(), d)), [20, 400, 8902, 197281]);
function move(s, from, to, promotion) {
  const m = Chess.legal(s).find(m => Chess.square(m.from) === from && Chess.square(m.to) === to && (!promotion || m.promotion === promotion));
  assert.ok(m, from + ' ' + to);
  return Chess.apply(s, m);
}
function sequence(seq) { return seq.reduce((s, [f, t]) => move(s, f, t), Chess.initial()); }
let s = sequence([['f2','f3'],['e7','e5'],['g2','g4'],['d8','h4']]);
assert.equal(Chess.result(s).kind, 'mate');
assert.equal(Chess.result(s).winner, 'b');
s = sequence([['e2','e4'],['a7','a6'],['e4','e5'],['d7','d5'],['e5','d6']]);
assert.equal(s.b[27], null); assert.equal(s.b[19], 'wp');
s = sequence([['e2','e4'],['e7','e5'],['g1','f3'],['g8','f6'],['f1','e2'],['f8','e7'],['e1','g1']]);
assert.equal(s.b[62], 'wk'); assert.equal(s.b[61], 'wr');
s = {b:Array(64).fill(null),turn:'w',castle:'',ep:-1,half:0,full:1};
s.b[60]='wk';s.b[4]='bk';s.b[8]='wp';
s=move(s,'a7','a8','n'); assert.equal(s.b[0],'wn'); assert.equal(Chess.result(s).kind,'draw');
for (const level of ['easy','medium','hard']) {
  const p = Chess.initial(), m = Chess.choose(p,level);
  assert.ok(Chess.legal(p).some(x => x.from===m.from && x.to===m.to));
}

// Lightweight DOM fixture tests the in-game shape/team picker without browser dependencies.
class Element {
  constructor() {
    this.children=[];this.dataset={};this.classes=new Set();this.hidden=false;
    this.classList={toggle:(c,on)=>on?this.classes.add(c):this.classes.delete(c),contains:c=>this.classes.has(c)};
  }
  set className(value) { this.classes=new Set(value.split(' ')); }
  set innerHTML(value) { this.html=value;this.children=[]; }
  get innerHTML() { return this.html||''; }
  append(value) { this.children.push(value); }
  setAttribute(k,v) { this[k]=v; }
  addEventListener() {}
  focus() {}
  scrollIntoView() {}
}
const nodes=new Map();
const get=id=>{if(!nodes.has(id))nodes.set(id,new Element());return nodes.get(id)};
const selectors={};
for (const [type, values] of Object.entries({team:['both','w','b'],mode:['computer','friend'],level:['easy','medium','hard'],theme:['mint','berry','ocean','classic']})) {
  selectors['[data-'+type+']']=values.map(value=>{const el=new Element();el.dataset[type]=value;return el});
}
const storage={};
const ctx={document:{getElementById:get,querySelectorAll:s=>selectors[s]||[],createElement:()=>new Element(),addEventListener(){},documentElement:{style:{setProperty(){}}}},
  localStorage:{getItem:k=>storage[k]??null,setItem:(k,v)=>storage[k]=v},setTimeout:()=>1,clearTimeout(){},confirm:()=>true,console};
ctx.window=ctx;vm.createContext(ctx);
for (const file of [path.join(__dirname,'../shared/settings.js'),path.join(folder,'chess.js'),path.join(folder,'piece-styles.js')]) vm.runInContext(fs.readFileSync(file,'utf8'),ctx);
vm.runInContext(fs.readFileSync(path.join(folder,'index.html'),'utf8').match(/<script>([\s\S]*?)<\/script>/)[1],ctx);
const run=source=>vm.runInContext(source,ctx);
assert.equal(get('board').children.length,64);
assert.equal(get('board-piece-picker').hidden,true);
run("mode='friend';$('board-style-toggle').onclick()");
assert.equal(get('board-piece-picker').hidden,false);
assert.equal(get('board-picker-colors').children.length,9);
run("tap(3)"); // black queen
get('board-picker-colors').children[6].onclick();
assert.equal(run("teamColors.b"),'blue');
assert.ok(run("state.b.every((p,i)=>!p||p[0]!=='b'||colorAt(i)==='blue')"));
run("tap(59)");
assert.equal(get('board-picker-colors').children[6].disabled,true);
get('board-picker-colors').children[6].onclick();
assert.equal(run("teamColors.w"),'original');
get('board-picker-colors').children[8].onclick();
assert.equal(run("teamColors.w"),'pink');
get('board-picker-choices').children[2].onclick();
assert.equal(run("lookAt(59)"),'cute');
assert.equal(run("lookAt(60)"),'classic');
run("tap(52)");get('board-picker-choices').children[3].onclick();
run("$('close-board-picker').onclick();tap(52);tap(36)");
assert.equal(run("state.b[36]"),'wp');assert.equal(run("colorAt(36)"),'pink');assert.equal(run("lookAt(36)"),'robot');
run("undo()");assert.equal(run("lookAt(52)"),'robot');
const settings=JSON.parse(storage['arcade.chess-club.preferences']);
assert.equal(settings.settings.teamColors.w,'pink');assert.equal(settings.settings.teamColors.b,'blue');assert.equal(settings.settings.individualLooks[52],'robot');
console.log('Chess Club: legal move counts, special rules, AI moves, team colors, distinct teams, individual shapes and settings passed.');
