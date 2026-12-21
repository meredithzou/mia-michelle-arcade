const $=id=>document.getElementById(id);
const gifts=[
['teddy','🧸','Teddy bear'],['art','🎨','Paint set'],['telescope','🔭','Telescope'],['piano','🎹','Keyboard'],['skates','⛸️','Ice skates'],['book','📚','Storybooks'],['bike','🚲','Bicycle'],['puzzle','🧩','Jigsaw puzzle'],['bake','🧁','Baking kit'],['plant','🪴','Garden plant'],['camera','📷','Camera'],['soccer','⚽','Soccer ball'],['train','🚂','Toy train'],['scarf','🧣','Cozy scarf'],['blocks','🧱','Building blocks'],['robot','🤖','Toy robot'],['microscope','🔬','Microscope'],['guitar','🎸','Guitar'],['chess','♟️','Chess set'],['dinosaur','🦕','Dinosaur toy'],['kite','🪁','Kite'],['drum','🥁','Drum'],['tea','🫖','Tea set'],['yarn','🧶','Knitting kit'],['doll','🪆','Doll'],['rocket','🚀','Toy rocket'],['basket','🧺','Picnic basket'],['headphones','🎧','Headphones']
].map(([id,emoji,name])=>({id,emoji,name}));
const people=[
{name:'Lily',face:'👧🏻',wish:'I love mixing colors and making pictures. I would love something I can use to paint my own rainbow!',gift:'art'},
{name:'Oliver',face:'👦🏽',wish:'Every night I look out at the stars. I wish I could see the moon and planets up close!',gift:'telescope'},
{name:'Grandma Rose',face:'👵🏼',wish:'My hands get so busy making hats for everyone. I would love soft, colorful yarn for my next project.',gift:'yarn'},
{name:'Noah',face:'🧒🏼',wish:'I want to give a big warm hug to a cuddly stuffed animal every night.',gift:'teddy'},
{name:'Maya',face:'👧🏽',wish:'I love listening to songs. I want to learn to play the ones with black and white keys!',gift:'piano'},
{name:'Daniel',face:'👨🏻',wish:'I want to capture snowy mountains and happy memories in photographs.',gift:'camera'},
{name:'Ava',face:'👧🏼',wish:'My favorite stories are about enchanted forests. I wish I had more books to read before bedtime.',gift:'book'},
{name:'Leo',face:'👦🏻',wish:'I could spend all afternoon kicking a ball into a goal. I would love to practice in the park!',gift:'soccer'},
{name:'Grandpa Ben',face:'👴🏾',wish:'I love working in the garden, even in winter. I want something green to grow on my windowsill.',gift:'plant'},
{name:'Sophie',face:'🧒🏻',wish:'I dream of gliding and spinning across a frozen pond!',gift:'skates'},
{name:'Max',face:'👦🏼',wish:'I like creating tall towers and castles from little pieces that stack together.',gift:'blocks'},
{name:'Emma',face:'👩🏽',wish:'I want to make delicious cupcakes with the whole family.',gift:'bake'},
{name:'Sam',face:'🧑🏻',wish:'I love finding which little pieces fit together until a big picture appears.',gift:'puzzle'},
{name:'Aria',face:'👧🏾',wish:'I want to ride on two wheels down the path with my helmet on!',gift:'bike'},
{name:'Theo',face:'👦🏾',wish:'I love little engines, tracks, and trains that go choo-choo!',gift:'train'},
{name:'Isla',face:'👧🏼',wish:'I love robots. I wish I could have a little mechanical friend to play with.',gift:'robot'},
{name:'Harper',face:'🧒🏾',wish:'I want to discover tiny things that my eyes cannot see, like cells in a leaf!',gift:'microscope'},
{name:'Alex',face:'🧑🏽',wish:'I want to learn a song by strumming strings with my fingers.',gift:'guitar'},
{name:'Nina',face:'👩🏻',wish:'I want to play a game where knights, kings, and queens move across a checkered board.',gift:'chess'},
{name:'Finn',face:'👦🏼',wish:'I love enormous creatures that lived millions of years ago, especially the long-necked ones!',gift:'dinosaur'},
{name:'Zoe',face:'👧🏻',wish:'On a windy day, I want to fly something colorful high in the sky while I hold a string.',gift:'kite'},
{name:'Riley',face:'🧑🏼',wish:'I love making rhythms and tapping along to songs. I need something I can beat with drumsticks.',gift:'drum'},
{name:'Mrs. Patel',face:'👩🏽',wish:'On snowy afternoons I love sharing a warm cup of tea with my friends.',gift:'tea'},
{name:'Ellie',face:'👧🏼',wish:'I would love a little doll that I can dress up and make pretend stories with.',gift:'doll'},
{name:'Jasper',face:'👦🏻',wish:'I pretend to be an astronaut. I would love a toy spaceship that blasts off!',gift:'rocket'},
{name:'River',face:'🧑🏽',wish:'When the weather warms up I want to carry snacks and sandwiches to the park for a picnic.',gift:'basket'},
{name:'Drew',face:'🧑🏾',wish:'I love my music, but I want to listen without disturbing anyone else.',gift:'headphones'},
{name:'Aunt June',face:'👩🏼',wish:'It has been chilly on my walks. I would love something warm and soft to wrap around my neck.',gift:'scarf'}
];
const extraGifts=[
 ['book','puzzle'],['rocket','book'],['tea'],['train','blocks'],['headphones','drum'],['scarf'],['teddy','art'],['bike'],['tea','basket'],['scarf'],['train','robot'],['tea'],['chess'],['kite','soccer'],['blocks'],['rocket','blocks'],['telescope'],['headphones'],['puzzle','tea'],['book','puzzle'],['bike'],['headphones','guitar'],['bake'],['teddy','art'],['telescope','robot'],['kite'],['guitar'],['yarn','tea']
];
const wishClues={
 teddy:'I also wish for a soft stuffed bear to cuddle.',art:'I also want to create colorful paintings.',telescope:'I also want to look closely at the stars and planets.',piano:'I also want to play music on black and white keys.',skates:'I also want to glide on the ice.',book:'I also wish for some new stories to read.',bike:'I also want something with two wheels and pedals to ride.',puzzle:'I also want to fit little pieces together to make a big picture.',bake:'I also want to bake and decorate cupcakes.',plant:'I also want something green to grow in a pot.',camera:'I also want to take pictures of my adventures.',soccer:'I also want to kick a ball into a goal.',train:'I also want a little train that goes choo-choo.',scarf:'I also want something cozy to wrap around my neck.',blocks:'I also want to build towers from stacking pieces.',robot:'I also want a little mechanical friend.',microscope:'I also want to see tiny things up close.',guitar:'I also want to strum musical strings.',chess:'I also want to play a board game with kings and queens.',dinosaur:'I also want a toy from the age of dinosaurs.',kite:'I also want to fly something on a string in the wind.',drum:'I also want to tap out rhythms with drumsticks.',tea:'I also want to share warm cups of tea.',yarn:'I also want colorful yarn to knit with.',doll:'I also want a little doll for pretend play.',rocket:'I also want a toy spaceship that blasts off.',basket:'I also want to carry snacks to the park for a picnic.',headphones:'I also want to listen to music without bothering anyone.'
};
people.forEach((p,i)=>{p.wants=[p.gift,...extraGifts[i]];p.wishes=[p.wish,...extraGifts[i].map(id=>wishClues[id])]});
const families=[
['The Evergreen family',[0,1,2]],['The Snowbell family',[3,4]],['The Gingerbread family',[5,6,7]],['The Pinecone family',[8,9]],['The Frost family',[10,11]],['The Holly family',[12,13,14]],['The Star family',[15,16]],['The Winterberry family',[17,18]],['The Snowflake family',[19,20]],['The Candlelight family',[21,22]],['The Merry family',[23,24]],['The North Star family',[25,26,27]]
].map(([name,ids])=>({name,members:ids.map(i=>people[i])}));
const wrappers=['#b63843','#287862','#3c78b7','#8953ad','#d58b31'];
const shuffle=arr=>{const copy=[...arr];for(let i=copy.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[copy[i],copy[j]]=[copy[j],copy[i]]}return copy};
let route=[],houseIndex=0,active=0,delivered=new Set(),total=0,selected=new Set(),choices=[],drafts=new Map(),color=wrappers[0],feedbackText='',finished=false, previousFirst=null;
const house=()=>route[houseIndex], person=()=>house().members[active];
function start(){
 const fs=shuffle(families).filter(f=>f.name!==previousFirst);const chosen=fs.slice(0,3);
 previousFirst=chosen[0].name; const taken=new Set(chosen.flatMap(f=>f.members.map(p=>p.name)));
 const singles=shuffle(people.filter(p=>!taken.has(p.name))).slice(0,3).map(p=>({name:p.name+'’s home',members:[p]}));
 route=[chosen[0],...shuffle([...chosen.slice(1),...singles])];
 houseIndex=0;active=0;delivered=new Set();drafts=new Map();total=0;finished=false;color=wrappers[0];
 $('familyPanel').classList.remove('hidden');$('workshop').classList.remove('hidden');$('complete').classList.add('hidden');loadPerson();
}
function loadPerson(){
 $('hintline').classList.add('hidden');
 const p=person();
 if(!drafts.has(p.name)){
  const wants=new Set(p.wants);
  const correct=gifts.filter(g=>wants.has(g.id));
  const possible=shuffle([...correct,...shuffle(gifts.filter(g=>!wants.has(g.id))).slice(0,9-correct.length)]);
  drafts.set(p.name,{selected:new Set(),choices:possible,color:wrappers[0]});
 }
 const draft=drafts.get(p.name);
 selected=draft.selected;choices=draft.choices;color=draft.color;
 feedbackText='Find all '+p.wants.length+' gifts from the letter!';render();
}
function setFeedback(t,kind=''){ $('feedback').textContent=t;$('feedback').className='feedback '+kind; }
function renderRoute(){
 const done=finished?route.length:houseIndex;
 $('progress').textContent=finished?'All houses visited!':('House '+(houseIndex+1)+' of '+route.length);
 $('score').textContent='🎁 '+total+' gift'+(total===1?'':'s')+' delivered';
 $('stops').replaceChildren(...route.map((h,i)=>{let el=document.createElement('div');el.className='stop '+(i<done?'done':i===houseIndex&&!finished?'active':'');el.textContent=i<done?'✓':i===houseIndex&&!finished?'🛷':'🏠';el.setAttribute('aria-label','House '+(i+1)+(i<done?' completed':i===houseIndex&&!finished?' current':''));return el;}));
}
function render(newlyWrapped=null){
 renderRoute();if(finished)return;
 const h=house(),p=person(),all=delivered.size===h.members.length,isGiven=delivered.has(active);
 $('houseType').textContent=h.members.length>1?'Family home':'Single recipient';
 $('houseName').textContent=h.name;$('houseSub').textContent=delivered.size+' of '+h.members.length+' people have their gifts';
 $('recipients').replaceChildren(...h.members.map((m,i)=>{const b=document.createElement('button');b.className='person '+(i===active?'active ':'')+(delivered.has(i)?'given':'');b.setAttribute('aria-pressed',String(i===active));b.innerHTML='<span class="face">'+m.face+'</span><span>'+m.name+(delivered.has(i)?' ✓':'')+'</span>';b.disabled=delivered.has(i);b.onclick=()=>{active=i;loadPerson()};return b;}));
 $('wish').replaceChildren(...p.wishes.map(w=>{const li=document.createElement('li');li.textContent=w;return li;}));
 $('signature').textContent='Love, '+p.name;
 $('hint').disabled=isGiven;
 $('workshopSub').textContent=all?'Everyone has their gifts!':isGiven?'The gifts were delivered with love.':'Pick '+p.wants.length+' presents for '+p.name+'. The elves will wrap them!';
 $('gifts').replaceChildren(...choices.map(g=>{
  const b=document.createElement('button');b.className='gift'+(selected.has(g.id)?' selected':'');b.setAttribute('aria-pressed',String(selected.has(g.id)));
  b.innerHTML='<span class="emoji">'+g.emoji+'</span><span>'+g.name+'</span>';b.disabled=isGiven;
  b.onclick=()=>{const adding=!selected.has(g.id);if(adding){selected.add(g.id)}else{selected.delete(g.id)}feedbackText=selected.size===0?'Find all '+p.wants.length+' gifts from the letter!':selected.size===p.wants.length?'Santa’s sack has '+selected.size+' wrapped gifts! Ready to deliver?':'Santa’s sack has '+selected.size+' of '+p.wants.length+' requested gifts.';render(adding?g.id:null)};return b;
 }));
 const packed=isGiven?[]:[...selected];
 $('bagCount').textContent=isGiven?'Delivered!':packed.length+' / '+p.wants.length+' packed';
 $('bagFor').textContent=isGiven?'Gifts delivered to '+p.name:'Presents for '+p.name;
 $('bagItems').replaceChildren(...(packed.length?packed.map(id=>{
  const g=gifts.find(g=>g.id===id),item=document.createElement('span');item.className='bag-item';item.textContent=g.emoji+' '+g.name;return item;
 }):[Object.assign(document.createElement('span'),{className:'bag-empty',textContent:isGiven?'The sack is empty. Great job, Santa!':'The elves will put wrapped gifts in here.'})]));
 $('bagArt').className='bag-art'+(packed.length?' full':'');
 $('bagArt').style.setProperty('--parcel-paper',color);
 $('sackParcels').replaceChildren(...packed.map((id,i)=>{
  const box=document.createElement('span');box.className='mini-parcel'+(newlyWrapped===id?' fresh':'');box.style.setProperty('--tilt',[-8,3,9][i%3]+'deg');return box;
 }));
 $('package').className='package'+(newlyWrapped?' wrapping':'');
 $('package').style.setProperty('--wrap',color);
 $('colors').replaceChildren(...wrappers.map((c,i)=>{const b=document.createElement('button');b.className='swatch';b.style.setProperty('--c',c);b.setAttribute('aria-pressed',String(color===c));b.setAttribute('aria-label',['Red','Green','Blue','Purple','Gold'][i]+' wrapping paper');b.disabled=isGiven;b.onclick=()=>{color=c;drafts.get(p.name).color=c;render()};return b;}));
 $('wrapLabel').textContent=isGiven?'Ready for the next wish!':selected.size?'Elves wrapped '+selected.size+' gift'+(selected.size===1?'':'s')+'!':'The elves are ready!';
 $('deliver').disabled=selected.size===0&&!isGiven;$('deliver').className='primary'+(isGiven?' next':'');
 $('deliver').textContent=all?(houseIndex===route.length-1?'Finish Christmas route':'Visit next house'):isGiven?'Choose the next person':'Deliver gifts';
 setFeedback(feedbackText,isGiven?'good':feedbackText.startsWith('Not quite')?'try':'');
}
$('deliver').onclick=()=>{
 if(delivered.has(active)){
  if(delivered.size===house().members.length){
   if(houseIndex===route.length-1){finish();return}houseIndex++;active=0;delivered=new Set();loadPerson();if(innerWidth<701)window.scrollTo({top:0,behavior:'smooth'});
  }else{active=house().members.findIndex((_,i)=>!delivered.has(i));loadPerson()}return;
 }
 if(selected.size===0)return;
 const wanted=person().wants,wrong=[...selected].filter(id=>!wanted.includes(id)),missing=wanted.filter(id=>!selected.has(id));
 if(wrong.length||missing.length){
  feedbackText=wrong.length?'Not quite! '+wrong.length+' gift'+(wrong.length===1?' doesn’t':'s don’t')+' match the letter. Tap again to take them out.':'Not quite! '+missing.length+' more gift'+(missing.length===1?'':'s')+' to find. Keep looking!';
  render();return;
 }
 delivered.add(active);total+=selected.size;feedbackText='✨ '+person().name+' loves all '+selected.size+' presents! Thank you, Santa!';$('hintline').classList.add('hidden');render();$('feedback').classList.remove('sparkle');void $('feedback').offsetWidth;$('feedback').classList.add('sparkle');
 if(innerWidth<701)$('feedback').scrollIntoView({behavior:'smooth',block:'nearest'});
};
$('hint').onclick=()=>{const gs=person().wants.map(id=>gifts.find(g=>g.id===id));$('hintline').textContent='An elf whispers: Look for '+gs.map(g=>g.emoji+' '+g.name.toLowerCase()).join(', ')+'!';$('hintline').classList.toggle('hidden')};
function finish(){finished=true;renderRoute();$('familyPanel').classList.add('hidden');$('workshop').classList.add('hidden');$('complete').classList.remove('hidden');$('finalStats').textContent='You delivered '+total+' thoughtful gifts to '+route.length+' happy homes. Merry Christmas!';window.scrollTo({top:0,behavior:'smooth'})}

