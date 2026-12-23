"use strict";
const styles={dress:{name:'Party dress',icon:'👗',path:'M171 61 Q210 77 249 61 L272 77 L309 126 L282 149 L260 119 L252 167 L264 197 Q289 248 340 392 Q210 429 80 392 Q131 248 156 197 L168 167 L160 119 L138 149 L111 126 L148 77 Z M187 63 Q210 100 233 63 Q210 111 187 63 Z'},shirt:{name:'T-shirt',icon:'👕',path:'M171 93 Q210 108 249 93 L281 109 L345 163 L309 208 L272 184 L272 343 Q210 357 148 343 L148 184 L111 208 L75 163 L139 109 Z M182 95 Q210 126 238 95 Q210 136 182 95 Z'},hoodie:{name:'Hoodie',icon:'🧥',path:'M171 112 Q153 36 210 36 Q267 36 249 112 L279 123 L320 254 L287 282 L273 221 L273 365 Q210 377 147 365 L147 221 L133 282 L100 254 L141 123 Z'},skirt:{name:'Twirl skirt',icon:'🩰',path:'M159 132 Q210 140 261 132 L274 180 Q300 244 354 350 Q210 402 66 350 Q120 244 146 180 Z'},pants:{name:'Pants',icon:'👖',path:'M147 79 Q210 90 273 79 L283 151 L295 401 L227 408 L210 229 L193 408 L125 401 L137 151 Z'},overalls:{name:'Overalls',icon:'🩳',path:'M157 64 L181 64 L181 131 L239 131 L239 64 L263 64 L263 172 L280 199 L305 345 L229 353 L210 276 L191 353 L115 345 L140 199 L157 172 Z'}};
const colors=[['Strawberry','#e68eb6'],['Cherry','#e45c65'],['Peach','#f8aa79'],['Buttercup','#f5d570'],['Mint','#86ccb1'],['Sky','#83bbe9'],['Lavender','#ae92e2'],['Lilac','#dac0f2'],['Ocean','#527fc8'],['Cream','#fff0d5'],['Chocolate','#99705b'],['Charcoal','#5b526a']];
const patternColors=[['White','#ffffff'],['Red','#db2e4d'],['Orange','#f58229'],['Yellow','#ffd230'],['Lime','#79c63d'],['Green','#119e70'],['Aqua','#159cb7'],['Blue','#265bd6'],['Purple','#773acb'],['Pink','#e92b96'],['Brown','#794a34'],['Black','#252436']];
const patterns=['Solid','Stripes','Polka dots','Hearts','Flowers','Checks'];
const stickers=['🎀','🌸','⭐','💗','🦋','🍓','🌈','🐱','🌙','🍒','💎','🐝'];
let hiddenBuiltins=[];
let stage='design',draft=fresh(),tool='🎀',sewingPatch=false,selectedPatch=null,wardrobe=[],customPatterns=[],patternEditor=null,showPutAway=false,putAwayMode=false;
try{wardrobe=JSON.parse(localStorage.getItem('little-fashion-wardrobe-v1')||'[]');if(!Array.isArray(wardrobe))wardrobe=[]}catch{}
try{customPatterns=JSON.parse(localStorage.getItem('little-fashion-patterns-v1')||'[]');if(!Array.isArray(customPatterns))customPatterns=[]}catch{}
try{const stored=JSON.parse(localStorage.getItem('little-fashion-hidden-builtins-v1')||'[]');if(Array.isArray(stored))hiddenBuiltins=[...new Set(stored.filter(p=>patterns.includes(p)))]}catch{}
draft=fresh();
function availableBuiltins(){return patterns.filter(p=>!hiddenBuiltins.includes(p))}
function saveHiddenBuiltins(){try{localStorage.setItem('little-fashion-hidden-builtins-v1',JSON.stringify(hiddenBuiltins));return true}catch{return false}}
function clone(v){return JSON.parse(JSON.stringify(v))}
function fresh(){return {style:'dress',color:'#e68eb6',pattern:availableBuiltins().includes('Hearts')?'Hearts':availableBuiltins()[0]||'Solid',patternColor:'#ffffff',decor:[],cut:0,sew:0,name:'',id:null}}
const $=s=>document.querySelector(s), canvas=$('#garment'),ctx=canvas.getContext('2d');
const path=d=>new Path2D(styles[d.style].path);
function draw(c,d,mode='decorate'){
 const a=c.getContext('2d'),w=c.width,h=c.height;a.clearRect(0,0,w,h);a.save();a.scale(w/420,h/460);
 // A dressmaker's hanger and little studio accents.
 a.strokeStyle='#af8eaa';a.lineWidth=2.5;a.lineCap='round';a.beginPath();a.moveTo(210,39);a.bezierCurveTo(210,25,226,26,226,14);a.bezierCurveTo(226,1,201,1,201,13);a.stroke();a.beginPath();a.moveTo(210,39);a.lineTo(119,91);a.quadraticCurveTo(108,99,126,99);a.lineTo(294,99);a.quadraticCurveTo(312,99,301,91);a.closePath();a.stroke();
 let p=path(d);
 if(mode==='make'&&d.cut<100){
 a.fillStyle=d.color;a.globalAlpha=.85;a.fillRect(57,56,306,359);a.globalAlpha=1;
 a.save();a.beginPath();a.rect(57,56,306,359);a.clip();fabric(a,d);a.restore();
 a.strokeStyle='#fff';a.lineWidth=4;a.setLineDash([8,7]);a.stroke(p);a.setLineDash([]);
 if(d.cut>0){a.save();a.clip(p,'evenodd');a.fillStyle='#ffffff4a';a.fillRect(0,0,420,460);a.restore()}
 a.save();a.clip(p,'evenodd');drawPatches(a,d);a.restore();
 a.fillStyle='#775265';a.font='bold 14px system-ui';a.textAlign='center';a.fillText('✂ Cut along the outline',210,439);
 }else{
 a.save();a.shadowColor='#7152724b';a.shadowBlur=16;a.shadowOffsetY=10;a.fillStyle=d.color;a.fill(p,'evenodd');a.restore();
 a.save();a.clip(p,'evenodd');a.fillStyle=d.color;a.fillRect(0,0,420,460);fabric(a,d);
 const g=a.createLinearGradient(80,0,340,0);g.addColorStop(0,'#38253f29');g.addColorStop(.22,'#ffffff27');g.addColorStop(.56,'#ffffff00');g.addColorStop(.9,'#6a49601f');g.addColorStop(1,'#39254028');a.fillStyle=g;a.fillRect(0,0,420,460);
 a.strokeStyle='#49354433';a.lineWidth=2;
 if(d.style==='dress'){a.beginPath();a.moveTo(166,181);a.quadraticCurveTo(210,190,254,181);a.stroke();for(let x of [150,180,240,270]){a.beginPath();a.moveTo(210+(x-210)*.28,191);a.quadraticCurveTo(x,310,x+(x-210)*.42,401);a.stroke()}}
 if(d.style==='skirt'){a.strokeRect(143,139,134,30);for(let x of [150,180,240,270]){a.beginPath();a.moveTo(210+(x-210)*.4,169);a.lineTo(x+(x-210)*.55,355);a.stroke()}}
 if(d.style==='shirt'){a.beginPath();a.moveTo(150,331);a.quadraticCurveTo(210,342,270,331);a.stroke()}
 if(d.style==='pants'){a.beginPath();a.moveTo(139,104);a.quadraticCurveTo(210,115,281,104);a.moveTo(210,111);a.lineTo(210,209);a.moveTo(148,124);a.quadraticCurveTo(180,136,173,157);a.moveTo(272,124);a.quadraticCurveTo(240,136,247,157);a.stroke()}
 if(d.style==='hoodie'){a.beginPath();a.arc(210,86,35,Math.PI,0);a.lineTo(244,121);a.quadraticCurveTo(210,140,176,121);a.closePath();a.stroke();a.beginPath();a.moveTo(190,127);a.lineTo(190,182);a.moveTo(230,127);a.lineTo(230,182);a.stroke();a.strokeRect(170,250,80,50)}
 if(d.style==='overalls'){a.strokeRect(183,146,54,53);a.beginPath();a.moveTo(210,218);a.lineTo(210,270);a.stroke();a.fillStyle='#fff3c1';a.beginPath();a.arc(169,134,5,0,Math.PI*2);a.arc(251,134,5,0,Math.PI*2);a.fill()}
 if(mode==='make'&&d.sew<100){a.setLineDash([5,5]);a.strokeStyle='#ffffffdc';a.lineWidth=5;a.stroke(p);a.setLineDash([])}
 drawPatches(a,d);
 a.restore();a.strokeStyle='#61415e88';a.lineWidth=2;a.stroke(p);
 if(mode==='make'&&d.sew<100){a.save();a.setLineDash([4,6]);a.lineWidth=2;a.strokeStyle='#fff';a.stroke(p);a.restore();a.font='bold 14px system-ui';a.fillStyle='#775265';a.textAlign='center';a.fillText('🧵 Stitch your fabric together!',210,439)}
 }
 if(c===canvas&&mode!=='design'&&selectedPatch&&d.decor.includes(selectedPatch)){
 a.save();a.beginPath();a.arc(selectedPatch.x,selectedPatch.y,27,0,Math.PI*2);
 a.strokeStyle='#fff';a.lineWidth=5;a.stroke();
 a.setLineDash([5,4]);a.lineWidth=2.5;a.strokeStyle='#65418a';a.stroke();a.restore();
 }
 a.restore()
}
// These patches are hand-drawn with solid colors rather than emoji fonts, so
// they look the same on iPad, phones, desktop and saved wardrobe thumbnails.
const patchNames={'🎀':'Bow','🌸':'Flower','⭐':'Star','💗':'Heart','🦋':'Butterfly','🍓':'Strawberry','🌈':'Rainbow','🐱':'Cat','🌙':'Moon','🍒':'Cherries','💎':'Gem','🐝':'Bee'};
function paintPatch(a,item,x,y,size=48){
 a.save();a.translate(x,y);a.scale(size/48,size/48);a.lineCap='round';a.lineJoin='round';
 const fill=(d,color,outline='#fff8e9',width=1.8)=>{const p=new Path2D(d);a.fillStyle=color;a.fill(p);if(outline){a.strokeStyle=outline;a.lineWidth=width;a.stroke(p)}};
 const line=(d,color,width=2)=>{a.strokeStyle=color;a.lineWidth=width;a.stroke(new Path2D(d))};
 const ellipse=(cx,cy,rx,ry,color,outline=null,width=1.5)=>{a.beginPath();a.ellipse(cx,cy,rx,ry,0,0,Math.PI*2);a.fillStyle=color;a.fill();if(outline){a.strokeStyle=outline;a.lineWidth=width;a.stroke()}};
 const dot=(cx,cy,r,color,outline)=>ellipse(cx,cy,r,r,color,outline);
 const blend=(...colors)=>{const g=a.createLinearGradient(-20,-20,20,20);colors.forEach((c,i)=>g.addColorStop(i/(colors.length-1),c));return g};
 switch(item){
 case '🎀':
  fill('M-5 4 L-15 22 L-8 18 L-3 22 L2 5 Z','#e84f83');fill('M5 4 L15 22 L8 18 L3 22 L-2 5 Z','#c92a69');
  fill('M-4 1 C-13 -13 -23 -15 -23 -3 C-25 10 -12 12 -3 5 Z',blend('#ffb3d6','#f34d8d','#ac3ce1'));
  fill('M4 1 C13 -13 23 -15 23 -3 C25 10 12 12 3 5 Z',blend('#ff719f','#d92f77','#842dc5'));
  line('M-8 1 Q-16 -4 -19 -2 M8 1 Q16 -4 19 -2','#ffa4c9',2);
  ellipse(0,2,6.5,7,'#ff8bb7','#fff1ef',1.5);break;
 case '🌸':
  for(let k=0;k<5;k++){a.save();a.rotate(k*Math.PI*2/5);ellipse(0,-11,8,12,'#f36f9e','#fff9f0',2);a.restore()}
  dot(0,0,7.5,'#ffdd73','#fff9f0');dot(-2,-2,1.8,'#fff3ba');break;
 case '⭐':{
  let d='';for(let i=0;i<10;i++){let r=i%2?10:22.5,t=-Math.PI/2+i*Math.PI/5;d+=(i?'L':'M')+(Math.cos(t)*r)+' '+(Math.sin(t)*r)+' '}fill(d+'Z',blend('#fff378','#ffc233','#ff8259'),'#fff5c1',2.5);
  line('M-11 -4 L-4 -6 L0 -15','#fff7aa',3);fill('M0 7 L12 17 L7 3 Z','#ed9b20',null);break}
 case '💗':
  fill('M0 20 C-4 14 -25 3 -22 -9 C-20 -22 -6 -23 0 -12 C7 -23 20 -21 22 -9 C25 3 4 14 0 20 Z',blend('#ffb4cb','#f13d88','#b42db2'),'#fff2e9',2.2);
  fill('M0 18 C8 6 18 -1 17 -10 Q23 -5 18 2 Q11 12 0 18 Z','#d52960',null);
  line('M-15 -9 Q-12 -15 -7 -12','#ffb4d4',3);break;
 case '🦋':
  fill('M-2 0 C-16 -25 -25 -20 -22 -6 Q-21 3 -9 5 C-22 14 -18 24 -8 19 Q-1 15 0 5 Z',blend('#ff8dca','#ad73ec','#528bdc'));
  fill('M2 0 C16 -25 25 -20 22 -6 Q21 3 9 5 C22 14 18 24 8 19 Q1 15 0 5 Z',blend('#ffb46a','#cf6be4','#6d6ddd'));
  fill('M-4 1 C-12 -10 -18 -15 -18 -6 Q-18 0 -9 2 Z','#ffb952',null);
  fill('M4 1 C12 -10 18 -15 18 -6 Q18 0 9 2 Z','#ffb952',null);
  dot(-12,12,3.5,'#73d6e3');dot(12,12,3.5,'#73d6e3');ellipse(0,1,3.5,12,'#56376b');
  line('M-1 -9 Q-4 -18 -9 -19 M1 -9 Q4 -18 9 -19','#56376b',1.7);break;
 case '🍓':
  fill('M0 -13 C-15 -20 -25 -7 -18 6 C-13 14 -5 22 0 23 C6 21 14 14 18 6 C25 -7 15 -20 0 -13 Z',blend('#ff8a92','#ee345c','#ad225e'));
  fill('M-2 -12 Q-13 -24 -17 -14 L-9 -7 L-3 -10 L0 -4 L4 -10 L10 -6 L18 -13 Q7 -20 2 -13 L3 -22 L-1 -21 Z',blend('#b2e968','#47b66d','#238752'));
  for(const [u,v] of [[-11,-2],[0,0],[11,-2],[-6,8],[6,8],[0,16]])ellipse(u,v,1.5,2.4,'#ffe2a2');
  line('M-15 1 Q-11 9 -7 12','#ff8890',2.3);break;
 case '🌈':{
  a.beginPath();a.arc(0,11,20,Math.PI,0);a.lineWidth=9;a.strokeStyle='#fff9eb';a.stroke();
  const stripes=['#ef5a71','#f7aa45','#f5d753','#63c995','#65abe6','#a98be5'];
  for(let i=0;i<stripes.length;i++){a.beginPath();a.arc(0,11,20-i*3,Math.PI,0);a.strokeStyle=stripes[i];a.lineWidth=3.5;a.stroke()}
  for(const cx of [-17,17]){ellipse(cx-3,13,5,5,'#fff8ec','#c7dced');ellipse(cx+3,13,5,5,'#fff8ec','#c7dced')}
  break}
 case '🐱':
  fill('M-17 -5 L-21 -22 L-6 -13 Q0 -15 6 -13 L21 -22 L17 -5 Q24 3 18 13 Q12 22 0 22 Q-20 21 -22 6 Z',blend('#fff0a6','#ffc36b','#f09b6b'),'#fff4db',2);
  fill('M-17 -16 L-13 -7 L-8 -11 Z','#ef94aa',null);fill('M17 -16 L13 -7 L8 -11 Z','#ef94aa',null);
  line('M0 -12 L0 -5 M-5 -11 L-4 -7 M5 -11 L4 -7','#d58b45',2);
  ellipse(-8,1,2.6,3.5,'#583d4d');ellipse(8,1,2.6,3.5,'#583d4d');dot(-13,7,3,'#ed93a1');dot(13,7,3,'#ed93a1');
  ellipse(0,6,3.5,2.6,'#df737e');line('M0 8 V11 Q-4 15 -7 11 M0 11 Q4 15 7 11','#684c55',1.6);break;
 case '🌙':
  fill('M11 -21 C-6 -26 -23 -12 -22 4 C-20 21 -3 26 11 18 C-6 16 -10 2 -4 -10 Q1 -18 11 -21 Z',blend('#fff4a0','#ffc83b','#f6a43a'),'#fff6bc',2);
  line('M-15 -2 Q-15 10 -5 15','#ffe991',2.8);
  fill('M13 -12 L15 -6 L21 -5 L16 -1 L17 5 L12 2 L7 5 L8 -1 L3 -5 L10 -6 Z','#c69ff4','#fffafd',1.5);
  dot(19,10,2.5,'#8ccae9','#fffafd');break;
 case '🍒':
  line('M-10 2 Q-7 -11 4 -21 M11 4 Q11 -10 4 -21','#538d59',3.5);
  fill('M3 -19 Q14 -25 22 -17 Q13 -10 3 -19 Z','#6fc979','#fff7e9',1.5);
  dot(-11,10,10.5,blend('#ff8c9c','#ed3d5a','#d52561'),'#fff2e8');dot(12,10,10.5,blend('#ff8a97','#d92d72','#a91d62'),'#fff2e8');
  ellipse(-14,6,2.5,3.5,'#ffadb8');ellipse(9,6,2.5,3.5,'#f5809d');break;
 case '💎':
  fill('M-13 -19 H13 L23 -5 L0 23 L-23 -5 Z',blend('#b6fff4','#64c9ec','#8b64df'),'#fff5ed',2);
  fill('M-13 -19 L-6 -5 L-23 -5 Z','#b7f0ff','#eafaff',1);fill('M13 -19 L6 -5 L23 -5 Z','#a0b5f7','#eafaff',1);
  fill('M-6 -5 L0 23 L-23 -5 Z','#3e9bdb','#c1eaff',1);fill('M6 -5 L0 23 L23 -5 Z','#6d80db','#c1eaff',1);
  fill('M-13 -19 H13 L6 -5 H-6 Z','#d5f7ff','#eafaff',1);fill('M-6 -5 H6 L0 23 Z','#9be4f3','#d6f9ff',1);break;
 case '🐝':{
  fill('M-4 -4 C-25 -23 -25 -5 -14 1 L-5 5 Z','#c0e8f7','#fff',1.7);fill('M4 -4 C25 -23 25 -5 14 1 L5 5 Z','#c0e8f7','#fff',1.7);
  const body=new Path2D('M0 -9 C16 -9 19 8 10 18 Q0 27 -10 18 C-19 8 -16 -9 0 -9 Z');
  a.fillStyle=blend('#fff58e','#ffcd49','#f8a634');a.fill(body);a.save();a.clip(body);a.fillStyle='#5b4d58';a.fillRect(-18,1,36,6);a.fillRect(-18,14,36,5);a.restore();a.strokeStyle='#fff3d1';a.lineWidth=1.6;a.stroke(body);
  dot(-5,-2,1.6,'#51404d');dot(5,-2,1.6,'#51404d');line('M-5 -8 Q-8 -17 -12 -16 M5 -8 Q8 -17 12 -16','#51404d',2);dot(-12,-16,2,'#51404d');dot(12,-16,2,'#51404d');break}
 default:dot(0,0,12,'#d987c9','#fff');
 }
 a.restore()
}
function drawPatches(a,d){for(const p of d.decor)paintPatch(a,p.item,p.x,p.y)}
function drawPatchIcons(){for(const c of document.querySelectorAll('[data-patch-paint]')){const a=c.getContext('2d');a.clearRect(0,0,c.width,c.height);paintPatch(a,c.dataset.patchPaint,c.width/2,c.height/2,50)}}
// The fabric and print have independent colors. Older wardrobe items retain
// their original translucent white print until a new color is chosen.
const TILE=240,REPEAT=120;
const motifTools=[['pen','✏️ Draw'],['heart','♥ Heart'],['star','★ Star'],['flower','✿ Flower'],['dot','● Dot'],['diamond','◆ Diamond'],['moon','☾ Moon']];
function motif(a,m){
 a.save();a.fillStyle=m.color;a.strokeStyle=m.color;
 if(m.type==='pen'){
  const points=m.points||[];if(points.length){a.lineWidth=11;a.lineCap='round';a.lineJoin='round';a.beginPath();a.moveTo(points[0].x,points[0].y);for(const p of points.slice(1))a.lineTo(p.x,p.y);a.stroke();if(points.length===1){a.beginPath();a.arc(points[0].x,points[0].y,5.5,0,Math.PI*2);a.fill()}}
 } else {
  a.translate(m.x,m.y);
  if(m.type==='heart')a.fill(new Path2D('M0 19 C-7 9 -32 -3 -27 -16 Q-20 -33 0 -17 Q20 -33 27 -16 C32 -3 7 9 0 19 Z'));
  else if(m.type==='star'){a.beginPath();for(let i=0;i<10;i++){const r=i%2?12:26,t=-Math.PI/2+i*Math.PI/5;const x=Math.cos(t)*r,y=Math.sin(t)*r;i?a.lineTo(x,y):a.moveTo(x,y)}a.closePath();a.fill()}
  else if(m.type==='flower'){for(let k=0;k<5;k++){a.beginPath();a.ellipse(Math.cos(k*1.256)*14,Math.sin(k*1.256)*14,11,11,0,0,Math.PI*2);a.fill()}a.fillStyle='#ffdd73';a.beginPath();a.arc(0,0,6.5,0,Math.PI*2);a.fill()}
  else if(m.type==='diamond')a.fill(new Path2D('M0 -26 L23 0 L0 26 L-23 0 Z'));
  else if(m.type==='moon')a.fill(new Path2D('M12 -26 C-12 -29 -27 -9 -24 10 C-21 26 -4 28 12 19 C-7 18 -14 5 -8 -10 Q0 -23 12 -26 Z'));
  else {a.beginPath();a.arc(0,0,15,0,Math.PI*2);a.fill()}
 }
 a.restore()
}
function patternTile(p,ink=null){
 const tile=document.createElement('canvas');tile.width=REPEAT;tile.height=REPEAT;
 const a=tile.getContext('2d');a.scale(REPEAT/TILE,REPEAT/TILE);
 for(const m of p?.marks||[])motif(a,ink?{...m,color:ink}:m);return tile
}
function allCustomPatterns(){
 const list=customPatterns.slice();if(draft.customPattern&&!list.some(p=>p.id===draft.customPattern.id))list.push(draft.customPattern);return list
}
function customChoices(){return allCustomPatterns().filter(p=>!p.archived)}
function putAwayPatterns(){return [...hiddenBuiltins.map(name=>({id:name,name,builtin:true})),...customPatterns.filter(p=>p.archived)]}
function savePatternCollection(){try{localStorage.setItem('little-fashion-patterns-v1',JSON.stringify(customPatterns));return true}catch{return false}}
function selectedPatternIsPutAway(){return !!customPatterns.find(p=>p.id===draft.customPattern?.id&&p.archived)}
function putAwayPattern(id,builtin=false){
 let saved=false,name;
 if(builtin){
  if(!availableBuiltins().includes(id))return;
  hiddenBuiltins.push(id);name=id;saved=saveHiddenBuiltins()
 }else{
  const choice=customChoices().find(p=>p.id===id);if(!choice)return;
  let p=customPatterns.find(v=>v.id===id);
  if(!p){p=clone(choice);customPatterns.unshift(p)}
  p.archived=true;name=p.name;saved=savePatternCollection()
 }
 putAwayMode=false;showPutAway=true;render();
 // Keep the current outfit, and show the actual moved card immediately.
 $('#archiveBox')?.scrollIntoView({block:'nearest'});
 say(saved?name+' was put away!':name+' was put away for this visit.')
}
function togglePutAwayMode(){
 if(putAwayMode){putAwayMode=false;render();return}
 if(!customChoices().length&&!availableBuiltins().length){showPutAway=true;render();say('All patterns are already put away.');return}
 putAwayMode=true;showPutAway=false;render();
}
function putAwayControls(){
 return '<div class="row collection-actions put-away-actions"><button class="'+(putAwayMode?'on':'primary')+'" id="startPutAway" aria-pressed="'+putAwayMode+'">'+(putAwayMode?'✕ Cancel put away':'📦 Put away a pattern')+'</button><button id="togglePutAway" class="secondary" aria-expanded="'+showPutAway+'">📦 Put-away patterns ('+putAwayPatterns().length+')</button></div>'+
 (putAwayMode?'<div class="notice put-away-hint" role="status">Tap any pattern below to put it away.</div>':'<p class="hint put-away-description">You can put away both ready-made patterns and your own patterns.</p>')
}
function restorePattern(id,builtin=false){
 let saved;
 if(builtin){
  if(!hiddenBuiltins.includes(id))return;
  hiddenBuiltins=hiddenBuiltins.filter(p=>p!==id);saved=saveHiddenBuiltins()
 }else{
  const p=customPatterns.find(v=>v.id===id&&v.archived);if(!p)return;
  p.archived=false;saved=savePatternCollection()
 }
 putAwayMode=false;render();
 say(saved?'Pattern restored to your collection!':'Pattern restored for this visit.')
}
function setPatternInk(c){if(draft.pattern==='Custom')draft.customInk=c;else draft.patternColor=c;resetSew()}
function copyCurrentPattern(){if(!draft.customPattern)return;
 const p=clone(draft.customPattern);if(draft.customInk)p.marks=p.marks.map(m=>({...m,color:draft.customInk}));openPatternEditor(p)
}
function fabric(a,d){
 a.save();if(d.pattern==='Custom'&&d.customPattern){const repeat=a.createPattern(patternTile(d.customPattern,d.customInk),'repeat');if(repeat){a.fillStyle=repeat;a.fillRect(0,0,420,460)}a.restore();return}const ink=d.patternColor||'#ffffff78';a.fillStyle=ink;a.strokeStyle=ink;
 if(d.pattern==='Stripes'){for(let x=-450;x<450;x+=35){a.save();a.translate(x,0);a.rotate(-.23);a.fillRect(0,0,13,650);a.restore()}}
 if(d.pattern==='Polka dots'){for(let y=15;y<470;y+=29)for(let x=12;x<435;x+=29){a.beginPath();a.arc(x+(Math.floor(y/29)%2)*9,y,5.3,0,Math.PI*2);a.fill()}}
 if(d.pattern==='Hearts'){
  const heart=new Path2D('M0 6 C-3 2 -11 -2 -9 -7 Q-6 -12 0 -6 Q6 -12 9 -7 C11 -2 3 2 0 6 Z');
  for(let y=17;y<470;y+=34)for(let x=10;x<435;x+=38){a.save();a.translate(x+(Math.round(y/34)%2)*12,y);a.fill(heart);a.restore()}
 }
 if(d.pattern==='Flowers'){for(let y=16;y<470;y+=42)for(let x=12;x<435;x+=42){let xx=x+(Math.round(y/42)%2)*15;a.fillStyle=d.patternColor||'#ffffff8c';for(let k=0;k<5;k++){a.beginPath();a.arc(xx+Math.cos(k*1.256)*5.8,y+Math.sin(k*1.256)*5.8,4.8,0,Math.PI*2);a.fill()}a.fillStyle=d.patternColor?'#ffe9a0':'#ffe1a0';a.beginPath();a.arc(xx,y,2.8,0,Math.PI*2);a.fill()}}
 if(d.pattern==='Checks'){
  if(d.patternColor){const q=19;for(let y=0;y<460;y+=q)for(let x=0;x<420;x+=q){if((x/q+y/q)%2===0)a.fillRect(x,y,q,q)}}
  else for(let i=0;i<460;i+=40){a.fillRect(i,0,20,460);a.fillRect(0,i,420,20)}
 }
 a.restore()
}
function drawPrintPreviews(){for(const c of document.querySelectorAll('[data-print-preview],[data-custom-preview]')){const a=c.getContext('2d');a.clearRect(0,0,c.width,c.height);a.fillStyle=draft.color;a.fillRect(0,0,c.width,c.height);a.save();const cp=allCustomPatterns().find(p=>p.id===c.dataset.customPreview);const scale=cp?0.38:0.8;a.scale(scale,scale);fabric(a,{...draft,pattern:cp?'Custom':c.dataset.printPreview,customPattern:cp,customInk:null});a.restore()}}
function patternCards(){
 const tag=putAwayMode?'<span class="put-away-label">📦 Put away</span>':'';
 return availableBuiltins().map(p=>'<button class="pattern '+(putAwayMode?'put-away-target':draft.pattern===p?'on':'')+'" data-pattern="'+p+'"><canvas class="fabric" width="140" height="46" data-print-preview="'+p+'" aria-hidden="true"></canvas>'+p+tag+'</button>').join('')+
 '<button class="pattern make-pattern" id="makePattern" '+(putAwayMode?'disabled':'')+'><span class="make-pattern-art">✏️ ＋</span>Make your own pattern</button>'+
 customChoices().map(p=>'<button class="pattern '+(putAwayMode?'put-away-target':draft.pattern==='Custom'&&draft.customPattern?.id===p.id?'on':'')+'" data-custom-pattern="'+esc(p.id)+'"><canvas class="fabric" width="140" height="46" data-custom-preview="'+esc(p.id)+'" aria-hidden="true"></canvas><span class="pattern-name">'+esc(p.name)+'</span>'+tag+'</button>').join('')
}
function archivedGallery(){
 const hidden=putAwayPatterns();
 return showPutAway?'<section id="archiveBox" class="archive-box"><h3>Put-away patterns</h3><p class="hint">These patterns are safe here. Restore one whenever you want to use it again.</p>'+
 (hidden.length?'<div class="patterns">'+hidden.map(p=>'<div class="archived-pattern"><canvas class="fabric" width="140" height="46" '+(p.builtin?'data-print-preview':'data-custom-preview')+'="'+esc(p.id)+'" aria-hidden="true"></canvas><strong class="pattern-name">'+esc(p.name)+'</strong><button class="secondary" data-restore-pattern="'+esc(p.id)+'" '+(p.builtin?'data-builtin="true"':'')+' aria-label="Restore '+esc(p.name)+'">Restore</button></div>').join('')+'</div>':'<p class="hint">No patterns put away yet.</p>')+'</section>':''
}
function patternColorControls(){
 const isCustom=draft.pattern==='Custom'&&draft.customPattern;
 const ink=isCustom?draft.customInk:(draft.patternColor||'#ffffff');
 return '<h3>Pattern color</h3><p class="hint">'+(isCustom?'Choose a new color for this outfit, or keep the original drawing colors. Your saved pattern stays the same.':'Choose a color for the print, separate from the fabric color.'+(draft.pattern==='Solid'?' Pick a print above to see it.':''))+'</p>'+
 (isCustom?'<div class="row original-row"><button id="originalInk" class="'+(!ink?'on':'secondary')+'" aria-pressed="'+!ink+'">🌈 Original colors</button></div>':'')+
 '<div class="swatches pattern-swatches">'+patternColors.map(([n,c])=>'<button title="'+n+' print" aria-label="Pattern color: '+n+'" class="swatch '+(ink===c?'on':'')+'" style="background:'+c+'" data-pattern-color="'+c+'"></button>').join('')+'</div><div class="row" style="margin-top:7px"><label for="customPattern">Make your own pattern color:</label><input id="customPattern" type="color" class="customcolor" value="'+(ink||'#ffffff')+'"></div>'+
 (isCustom?'<div class="row collection-actions"><button class="secondary" id="copyPattern">Copy &amp; edit pattern</button>'+(selectedPatternIsPutAway()?'<button class="secondary" data-restore-pattern="'+esc(draft.customPattern.id)+'">Restore to collection</button>':'')+'</div>':'')
}
function esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function sync(){draw(canvas,draft,stage);drawPrintPreviews();$('#garmentName').textContent=styles[draft.style].name;$('#garmentStatus').textContent=stage==='design'?'Pick your style and fabric!':stage==='make'?(draft.sew===100?'Ready to decorate!':draft.cut<100?'Time to cut the fabric!':'Time to sew your clothes!'):'Tap your clothes to add a decoration.';$('#previewLabel').textContent=stage==='design'?'Design preview':stage==='make'?'Sewing table':'Decoration station';if(stage==='make'&&sewingPatch||stage==='decorate'){if(selectedPatch)$('#garmentStatus').textContent=selectedPatch.item+' selected — tap another spot or drag it!';else $('#garmentStatus').textContent='Tap any patch to select and move it.';}canvas.style.cursor=selectedPatch?'grab':(stage==='decorate'||(stage==='make'&&sewingPatch))?'crosshair':'pointer';canvas.style.touchAction=stage!=='design'&&selectedPatch?'none':'manipulation';$('#count').textContent=wardrobe.length}
function patchTray(active){return '<div class="stickers">'+stickers.map(v=>'<button class="sticker '+(active&&tool===v?'on':'')+'" data-sticker="'+v+'" aria-pressed="'+(active&&tool===v)+'" aria-label="Choose '+patchNames[v]+'"><canvas width="60" height="60" class="patch-icon" data-patch-paint="'+v+'" aria-hidden="true"></canvas></button>').join('')+'</div><div class="row" style="margin-top:12px"><button id="undo" '+(!draft.decor.length?'disabled':'')+'>↶ Undo patch</button><button id="clear" '+(!draft.decor.length?'disabled':'')+'>Clear patches</button></div>'}
function render(){document.querySelectorAll('[data-stage]').forEach(b=>{b.classList.toggle('on',b.dataset.stage===stage);b.setAttribute('aria-current',b.dataset.stage===stage?'step':'false')});const el=$('#controls');
 if(stage==='design'){
 el.innerHTML='<h2>Choose your style</h2><p class="hint">What would you like to make?</p><div class="choices">'+Object.entries(styles).map(([k,v])=>'<button class="choice '+(draft.style===k?'on':'')+'" data-style="'+k+'"><span class="emoji">'+v.icon+'</span>'+v.name+'</button>').join('')+'</div><h3>Fabric color</h3><div class="swatches">'+colors.map(([n,c])=>'<button title="'+n+'" aria-label="'+n+'" class="swatch '+(draft.color===c?'on':'')+'" style="background:'+c+'" data-color="'+c+'"></button>').join('')+'</div><div class="row" style="margin-top:7px"><label for="custom">Make your own color:</label><input id="custom" type="color" class="customcolor" value="'+draft.color+'"></div><h3>Fabric print</h3>'+putAwayControls()+'<div class="patterns">'+patternCards()+'</div>'+archivedGallery()+patternColorControls()+'<div class="foot"><button id="random" class="secondary">🎲 Surprise me</button><button id="next" class="primary">Cut & sew</button></div>';
 }else if(stage==='make'){
 el.innerHTML='<h2>Let’s make it!</h2><p class="hint">Cut your chosen fabric, then sew the pieces together. Tap the tools until your clothes are finished.</p><div class="toolgrid"><div class="toolcard"><span class="emoji">✂️</span><h3>Cut the fabric</h3><div class="progress"><span style="width:'+draft.cut+'%"></span></div><strong>'+draft.cut+'%</strong><button id="cut" class="primary" '+(draft.cut===100?'disabled':'')+'>'+(draft.cut===100?'✓ Cut!':'Snip!')+'</button></div><div class="toolcard"><span class="emoji">🧵</span><h3>Sew the pieces</h3><div class="progress"><span style="width:'+draft.sew+'%"></span></div><strong>'+draft.sew+'%</strong><button id="sew" class="primary" '+(draft.cut<100||draft.sew===100?'disabled':'')+'>'+(draft.sew===100?'✓ Sewn!':'Stitch!')+'</button></div></div><div class="notice">'+(draft.sew===100?'✨ Your clothes are ready!':'Tip: Use the scissors and thread to make your outfit. Pick a patch to decorate it.')+'</div><h3>Colorful patches</h3><p class="hint">'+(sewingPatch?(selectedPatch?selectedPatch.item+' selected! Tap another spot or drag it.':'Tap a decoration on the clothes to select it.')+' Use Snip! or Stitch! to keep sewing.':'Tap a patch below to add it. Tap any patch on your clothes to select and move it.')+'</p>'+patchTray(sewingPatch)+'<div class="foot"><button id="prev">Back to design</button><button id="next" class="primary" '+(draft.sew<100?'disabled':'')+'>Decorate!</button></div>';
 }else{
 el.innerHTML='<h2>Colorful patches</h2><p class="hint">Tap a patch below to add it. Tap any patch on your clothes, then tap a new spot or drag it to move it!</p>'+patchTray(true)+'<h3>Name your outfit</h3><input class="nameinput" id="outfitName" maxlength="60" placeholder="My wonderful outfit" value="'+esc(draft.name)+'"><div class="foot"><button id="prev">Back to design</button><button id="save" class="primary">Save to wardrobe</button></div>';
 }
 drawPatchIcons();sync()
}
function switchStage(s){putAwayMode=false;if(s==='decorate'&&draft.sew<100){stage='make';render();say('Cut and sew your outfit first!');return}stage=s;sewingPatch=false;selectedPatch=null;render()}
function say(s){let t=$('#toast');t.textContent=s;t.classList.add('show');clearTimeout(say.timer);say.timer=setTimeout(()=>t.classList.remove('show'),2200)}
function celebrate(){let c=$('#confetti');c.innerHTML='';for(let i=0;i<38;i++){const e=document.createElement('i');e.style.left=Math.random()*100+'%';e.style.background=colors[i%colors.length][1];e.style.animationDelay=Math.random()*.35+'s';c.append(e)}setTimeout(()=>c.innerHTML='',2300)}
function resetSew(){draft.cut=0;draft.sew=0;selectedPatch=null}
function cut(){if(draft.cut<100){draft.cut=Math.min(100,draft.cut+20);if(draft.cut===100)say('Fabric cut! Time to sew.');render()}}
function sew(){if(draft.cut===100&&draft.sew<100){draft.sew=Math.min(100,draft.sew+20);if(draft.sew===100){say('You made your own clothes!');celebrate()}render()}}
function save(){draft.name=$('#outfitName')?.value.trim()||draft.name||styles[draft.style].name;draft.id=draft.id||Date.now().toString(36)+Math.random().toString(36).slice(2);const copy=JSON.parse(JSON.stringify(draft));let i=wardrobe.findIndex(d=>d.id===draft.id);if(i<0)wardrobe.unshift(copy);else wardrobe[i]=copy;try{localStorage.setItem('little-fashion-wardrobe-v1',JSON.stringify(wardrobe));say('Saved to your wardrobe!')}catch{say('Saved for this visit only.')}celebrate();sync();showWardrobe()}
function showWardrobe(){putAwayMode=false;selectedPatch=null; $('#studio').hidden=true;$('.tabs').hidden=true;$('#wardrobe').hidden=false;const grid=$('#wardrobeGrid');grid.innerHTML='';if(!wardrobe.length){grid.innerHTML='<div class="empty">Your wardrobe is empty. Let’s make something!</div>';return}for(let i=0;i<wardrobe.length;i++){const d=wardrobe[i];if(!styles[d.style])continue;const card=document.createElement('article');card.className='wardrobe-card';const cv=document.createElement('canvas');cv.width=210;cv.height=230;card.append(cv);draw(cv,d);const title=document.createElement('h3');title.textContent=d.name||styles[d.style].name;card.append(title);const row=document.createElement('div');row.className='row';const edit=document.createElement('button');edit.className='secondary';edit.textContent='Edit outfit';edit.onclick=()=>{draft=JSON.parse(JSON.stringify(d));stage='decorate';showStudio()};const dup=document.createElement('button');dup.textContent='Copy';dup.onclick=()=>{draft=JSON.parse(JSON.stringify(d));draft.id=null;draft.name=d.name+' copy';stage='decorate';showStudio()};row.append(edit,dup);card.append(row);grid.append(card)}}
function showStudio(){$('#studio').hidden=false;$('.tabs').hidden=false;$('#wardrobe').hidden=true;render()}
function newOutfit(){putAwayMode=false;draft=fresh();tool='🎀';sewingPatch=false;selectedPatch=null;stage='design';showStudio();say('A fresh new outfit!')}
$('.tabs').addEventListener('click',e=>{const b=e.target.closest('[data-stage]');if(b)switchStage(b.dataset.stage)});
$('#controls').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
 if(b.dataset.style){if(draft.style!==b.dataset.style){draft.style=b.dataset.style;draft.decor=[];resetSew()}render()}
 else if(b.dataset.color){draft.color=b.dataset.color;resetSew();render()}
 else if(b.dataset.pattern){if(putAwayMode){putAwayPattern(b.dataset.pattern,true);return}draft.pattern=b.dataset.pattern;draft.customPattern=null;draft.customInk=null;resetSew();render()}
 else if(b.dataset.customPattern){if(putAwayMode){putAwayPattern(b.dataset.customPattern);return}const p=customChoices().find(p=>p.id===b.dataset.customPattern);if(p){draft.pattern='Custom';draft.customPattern=clone(p);draft.customInk=null;resetSew();render()}}
 else if(b.id==='makePattern')openPatternEditor();
 else if(b.id==='copyPattern'){putAwayMode=false;render();copyCurrentPattern()}
 else if(b.id==='startPutAway')togglePutAwayMode();
 else if(b.id==='togglePutAway'){putAwayMode=false;showPutAway=!showPutAway;render();if(showPutAway)$('#archiveBox')?.scrollIntoView({block:'nearest'})}
 else if(b.dataset.restorePattern)restorePattern(b.dataset.restorePattern,b.dataset.builtin==='true');
 else if(b.id==='originalInk'){draft.customInk=null;resetSew();render()}
 else if(b.dataset.patternColor){setPatternInk(b.dataset.patternColor);render()}
 else if(b.dataset.sticker){tool=b.dataset.sticker;sewingPatch=stage==='make';addSticker()}
 else if(b.id==='random'){putAwayMode=false;draft.style=Object.keys(styles)[Math.floor(Math.random()*Object.keys(styles).length)];draft.color=colors[Math.floor(Math.random()*colors.length)][1];const prints=availableBuiltins();draft.pattern=prints[Math.floor(Math.random()*prints.length)]||'Solid';draft.customPattern=null;draft.customInk=null;draft.patternColor=patternColors[Math.floor(Math.random()*patternColors.length)][1];draft.decor=[];resetSew();render()}
 else if(b.id==='next')switchStage(stage==='design'?'make':'decorate');else if(b.id==='prev')switchStage('design');else if(b.id==='cut')cut();else if(b.id==='sew')sew();
 else if(b.id==='undo'){draft.decor.pop();selectedPatch=null;render()}else if(b.id==='clear'){draft.decor=[];selectedPatch=null;render()}else if(b.id==='save')save()
});
$('#controls').addEventListener('input',e=>{if(e.target.id==='custom'){draft.color=e.target.value;resetSew();sync()}if(e.target.id==='customPattern'){setPatternInk(e.target.value);sync()}if(e.target.id==='outfitName')draft.name=e.target.value});
$('#controls').addEventListener('change',e=>{if(e.target.id==='custom'||e.target.id==='customPattern')render()});
const patternDialog=$('#patternDialog'), patternTileEditor=$('#patternTile'), patternPreview=$('#patternPreview');
let activeStroke=null,editorPointer=null;
function openPatternEditor(copy){
 patternEditor={tool:'pen',color:'#265bd6',marks:copy?clone(copy.marks):[]};activeStroke=null;editorPointer=null;
 $('#patternName').value=copy?copy.name+' copy':'My pattern '+(customPatterns.length+1);
 $('#patternTools').innerHTML=motifTools.map(([k,n])=>'<button data-motif="'+k+'">'+n+'</button>').join('');
 $('#editorColors').innerHTML=patternColors.map(([n,c])=>'<button class="swatch" data-ink="'+c+'" aria-label="Drawing color: '+n+'" title="'+n+'" style="background:'+c+'"></button>').join('');
 $('#editorColor').value=patternEditor.color;
 patternDialog.showModal();updatePatternEditor();
}
function updatePatternEditor(){
 if(!patternEditor)return;
 for(const b of $('#patternTools').querySelectorAll('button')){b.classList.toggle('on',b.dataset.motif===patternEditor.tool);b.setAttribute('aria-pressed',b.dataset.motif===patternEditor.tool)}
 for(const b of $('#editorColors').querySelectorAll('button')){b.classList.toggle('on',b.dataset.ink===patternEditor.color);b.setAttribute('aria-pressed',b.dataset.ink===patternEditor.color)}
 const a=patternTileEditor.getContext('2d');a.clearRect(0,0,TILE,TILE);a.fillStyle=draft.color;a.fillRect(0,0,TILE,TILE);
 for(const m of patternEditor.marks)motif(a,m);
 draw(patternPreview,{...draft,pattern:'Custom',customPattern:{marks:patternEditor.marks},customInk:null},'design');
 $('#undoDrawing').disabled=!patternEditor.marks.length;$('#clearDrawing').disabled=!patternEditor.marks.length;$('#savePattern').disabled=!patternEditor.marks.length;
}
function editorPoint(e){const r=patternTileEditor.getBoundingClientRect();return {x:Math.max(0,Math.min(TILE,(e.clientX-r.left)*TILE/r.width)),y:Math.max(0,Math.min(TILE,(e.clientY-r.top)*TILE/r.height))}}
function addMotifAt(point){
 if(!patternEditor||patternEditor.marks.length>=180)return;
 if(patternEditor.tool==='pen'){activeStroke={type:'pen',color:patternEditor.color,points:[point]};patternEditor.marks.push(activeStroke)}
 else patternEditor.marks.push({type:patternEditor.tool,color:patternEditor.color,...point});
 updatePatternEditor()
}
patternTileEditor.addEventListener('pointerdown',e=>{
 if(!patternEditor||editorPointer!==null)return;
 e.preventDefault();editorPointer=e.pointerId;addMotifAt(editorPoint(e));
 try{patternTileEditor.setPointerCapture(e.pointerId)}catch{}
});
patternTileEditor.addEventListener('pointermove',e=>{
 if(editorPointer!==e.pointerId||!activeStroke)return;
 const p=editorPoint(e),prev=activeStroke.points.at(-1);
 if(activeStroke.points.length<600&&Math.hypot(p.x-prev.x,p.y-prev.y)>1.8){activeStroke.points.push(p);updatePatternEditor()}
});
function finishStroke(e){if(editorPointer===e.pointerId){activeStroke=null;editorPointer=null}}
patternTileEditor.addEventListener('pointerup',finishStroke);patternTileEditor.addEventListener('pointercancel',finishStroke);
patternTileEditor.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();addMotifAt({x:TILE/2,y:TILE/2});activeStroke=null}});
$('#patternTools').addEventListener('click',e=>{const b=e.target.closest('[data-motif]');if(b&&patternEditor){patternEditor.tool=b.dataset.motif;updatePatternEditor()}});
$('#editorColors').addEventListener('click',e=>{const b=e.target.closest('[data-ink]');if(b&&patternEditor){patternEditor.color=b.dataset.ink;$('#editorColor').value=patternEditor.color;updatePatternEditor()}});
$('#editorColor').addEventListener('input',e=>{if(patternEditor){patternEditor.color=e.target.value;updatePatternEditor()}});
$('#undoDrawing').onclick=()=>{if(patternEditor){patternEditor.marks.pop();updatePatternEditor()}};
$('#clearDrawing').onclick=()=>{if(patternEditor){patternEditor.marks=[];updatePatternEditor()}};
$('#cancelPattern').onclick=()=>patternDialog.close();
patternDialog.addEventListener('close',()=>{patternEditor=null;activeStroke=null;editorPointer=null});
$('#savePattern').onclick=()=>{
 if(!patternEditor?.marks.length)return;
 const p={id:'pattern-'+Date.now().toString(36)+Math.random().toString(36).slice(2,8),name:$('#patternName').value.trim()||'My pattern '+(customPatterns.length+1),marks:clone(patternEditor.marks)};
 customPatterns.unshift(p);const saved=savePatternCollection()
 draft.pattern='Custom';draft.customPattern=clone(p);draft.customInk=null;resetSew();patternDialog.close();render();
 say(saved?'New pattern saved! Your older patterns are still here.':'Pattern saved for this visit. Your older patterns are unchanged.')
};
const patchCenters={dress:[210,245],shirt:[210,224],hoodie:[210,220],skirt:[210,245],pants:[170,200],overalls:[210,175]};
function inside(x,y){ctx.save();ctx.setTransform(1,0,0,1,0,0);const hit=ctx.isPointInPath(path(draft),x,y,'evenodd');ctx.restore();return hit}
function addSticker(){
 if(draft.decor.length>=70){say('Your outfit is full of patches!');return}
 let [x,y]=patchCenters[draft.style], candidates=[[x,y]];
 for(let dy of [-45,45,-85,85,-125,125])for(let dx of [0,-45,45,-80,80])candidates.push([x+dx,y+dy]);
 for(let dx of [-45,45,-80,80])candidates.push([x+dx,y]);
 const spot=candidates.find(([px,py])=>inside(px,py)&&inside(px-16,py)&&inside(px+16,py)&&inside(px,py-16)&&inside(px,py+16)&&draft.decor.every(s=>Math.hypot(s.x-px,s.y-py)>38));
 if(spot)[x,y]=spot;
 selectedPatch={item:tool,x,y};draft.decor.push(selectedPatch);render();say(tool+' added! Tap a new spot or drag it.');
 const r=canvas.getBoundingClientRect();if(r.top<0||r.bottom>window.innerHeight)canvas.scrollIntoView({block:'center',behavior:'smooth'});
}
function canvasPoint(e){
 const r=canvas.getBoundingClientRect();return {x:(e.clientX-r.left)*canvas.width/r.width,y:(e.clientY-r.top)*canvas.height/r.height};
}
function patchAt(x,y){
 // Pick the topmost decoration within a generous touch target.
 for(let i=draft.decor.length-1;i>=0;i--){const p=draft.decor[i];if(Math.hypot(p.x-x,p.y-y)<=28)return p}
 return null
}
function selectPatch(p){selectedPatch=p;tool=p.item;if(stage==='make')sewingPatch=true}
function movePatch(p,x,y){if(!p||!draft.decor.includes(p)||!inside(x,y))return false;p.x=x;p.y=y;return true}
function handleGarmentTap(e){
 if(stage!=='decorate'&&stage!=='make'){say('Choose your fabric, then cut and sew!');return}
 const {x,y}=canvasPoint(e), hit=patchAt(x,y);
 if(hit){selectPatch(hit);render();say(hit.item+' selected! Tap a new spot or drag it.');return}
 if(stage==='make'&&!sewingPatch){draft.cut<100?cut():sew();return}
 if(!inside(x,y)){say('Tap inside the clothes to move your patch!');return}
 if(selectedPatch&&draft.decor.includes(selectedPatch)){
 movePatch(selectedPatch,x,y);render();say(selectedPatch.item+' moved!');return
 }
 if(draft.decor.length>=70){say('Your outfit is full of patches!');return}
 const p={item:tool,x,y};draft.decor.push(p);selectPatch(p);render();say(tool+' added!')
}
let pointerStart=null,lastPointer=0;
canvas.addEventListener('pointerdown',e=>{
 const {x,y}=canvasPoint(e),hit=stage!=='design'?patchAt(x,y):null;
 pointerStart={id:e.pointerId,clientX:e.clientX,clientY:e.clientY,x,y,patch:hit,dragging:false,offsetX:hit?hit.x-x:0,offsetY:hit?hit.y-y:0};
 if(hit){selectPatch(hit);sync();try{canvas.setPointerCapture(e.pointerId)}catch{}}
});
canvas.addEventListener('pointermove',e=>{
 const start=pointerStart;if(!start||start.id!==e.pointerId||!start.patch)return;
 if(!start.dragging&&Math.hypot(e.clientX-start.clientX,e.clientY-start.clientY)>5)start.dragging=true;
 if(start.dragging){const {x,y}=canvasPoint(e);movePatch(start.patch,x+start.offsetX,y+start.offsetY);sync();canvas.style.cursor='grabbing'}
});
canvas.addEventListener('pointercancel',()=>{lastPointer=Date.now();if(pointerStart?.dragging)render();pointerStart=null});
canvas.addEventListener('pointerup',e=>{
 const start=pointerStart;lastPointer=Date.now();pointerStart=null;
 if(!start||start.id!==e.pointerId)return;
 if(start.dragging){const {x,y}=canvasPoint(e);movePatch(start.patch,x+start.offsetX,y+start.offsetY);render();say(start.patch.item+' moved!')}
 else if(Math.hypot(e.clientX-start.clientX,e.clientY-start.clientY)<24)handleGarmentTap(e);
});
canvas.addEventListener('click',e=>{if(Date.now()-lastPointer>650)handleGarmentTap(e)});
$('#wardrobeBtn').onclick=showWardrobe;$('#backBtn').onclick=showStudio;$('#newBtn').onclick=()=>{if(draft.id||(!draft.decor.length&&draft.cut===0&&draft.sew===0)||confirm('Start a new outfit? Unsaved changes will be lost.'))newOutfit()};render();
