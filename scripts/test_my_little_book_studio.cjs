const assert = require('node:assert/strict');
const M = require('../games/my-little-book-studio/model.js');
const store = new Map();
const storage = {getItem:k=>store.get(k)??null,setItem:(k,v)=>store.set(k,v)};
assert.deepEqual(M.load(storage),{books:[],ok:true});
let a=M.newBook(),b=M.newBook();assert.notEqual(a.id,b.id);
a.author='Author A';a.pages[0].title='The Bakery Dragon';a.pages[1].pattern='Stripes';Object.assign(a.pages[1],M.idea(a,1));a.pages.push(M.fresh());Object.assign(a.pages[2],M.idea(a,2));assert.match(a.pages[1].story,/opened.*bakery/);assert.match(a.pages[2].story,/first customer/);assert.notEqual(a.pages[1].story,a.pages[2].story);assert.notEqual(a.pages[2].pattern,'Stripes');
b.author='Author B';b.pages[0].title='Ocean Story';b.theme='mermaid';Object.assign(b.pages[1],M.idea(b,1));a.saved=true;b.saved=false;
let library=M.upsert(M.upsert([],a),b);assert(M.save(storage,library));let reloaded=M.load(storage);assert(reloaded.ok);assert.equal(reloaded.books.length,2);assert.deepEqual(reloaded.books,library);assert.equal(reloaded.books.find(x=>x.id===a.id).pages[1].pattern,'Stripes');
a.pages[2].story='My own continuation';library=M.upsert(reloaded.books,a);assert(M.save(storage,library));assert.equal(M.load(storage).books.find(x=>x.id===a.id).pages[2].story,'My own continuation');assert.equal(M.load(storage).books.find(x=>x.id===b.id).pages[0].title,'Ocean Story');
assert.equal(M.merge(library,M.decode(M.encode(library))).added,0);const changed=M.copy(a);changed.pages[2].story='Different draft';const merged=M.merge(library,[changed]);assert.equal(merged.added,1);assert.equal(merged.books.length,3);assert.equal(merged.books.find(x=>x.id===a.id).pages[2].story,'My own continuation');assert.equal(new Set(merged.books.map(x=>x.id)).size,3);
const old=M.fromText('My Old Book','Old Author','Chapter 1: A start\nMy first page.\n---\nChapter 2: A journey\nMy second page.');assert.equal(old.pages[1].title,'A start');assert.equal(old.pages[2].story,'My second page.');assert.throws(()=>M.decode('{"version":1,"books":[{}]}'));assert.throws(()=>M.decode(M.encode([a,a])));assert(!M.save({setItem(){throw Error('quota')}},library));assert(!M.load({getItem(){throw Error('blocked')}}).ok);
// New books rotate through every topic before repeating; reopening a book
// preserves its own topic, writing, and story sequence.
let rotation=[];const topics=new Set(),openings=new Set();
for(let i=0;i<Object.keys(M.themes).length;i++){
  const next=M.newBook(rotation);assert(!topics.has(next.theme));
  topics.add(next.theme);const first=M.idea(next,1);
  assert(!openings.has(first.story));openings.add(first.story);
  next.pages.push(M.fresh());assert.notEqual(first.story,M.idea(next,2).story);
  rotation=M.upsert(rotation,next);
}
assert.equal(topics.size,18);
const before=M.copy(rotation);assert.notEqual(M.newBook(rotation).theme,rotation[0].theme);
assert.deepEqual(rotation,before);
const oldBakery=M.newBook();oldBakery.theme='bakery';oldBakery.saved=true;
assert.notEqual(M.newBook([oldBakery]).theme,'bakery');
assert.equal(M.nextTheme([oldBakery,oldBakery]),M.nextTheme([oldBakery]));
assert.equal(M.decode(M.encode(rotation))[0].theme,rotation[0].theme);
// An author can invent any topic, including custom premises with no preset.
let own=M.newBook(rotation);own.theme='custom';
assert(!M.storyReady(own));
own=M.topicChange(own,'The story of Jupiter shrinking');
assert(M.storyReady(own));assert.equal(own.pages[0].title,'The story of Jupiter shrinking');
const ch1=M.idea(own,1);assert.match(ch1.story,/Jupiter.*change size/);assert.match(ch1.story,/smaller/);
Object.assign(own.pages[1],ch1);own.pages.push(M.fresh());
const ch2=M.idea(own,2);assert.match(ch2.story,/Jupiter/);assert.notEqual(ch1.story,ch2.story);
assert(M.artFor(own.theme,true,own.customTopic).some(a=>a.e==='🪐'));
const other=M.topicChange(M.newBook(),'A rainbow library on wheels');
assert.match(M.idea(other,1).story,/rainbow library on wheels/);
const restored=M.decode(M.encode([own,other]));assert.equal(restored[0].theme,'custom');assert.equal(restored[0].customTopic,own.customTopic);assert.deepEqual(restored[0].pages,own.pages);
own.pages[0].title='My Own Title';const edited=M.topicChange(own,'A puppy lost its toy');
assert.equal(edited.pages[0].title,'My Own Title');assert.equal(edited.pages[1].story,ch1.story);assert.match(M.idea(edited,2).story,/toy/);
assert.equal(M.nextTheme([other,...rotation]),M.nextTheme(rotation));assert.equal(M.topicChange(own,'x'.repeat(200)).customTopic.length,110);
// The Random button chooses a fresh custom topic until the pool is exhausted.
const tried=[];let previous='';
for(let i=0;i<M.randomTopics.length;i++){
 const topic=M.randomTopic(tried,previous,()=>0);
 assert(!tried.includes(topic));tried.push(topic);previous=topic;
}
assert.equal(tried.length,48);
assert.notEqual(M.randomTopic(tried,previous,()=>0),previous);
assert.notEqual(M.randomTopic([tried[0]],'',()=>0),tried[0]);
const randomBook=M.topicChange(M.newBook(),M.randomTopic([], '',()=>0));
assert.equal(randomBook.theme,'custom');assert.equal(randomBook.pages[0].title,randomBook.customTopic);
assert.match(M.idea(randomBook,1).story,/Saturn/);
const previousChapters=own.pages.slice(1);
const randomEdit=M.topicChange(own,M.randomTopic([],own.customTopic,()=>0));
assert.deepEqual(randomEdit.pages.slice(1),previousChapters);
assert.equal(M.decode(M.encode([randomBook]))[0].customTopic,randomBook.customTopic);
console.log('Book Studio regression tests passed: unique books, chapter progression, retained decorations, save/reload, edit isolation, import/merge and storage errors.');