const factoryRecipes=[
 ['teddy','🧶 🧵','sewing the soft teddy bear','adding the eyes and a little bow'],
 ['train','🪵 ⚙️','putting the train and wheels together','painting the little train'],
 ['robot','⚙️ 🔩','connecting the robot’s parts','painting its buttons and lights'],
 ['blocks','🪵 🧰','cutting and smoothing the building blocks','painting the blocks different colors'],
 ['doll','🧵 🧶','sewing the doll and its clothes','giving the doll a pretty outfit'],
 ['dinosaur','🧩 🪵','joining the dinosaur’s little pieces','painting its scales'],
 ['rocket','⚙️ 🧰','building the rocket and its fins','painting stars on the rocket'],
 ['kite','🧵 🪵','tying the kite’s frame and string','decorating the kite with bright colors']
].map(([id,parts,build,decorate])=>({...gifts.find(g=>g.id===id),parts,build,decorate}));
let factoryOpen=false,factoryStarted=false,factoryToy=factoryRecipes[0],factoryPhase=-1,factoryPaused=false,factoryTimer=null,factoryMade=0,factoryCompleted=[];
const factoryDurations=[1700,1100,2100,1800,1050];
const factoryBusy=()=>factoryPhase>=0&&factoryPhase<5;
function factoryStage(id,state,label,productId,product,kind=''){
 const el=$(id);el.className='factory-station '+state;
 const states={stationBuild:'buildState',stationDecorate:'decorateState',stationWrap:'factoryWrapState'};
 $(states[id]).textContent=label;
 $(productId).className='stage-product '+kind;$(productId).textContent=product;
}
function renderFactory(){
 const t=factoryToy,busy=factoryBusy(),phase=factoryPhase;
 $('factoryLine').className='factory-line'+(factoryPaused?' paused':'');
 factoryStage('stationBuild',phase===0||phase===1?'active':phase>=2?'done':'',phase===0?'Making…':phase===1?'Assembled!':phase>=2?'Done ✓':'Ready','buildProduct',phase===0?t.parts:phase===1?t.emoji:phase>=2?'✓':'🧰',phase===0?'parts':phase===1?'':'wait');
 factoryStage('stationDecorate',phase===2?'active':phase>=3?'done':'',phase===2?'Decorating…':phase>=3?'Done ✓':'Waiting','decorateProduct',phase===2?t.emoji:phase>=3?'✓':'🎨',phase===2?'':'wait');
 factoryStage('stationWrap',phase===3||phase===4?'active':phase===5?'done':'',phase===3?'Wrapping…':phase===4?'All wrapped!':phase===5?'Done ✓':'Waiting','wrapProduct',phase===3?t.emoji:phase>=4?'🎁':'🎀',phase>=3?'':'wait');
 const descriptions=['The first elf is '+t.build+'!','The '+t.name.toLowerCase()+' is assembled! Now it goes to the decorating elf.','The second elf is '+t.decorate+'.','The wrapping elf adds paper and ribbon.','The '+t.name.toLowerCase()+' is wrapped and ready for Santa!'];
 $('factoryStatus').textContent=phase===5?'🎁 '+t.name+' is on the ready shelf!':busy?(factoryPaused?'Paused. The elves are taking a little break.':descriptions[phase]):'Choose a toy and watch the elves make it.';
 $('beltToy').className='belt-toy'+(busy?'':' hidden');
 $('beltToy').textContent=phase===0?t.parts:phase>=4?'🎁':t.emoji;
 $('beltToy').style.left=(phase<=1?'11%':phase===2?'44%':phase===3?'71%':'85%');
 $('factoryToys').replaceChildren(...factoryRecipes.map(recipe=>{
  const b=document.createElement('button');b.className='factory-toy';b.setAttribute('aria-pressed',String(t.id===recipe.id));b.disabled=busy;b.innerHTML='<span>'+recipe.emoji+'</span><span>'+recipe.name+'</span>';
  b.onclick=()=>{factoryToy=recipe;factoryPhase=-1;factoryPaused=false;renderFactory()};return b;
 }));
 $('makeGift').disabled=busy;
 $('makeGift').textContent=busy?'Elves are working…':phase===5?'Make another '+t.name.toLowerCase():'Make '+t.name.toLowerCase();
 $('pauseFactory').disabled=!busy;$('pauseFactory').textContent=factoryPaused?'Resume':'Pause';
 $('factoryMade').textContent=factoryMade+' gift'+(factoryMade===1?'':'s')+' made';
 $('factoryReady').replaceChildren(...(factoryCompleted.length?factoryCompleted.slice(-8).reverse().map(g=>{
  const box=document.createElement('div');box.className='ready-gift';box.innerHTML='<span>🎁</span>'+g.emoji+' '+g.name;return box
 }):[Object.assign(document.createElement('span'),{className:'empty-shelf',textContent:'Wrapped toys will appear here.'})]));
}
function cancelFactoryTimer(){if(factoryTimer!==null){clearTimeout(factoryTimer);factoryTimer=null}}
function queueFactory(){
 cancelFactoryTimer();
 if(!factoryOpen||factoryPaused||!factoryBusy())return;
 factoryTimer=setTimeout(()=>{
  factoryTimer=null;factoryPhase++;
  if(factoryPhase===5){factoryMade++;factoryCompleted.push(factoryToy);factoryPaused=false}
  renderFactory();queueFactory();
 },factoryDurations[factoryPhase]);
}
function beginFactoryToy(){
 if(factoryBusy())return;
 factoryPhase=0;factoryPaused=false;renderFactory();queueFactory();
}
function openFactory(){
 factoryOpen=true;
 $('deliveryRoute').classList.add('hidden');$('main').classList.add('hidden');$('factoryPage').classList.remove('hidden');
 $('goFactory').textContent='🛷 Back to Santa’s deliveries';
 if(!factoryStarted){factoryStarted=true;beginFactoryToy()}
 else{factoryPaused=false;renderFactory();queueFactory()}
 window.scrollTo({top:0,behavior:'smooth'});
}
function closeFactory(){
 factoryOpen=false;cancelFactoryTimer();if(factoryBusy())factoryPaused=true;
 $('factoryPage').classList.add('hidden');$('deliveryRoute').classList.remove('hidden');$('main').classList.remove('hidden');
 $('goFactory').textContent='🧝 Go to Santa’s Gift Factory';
 window.scrollTo({top:0,behavior:'smooth'});
}
$('goFactory').onclick=()=>{if(secondOpen)closeSecond();factoryOpen?closeFactory():openFactory()};
$('makeGift').onclick=beginFactoryToy;
$('pauseFactory').onclick=()=>{if(!factoryBusy())return;factoryPaused=!factoryPaused;renderFactory();queueFactory()};
renderFactory();

const sorterToys=['teddy','train','robot','blocks','doll','dinosaur','rocket','kite','art','puzzle','soccer','book'].map(id=>gifts.find(g=>g.id===id));
const sorterLabels={teddy:'Teddy bear',train:'Train',robot:'Robot',blocks:'Blocks',doll:'Doll',dinosaur:'Dino',rocket:'Rocket',kite:'Kite',art:'Paint set',puzzle:'Puzzle',soccer:'Ball',book:'Books'};
const sorterColors=['#c33f4a','#347b61','#397baa','#9667a4','#bf8439'];
const sorterSpeeds={slow:10200,normal:7900,fast:5600};
let secondOpen=false,secondStarted=false,secondPaused=false,secondDone=false,secondListOpen=false,secondRAF=null,secondLastTick=null,secondSpawnClock=0,secondSerial=0,secondPacked=0,secondTotal=0,secondWants=new Map(),secondGifts=new Map(),secondDrag=null,secondWidth=0,secondHeight=0;
function beltMessage(message,kind=''){ $('beltMessage').textContent=message;$('beltMessage').className='second-message '+kind; }
function secondNeed(id){const p=secondWants.get(id);return p?p.need-p.have:0}
function newPackingList(){
 stopSecondLoop();cancelSecondDrag();
 secondGifts.forEach(g=>g.el.remove());secondGifts.clear();
 secondWants=new Map(shuffle(sorterToys).slice(0,5).map((g,i)=>[g.id,{toy:g,need:i===0||i===3?2:1,have:0}]));
 secondPacked=0;secondTotal=[...secondWants.values()].reduce((n,p)=>n+p.need,0);
 secondSerial=0;secondSpawnClock=0;secondDone=false;secondPaused=false;secondLastTick=null;
 $('beltResult').classList.add('hidden');$('beltPauseCover').classList.add('hidden');
 updatePackingList();beltMessage('Tap List to check the toys, then drag the matching gifts into Santa’s sack!');
 if(secondOpen){layoutConveyor();spawnSecondGift();startSecondLoop()}
}
function updatePackingList(){
 $('beltScore').textContent=secondPacked+' / '+secondTotal+' packed';
 $('paperProgress').textContent=secondPacked+' of '+secondTotal+' gifts packed';
 $('packingItems').replaceChildren(...[...secondWants.values()].map(p=>{
  const el=document.createElement('div');el.className='packing-item'+(p.have===p.need?' complete':'');
  el.innerHTML='<span class="toy-icon">'+p.toy.emoji+'</span><strong>'+p.toy.name+' × '+p.need+'</strong><span class="qty">'+(p.have===p.need?'✓ Packed':p.have+' of '+p.need+' packed')+'</span>';
  el.setAttribute('aria-label',p.toy.name+': '+p.have+' of '+p.need+' packed');return el;
 }));
 $('caughtStack').replaceChildren(...Array.from({length:Math.min(secondPacked,8)},()=>Object.assign(document.createElement('span'),{textContent:'🎁'})));
 $('beltPause').textContent=secondPaused?'Resume':'Pause';$('beltPause').disabled=secondDone;
}
function conveyorPoint(progress){
 const start={x:secondWidth*.245,y:secondHeight*.285},end={x:secondWidth*.875,y:secondHeight*.625};
 if(progress<0){const t=Math.max(0,Math.min(1,(progress+.09)/.09)),hand={x:Math.max(20,start.x-24),y:start.y-29};return {x:hand.x+(start.x-hand.x)*t,y:hand.y+(start.y-hand.y)*t}}
 const t=Math.max(0,Math.min(1,progress));return {x:start.x+(end.x-start.x)*t,y:start.y+(end.y-start.y)*t};
}
function layoutConveyor(){
 if(!secondOpen)return;
 const board=$('conveyorStage');
 secondWidth=board.clientWidth;secondHeight=board.clientHeight;if(!secondWidth||!secondHeight)return;
 const a=conveyorPoint(0),b=conveyorPoint(1),dx=b.x-a.x,dy=b.y-a.y,len=Math.hypot(dx,dy);
 const loader=$('loadingElf');loader.style.left=Math.max(4,a.x-(secondWidth<460?91:116))+'px';loader.style.top=Math.max(12,a.y-(secondWidth<460?81:94))+'px';
 const track=$('conveyorTrack');track.style.left=a.x+'px';track.style.top=a.y+'px';track.style.width=len+'px';track.style.transform='translateY(-50%) rotate('+Math.atan2(dy,dx)+'rad)';
 [0.18,0.78].forEach((t,i)=>{const q=conveyorPoint(t),leg=$('trackLeg'+(i+1));leg.style.left=(q.x-6)+'px';leg.style.top=q.y+'px';leg.style.height=Math.max(22,secondHeight*.72-q.y)+'px'});
 secondGifts.forEach(positionGift);
}
function positionGift(g){
 if(secondDrag&&secondDrag.g===g)return;
 const pos=conveyorPoint(g.progress);g.x=pos.x;g.y=pos.y;g.el.style.left=pos.x+'px';g.el.style.top=pos.y+'px';
}
function nextSorterToy(){
 const onBelt={};secondGifts.forEach(g=>{onBelt[g.toy.id]=(onBelt[g.toy.id]||0)+1});
 const stillMissing=[...secondWants.values()].filter(p=>p.need-p.have>(onBelt[p.toy.id]||0));
 const distractors=sorterToys.filter(g=>secondNeed(g.id)===0);
 // Guarantee remaining list items keep appearing, with unrelated presents between them.
 if(stillMissing.length&&(secondSerial%3!==1||!distractors.length))return stillMissing[Math.floor(Math.random()*stillMissing.length)].toy;
 if(distractors.length)return distractors[Math.floor(Math.random()*distractors.length)];
 return (stillMissing[0]||[...secondWants.values()].find(p=>p.have<p.need)).toy;
}
function spawnSecondGift(){
 if(secondDone||!secondOpen||secondPaused)return;
 const toy=nextSorterToy(),id=++secondSerial;
 const el=document.createElement('button');el.type='button';el.className='moving-gift';el.draggable=false;
 el.setAttribute('aria-label',toy.name+' gift. Drag to Santa’s sack, or press Enter to pack.');
 el.style.setProperty('--gift-paper',sorterColors[(id-1)%sorterColors.length]);
 el.innerHTML='<span class="present-box"><span class="present-bow">🎀</span><span class="present-tag">'+toy.emoji+'</span></span><span class="present-name">'+sorterLabels[toy.id]+'</span>';
 const g={id,toy,el,progress:-.09,x:0,y:0};secondGifts.set(id,g);$('movingGifts').appendChild(el);positionGift(g);
 el.addEventListener('pointerdown',e=>beginSecondDrag(g,e));
 el.addEventListener('pointermove',moveSecondDrag);
 el.addEventListener('pointerup',endSecondDrag);
 el.addEventListener('pointercancel',()=>{if(secondDrag?.g===g)cancelSecondDrag()});
 el.addEventListener('lostpointercapture',()=>{if(secondDrag?.g===g)cancelSecondDrag()});
 el.addEventListener('click',e=>{if(e.detail===0&&!secondDrag&&!secondPaused&&secondOpen&&!secondDone)packSecondGift(g)});
 $('loadingElf').classList.remove('loading');void $('loadingElf').offsetWidth;$('loadingElf').classList.add('loading');
}
function beginSecondDrag(g,e){
 if(!secondOpen||secondPaused||secondDone||secondListOpen||secondDrag||!secondGifts.has(g.id)||e.button>0)return;
 e.preventDefault();const rect=$('conveyorStage').getBoundingClientRect();
 secondDrag={g,pointerId:e.pointerId,offsetX:e.clientX-rect.left-g.x,offsetY:e.clientY-rect.top-g.y,x:g.x,y:g.y};
 g.el.classList.add('dragging');try{g.el.setPointerCapture(e.pointerId)}catch{}
}
function sackHit(clientX,clientY){
 const r=$('catchTarget').getBoundingClientRect();
 return clientX>=r.left-10&&clientX<=r.right+10&&clientY>=r.top-10&&clientY<=r.bottom+10;
}
function moveSecondDrag(e){
 if(!secondDrag||e.pointerId!==secondDrag.pointerId)return;
 e.preventDefault();const rect=$('conveyorStage').getBoundingClientRect(),d=secondDrag;
 d.x=e.clientX-rect.left-d.offsetX;d.y=e.clientY-rect.top-d.offsetY;
 d.g.el.style.left=d.x+'px';d.g.el.style.top=d.y+'px';
 $('catcher').classList.toggle('over',sackHit(e.clientX,e.clientY)||sackHit(d.x+rect.left,d.y+rect.top));
}
function cancelSecondDrag(){
 if(!secondDrag)return;
 const d=secondDrag;secondDrag=null;d.g.el.classList.remove('dragging');$('catcher').classList.remove('over');
 try{if(d.g.el.hasPointerCapture(d.pointerId))d.g.el.releasePointerCapture(d.pointerId)}catch{}
 if(secondGifts.has(d.g.id))positionGift(d.g);
}
function endSecondDrag(e){
 if(!secondDrag||e.pointerId!==secondDrag.pointerId)return;
 e.preventDefault();const d=secondDrag,rect=$('conveyorStage').getBoundingClientRect();
 const hit=sackHit(e.clientX,e.clientY)||sackHit(d.x+rect.left,d.y+rect.top);
 cancelSecondDrag();
 if(hit)packSecondGift(d.g);
}
function packSecondGift(g){
 if(!secondGifts.has(g.id)||secondDone||secondPaused||secondListOpen)return false;
 const p=secondWants.get(g.toy.id);
 if(!p||p.have>=p.need){beltMessage(p?'You’ve already packed enough '+sorterLabels[g.toy.id].toLowerCase()+'. Let this one go by.':g.toy.name+' isn’t on the list. Keep looking for the right toys!','wrong');return false}
 p.have++;secondPacked++;secondGifts.delete(g.id);g.el.remove();updatePackingList();
 $('catcher').classList.remove('flash');void $('catcher').offsetWidth;$('catcher').classList.add('flash');
 beltMessage('✓ '+g.toy.name+' packed! Great job, Santa!');
 if(secondPacked===secondTotal){
  secondDone=true;stopSecondLoop();cancelSecondDrag();secondGifts.forEach(item=>item.el.remove());secondGifts.clear();
  $('conveyorStage').classList.remove('running');$('beltResult').classList.remove('hidden');updatePackingList();
  beltMessage('🎉 Santa’s sack is full! Every gift on the list is packed.','win');
 }
 return true;
}
function stopSecondLoop(){
 if(secondRAF!==null)cancelAnimationFrame(secondRAF);
 secondRAF=null;secondLastTick=null;$('conveyorStage').classList.remove('running');
}
function secondTick(t){
 secondRAF=null;if(!secondOpen||secondPaused||secondDone||secondListOpen){secondLastTick=null;return}
 const dt=secondLastTick===null?0:Math.min(50,Math.max(0,t-secondLastTick));secondLastTick=t;
 const travel=sorterSpeeds[$('beltSpeed').value]||sorterSpeeds.slow;
 secondSpawnClock+=dt;
 if(secondSpawnClock>=travel*.25){secondSpawnClock=0;spawnSecondGift()}
 secondGifts.forEach(g=>{
  if(secondDrag?.g===g)return;
  g.progress+=dt/travel;
  if(g.progress>1.045){g.el.remove();secondGifts.delete(g.id);
   // Missing needed presents reappear naturally in nextSorterToy().
  }else positionGift(g);
 });
 secondRAF=requestAnimationFrame(secondTick);
}
function startSecondLoop(){
 if(!secondOpen||secondPaused||secondDone||secondListOpen)return;
 if(secondRAF===null){secondLastTick=null;secondRAF=requestAnimationFrame(secondTick)}
 $('conveyorStage').classList.add('running');
}
function pauseSecond(){
 if(secondDone)return;
 secondPaused=!secondPaused;cancelSecondDrag();
 $('beltPauseCover').classList.toggle('hidden',!secondPaused);updatePackingList();
 if(secondPaused)stopSecondLoop();else startSecondLoop();
}
function openSecond(){
 if(factoryOpen)closeFactory();
 secondOpen=true;
 $('deliveryRoute').classList.add('hidden');$('main').classList.add('hidden');$('factoryPage').classList.add('hidden');$('secondPage').classList.remove('hidden');
 $('goSecond').textContent='🛷 Back to Santa’s deliveries';
 if(!secondStarted){secondStarted=true;newPackingList()}
 else{layoutConveyor();if(!secondPaused&&!secondDone)startSecondLoop()}
 window.scrollTo({top:0,behavior:'smooth'});
}
function closeSecond(){
 secondOpen=false;stopSecondLoop();cancelSecondDrag();if(secondListOpen){secondListOpen=false;$('packingPaper').close()}$('secondPage').classList.add('hidden');$('deliveryRoute').classList.remove('hidden');$('main').classList.remove('hidden');
 $('goSecond').textContent='🎁 Go to second game';
 window.scrollTo({top:0,behavior:'smooth'});
}
function showPackingPaper(){
 if(!secondOpen||secondListOpen)return;
 secondListOpen=true;cancelSecondDrag();stopSecondLoop();updatePackingList();
 $('packingPaper').showModal();
}
function closePackingPaper(){
 if(secondListOpen)$('packingPaper').close();
}
$('openPackingList').onclick=showPackingPaper;
$('closePackingList').onclick=closePackingPaper;
$('packingPaper').addEventListener('close',()=>{
 secondListOpen=false;if(secondOpen&&!secondPaused&&!secondDone)startSecondLoop();
});
$('goSecond').onclick=()=>secondOpen?closeSecond():openSecond();
$('beltPause').onclick=pauseSecond;
$('beltRestart').onclick=newPackingList;
$('beltReplay').onclick=newPackingList;
$('beltSpeed').value='slow';
if(typeof ResizeObserver!=='undefined'){const conveyorObserver=new ResizeObserver(layoutConveyor);conveyorObserver.observe($('conveyorStage'))}
else window.addEventListener('resize',layoutConveyor);
$('again').onclick=start;$('help').onclick=()=>$('helpDialog').showModal();$('closeHelp').onclick=()=>$('helpDialog').close();
start();
