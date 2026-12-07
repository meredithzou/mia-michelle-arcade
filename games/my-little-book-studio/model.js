/* The bookshelf stays on this device. No names or story text are sent to a server. */
(function(root){'use strict';
const KEY='arcade.bookshelf.my-little-book-studio.v1';
const palette=['#fff1c9','#ffc9df','#d8c4f4','#b9e1ff','#bde8cb','#ffd0a1','#f7eee1','#ffffff','#fbb6ad','#c6e5e1','#ff7aae','#ff555c','#eb9b35','#ffd92f','#86c95b','#2ba698','#49a6ec','#7d7de3','#ad65d2','#e779be','#9e344d','#a64431','#ef772a','#6a8b33','#245c45','#16798e','#304c93','#613b87','#573c30','#262a39'];
const groups={Animals:'🐱 🐶 🐰 🦊 🐼 🐻 🐨 🐹 🐸 🦁 🐯 🐮 🐷 🐥 🦋 🐝 🐞 🐢 🐬 🐙 🐠 🐳 🦕 🦉',Nature:'🌈 ⭐ 🌸 🌷 🌻 🌹 🌴 🌳 🍀 🍄 ☁️ 🌙 ☀️ ❄️ 🐚 🌍',Food:'🍓 🍒 🍉 🍇 🍎 🍦 🧁 🍰 🍩 🍪 🍭 🍫 🍕 🧋 🥐 🍞 🎂 🍯',Magic:'🦄 🐉 👑 🎀 💎 🧚 🪄 🏰 🧜‍♀️ 🦸‍♀️ ✨ 💫 💖 🧙‍♀️',Fun:'🚀 🪐 🎈 🎁 💜 💙 🎵 🎨 📚 🧸 🛼 ⚽ 🚗 🚂 🛸 🎠 🎡'};
const stickers=Object.fromEntries(Object.entries(groups).map(([k,v])=>[k,v.split(' ')]));stickers.All=Object.values(stickers).flat();const patterns=['Plain','Dots','Stripes','Stars','Frame'];
const themes={
bakery:{title:'The Bakery Dragon',emoji:'🐉 🧁 🌴',hero:'the little dragon',place:'the island bakery',chapters:[['A Bakery on an Island','A little dragon opened a colorful bakery on a beautiful island. She baked rainbow cupcakes and hung an OPEN sign on the door.'],['The First Customer','A bunny visited the new bakery and ordered a strawberry cake. The dragon was delighted to welcome her first customer.'],['The Missing Chocolate','The dragon discovered that every piece of chocolate had disappeared! A trail of chocolate chips led toward the beach.'],['The Cupcake Competition','A letter invited the dragon to an island cupcake competition. She decided to invent a brand-new cupcake.'],['The Windy Day','Just before the competition, a gust of wind blew away the bakery decorations. The island animals hurried over to help.'],['The Secret Recipe','The dragon found a recipe for magical frosting. Its secret ingredient was a little bit of kindness.'],['The Cake Festival','The island gathered for a cake festival. The dragon shared treats with all her new friends.'],['A Special Delivery','A customer across the sea ordered cupcakes. The dragon packed her cakes and sailed away on a little boat.']]},
mermaid:{title:'The Mermaid’s Secret',emoji:'🧜‍♀️ 🐬 🐚',hero:'the mermaid',place:'the coral kingdom',chapters:[['The Golden Key','A little mermaid discovered a golden key hidden inside a sparkling seashell.'],['A Secret Door','Her dolphin friend found a door behind the coral reef. The key fit perfectly!'],['The Glowing Garden','Beyond the door was a garden of glowing sea flowers. A shy octopus asked them to find a lost pearl.'],['The Lost Pearl','The friends followed a trail of bubbles into a cave and found the missing pearl.'],['The Ocean Parade','The octopus invited the mermaid to the royal ocean parade.'],['The Message in a Bottle','A mysterious bottle floated down from the surface carrying a new invitation.']]},
unicorn:{title:'The Rainbow Unicorn',emoji:'🦄 🌈 🧚',hero:'the unicorn',place:'the magic forest',chapters:[['Beyond the Rainbow','A curious unicorn followed a rainbow into an enchanted forest and met a fairy.'],['The Missing Color','The fairy explained that the rainbow had lost its purple stripe. They began searching for it.'],['The Talking Tree','A wise tree told them to explore a cave full of colorful crystals.'],['The Crystal Bridge','They crossed a shimmering bridge and discovered a glowing purple crystal.'],['The Rainbow Restored','The unicorn returned the crystal to the sky and the forest celebrated.'],['A Midnight Rainbow','A new rainbow appeared at midnight, leading toward a mysterious castle.']]},
space:{title:'A Kitten in Space',emoji:'🐱 🚀 🌙',hero:'the kitten astronaut',place:'the colorful planet',chapters:[['The Garden Rocket','A curious kitten found a miniature rocket in the garden and zoomed toward the stars.'],['Hello, Moon!','The kitten landed on the moon and saw tiny footprints made of glittering dust.'],['An Alien Friend','The footprints led to a friendly alien who needed help repairing a spaceship.'],['The Stardust Search','They found sparkling stardust in a crater and repaired the spaceship.'],['The Planet of Surprises','The friends flew to a planet where trees grew tiny shining stars.'],['A Letter from Earth','The kitten received a letter from home and invited her new friend along for a visit.']]},
mystery:{title:'The Strawberry Mystery',emoji:'🍓 🐰 🦊',hero:'the clever bunny',place:'the strawberry garden',chapters:[['The Missing Strawberry','The biggest strawberry in the garden disappeared! Two friends decided to solve the mystery.'],['The Tiny Footprints','They discovered tiny footprints leading toward a flower garden.'],['A Clue in the Flowers','A purple flower held a little red ribbon. They followed the clue.'],['The Secret Picnic','The ribbon led to a picnic basket, and they heard someone giggling behind a tree.'],['A Berry Big Surprise','The animals had been preparing a surprise strawberry party all along!'],['Detectives Again','Just as the party ended, the picnic basket began to glow.']]},
castle:{title:'The Secret Castle',emoji:'🏰 🦉 👑',hero:'the brave explorer',place:'the enchanted castle',chapters:[['The Castle in the Clouds','A young explorer found a floating castle and climbed a staircase made of magic.'],['The Library of Secrets','Inside, a wise owl guarded a library filled with enchanted books.'],['The Moving Map','A glowing book revealed a magical map that changed when touched.'],['The Hidden Tower','The map led to a hidden tower with a riddle carved into its door.'],['The Crown of Stars','The explorer solved the riddle and found a crown made of tiny stars.'],['A New Doorway','The owl revealed a doorway leading to another mysterious kingdom.']]},
train:{"title":"The Tiny Train Adventure","emoji":"🚂 🐻 🌲","hero":"the bear conductor","place":"the mountain railway","chapters":[["All Aboard!","A little bear drove a tiny train through the mountains. Today was the first trip to the village beyond the forest."],["A Bridge of Leaves","A strong wind covered the tracks with autumn leaves. The passengers worked together to clear the bridge."],["The Forgotten Passenger","At the next station, a shy squirrel arrived with a heavy suitcase. The bear helped her find a seat."],["The Mountain Tunnel","Inside a long tunnel, little lights twinkled like stars. Everyone sang so the squirrel would not feel afraid."],["The Village Welcome","The train arrived at the village just in time for its lantern festival. The passengers brought their new friends along."]]},
garden:{"title":"The Singing Garden","emoji":"🌻 🐝 🎵","hero":"the tiny gardener","place":"the singing garden","chapters":[["A Seed That Sang","A child planted a strange seed. In the morning, a tiny green shoot sang a sweet little song."],["The Thirsty Flowers","The singing flowers were thirsty. A bee showed the gardener how to collect rainwater in an old bucket."],["A Bumblebee Band","With the plants watered, a band of bees arrived. Each flower made a different musical note."],["The Windstorm","A strong wind bent the tallest sunflower. The gardener made a shelter with sticks and string."],["The Garden Concert","When the sky cleared, the garden put on a concert for all the neighbors. Even the quietest flower had a tune."]]},
robot:{"title":"The Robot Who Could Dance","emoji":"🤖 🎵 ⭐","hero":"the little robot","place":"the dance studio","chapters":[["A Robot With Two Left Feet","A little robot wanted to dance at the school talent show, but its feet kept turning in the wrong direction."],["The Dance Lesson","A classmate clapped a simple rhythm. The robot practiced one step at a time."],["A Surprise Partner","Another dancer needed a partner. They invented a dance with spins, jumps and funny robot moves."],["The Power Outage","The stage lights went out during rehearsal! They practiced by the light of a flashlight."],["The Big Performance","The lights came on, the music began, and the robot danced its very own dance. Everyone cheered."]]},
dinosaur:{"title":"The Dinosaur School","emoji":"🦕 📚 🌿","hero":"the young dinosaur","place":"the dinosaur school","chapters":[["The First Day","A small dinosaur packed its leaf-shaped lunchbox and went to school for the first time."],["The Giant Pencil","The teacher handed out enormous pencils. The little dinosaur found a clever way to hold one."],["A Playground Problem","At recess, a friend was too tiny to reach the slide. The class built a little ramp."],["The Great Fossil Hunt","The class followed a map and discovered a shell fossil in the school garden."],["The Best Show and Tell","The dinosaurs brought their discoveries to show and tell. The little dinosaur was proud of its first school week."]]},
ice:{"title":"The Snowflake Friends","emoji":"❄️ 🐧 🧣","hero":"the little penguin","place":"the snowy village","chapters":[["A Snowy Surprise","A little penguin woke to find the entire village covered in sparkling snow. A friend invited it to build a snow fort."],["The Runaway Snowball","A rolling snowball carried away their scarf. They followed its trail down the hill."],["The Lost Seal","At the bottom, a young seal was looking for its family. The penguins offered a warm scarf and a snack."],["A Light in the Snow","They built a tunnel of snow and placed a lantern at the entrance so the seals could find them."],["A Cozy Winter Party","The seal found its family, and all the friends celebrated with a winter picnic inside their snow fort."]]},
pirate:{"title":"The Kindhearted Pirates","emoji":"🏴‍☠️ 🦜 🐚","hero":"the young pirate captain","place":"the ocean islands","chapters":[["The Treasure Map","A young pirate captain found a map inside a coconut. The crew sailed toward a little island shaped like a heart."],["The Talking Parrot","A parrot warned them that the island path was flooded. They built a raft from fallen branches."],["The Hidden Cove","The raft led to a sheltered cove where a crab guarded a curious chest. The crew shared their lunch with the crab."],["The Treasure Inside","The chest held colorful seeds and a note asking them to plant a garden for visitors."],["An Island of Kindness","The pirates planted the seeds, and the island bloomed. They decided that sharing was their favorite treasure."]]},
art:{"title":"The Paintbrush Adventure","emoji":"🎨 🖌️ 🌈","hero":"the young artist","place":"the art workshop","chapters":[["The Magic Paintbrush","A young artist found a dusty paintbrush that made every painted flower wiggle and every painted bird chirp."],["A Painted Door","The artist painted a door and stepped into a world full of colorful shapes."],["The Missing Blue","A blue river had lost its color. The artist mixed paints with a friendly cloud to help."],["The Color Parade","The townspeople painted costumes for a parade, and the artist made a giant colorful banner."],["Home With a Picture","The artist painted a door home and brought back a tiny picture that reminded them of their colorful friends."]]},
camping:{"title":"The Little Forest Camp","emoji":"⛺ 🦊 🔦","hero":"the little camper","place":"the forest campsite","chapters":[["A Night in the Forest","A little fox and its friends pitched a tent beside a lake and planned their first camping adventure."],["The Missing Marshmallows","When the friends opened their snack bag, the marshmallows were missing. Tiny tracks led to a log."],["A Hungry Visitor","A young raccoon was hungry and nervous. The campers shared their food and invited it to sit with them."],["Stars Above the Tent","The friends spotted constellations and listened to owls calling in the trees."],["The Morning Trail","They cleaned their campsite and followed the sunrise home, already planning another camping trip."]]},
library:{"title":"The Library Cat","emoji":"🐱 📖 🔑","hero":"the library cat","place":"the cozy library","chapters":[["The Little Librarian","A fluffy cat helped in a library where everyone was welcome. One morning, an unusual book began to glow."],["The Book With No Ending","Inside the book, the characters were waiting for someone to write an ending. The cat gathered its reading friends."],["A Story Together","Each friend invented a different part of the story. They wrote about a lost kite and a helpful mouse."],["The Book Comes Alive","Their story appeared as colorful pictures on the pages. The library cat made a special reading corner."],["A Reading Celebration","The friends read their book aloud to the whole neighborhood. Then they opened a fresh notebook for their next idea."]]},
weather:{"title":"The Cloud Collector","emoji":"☁️ ☀️ 🌈","hero":"the young weather watcher","place":"the hilltop weather station","chapters":[["A Cloud in a Jar","A young weather watcher found a tiny cloud drifting around a hilltop. It seemed to be looking for the sky."],["A Windy Clue","The watcher followed the wind with a homemade pinwheel and found more clouds hiding behind the trees."],["A Little Rain","The clouds made a gentle rain for the thirsty flowers. The watcher collected rain in a measuring cup."],["The Sunshine Plan","When the sun returned, the watcher helped the little cloud float higher using a paper kite."],["A Rainbow Goodbye","The cloud joined its friends in the sky, and a rainbow stretched across the hill. The watcher waved proudly."]]},
pet:{"title":"The Puppy Rescue Club","emoji":"🐶 🐾 💖","hero":"the puppy rescue club","place":"the neighborhood animal shelter","chapters":[["A Paw Print at the Door","Two friends discovered a lonely puppy outside the animal shelter. They fetched an adult helper and made it a comfy bed."],["The Puppy’s Favorite Game","The puppy was shy. The friends gently rolled a ball and waited until it felt ready to play."],["A New Collar","The shelter helper gave the puppy a collar and checked whether it had a family looking for it."],["A Happy Reunion","A family arrived with a photo of their missing puppy. The puppy wagged its tail and ran toward them."],["The Rescue Club Begins","The friends made a cheerful poster for the shelter and started a club to help more animals."]]},
sports:{"title":"The Great Playground Race","emoji":"🏃 🏅 🎈","hero":"the little racer","place":"the neighborhood playground","chapters":[["Ready, Set, Go!","A group of friends created a playground race with balance beams, hoops and colorful flags."],["The Wobbly Balance Beam","One racer kept wobbling on the beam. Everyone helped practice slowly until the racer felt confident."],["A Team Challenge","The racers decided to carry a balloon together without letting it fall. They invented a silly teamwork chant."],["The Rainy Race","A sudden shower made the playground slippery. The friends moved their celebration inside and designed a safe new obstacle course."],["Medals for Everyone","The team finished the course together. Each friend received a handmade medal for something special they had done."]]}};
const events=['A visitor brought a mysterious map.','A lantern glowed beside a secret note.','A clever plan helped everyone solve a puzzle.','A ribbon led to an unexpected gift.','A little bird delivered an important message.','A new friend appeared just in time.','A golden box revealed a surprise.','Everyone celebrated with music and dancing.','A visitor asked for help.','Something sparkled beneath a tree.'];
const objects=['a silver bell','a blue ribbon','a golden feather','a tiny lantern','a sparkling gem','a postcard','a decorated box','a curious compass'];
const copy=x=>JSON.parse(JSON.stringify(x));
function id(){return root.crypto?.randomUUID?.()||('book-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2))}
function fresh(cover=false){return {title:cover?'My Amazing Book':'',story:'',color:cover?'#d8c4f4':'#fff1c9',pattern:cover?'Frame':'Plain',art:cover?[{e:'🌈',x:50,y:38,s:65},{e:'⭐',x:22,y:73,s:28},{e:'⭐',x:78,y:73,s:28}]:[],attempt:0,generated:false}}
// Pick the least-used topic across saved and unfinished books. Keep a book's topic
// stable after creation; picking a specific adventure is always the author's choice.
function nextTheme(books=[]){const keys=Object.keys(themes),counts=Object.fromEntries(keys.map(k=>[k,0])),seen=new Set();let last;for(const b of books){if(!b||seen.has(b.id)||!Object.hasOwn(themes,b.theme))continue;seen.add(b.id);counts[b.theme]++;last??=b.theme}const candidates=keys.filter(k=>k!==last);return candidates.reduce((best,k)=>counts[k]<counts[best]?k:best,candidates[0])}
function newBook(books=[]){return {id:id(),author:'',theme:nextTheme(books),pages:[fresh(true),fresh()],saved:false,updated:Date.now()}}

function customAdventure(raw) {
 const title=(typeof raw==='string'?raw.trim().slice(0,110):'')||'My Own Adventure';
 const premise=title.replace(/^(?:the story of|a story about|a book about)\s+/i,'').replace(/[.!?]+$/,'').trim()||title;
 const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
 let emoji=/\b(jupiter|planet|space|moon|star|rocket|mars|saturn|earth|galaxy)\b/i.test(premise)?'🪐 🚀 ⭐':/\b(sea|ocean|mermaid|beach|fish)\b/i.test(premise)?'🐚 🌊 🐬':/\b(dog|puppy|cat|kitten|pet)\b/i.test(premise)?'🐾 💖 🐶':'📝 ✨ 📚';
 let chapters;
 const size=premise.match(/^(.+?)\s+(?:(?:is|was|keeps?)\s+)?(shrinking|shrinks|shrank|growing|grows|grew)(?:\s+(?:smaller|bigger|larger))?$/i);
 const find=premise.match(/^(.+?)\s+(?:finds|found|discovers|discovered)\s+(.+)$/i);
 const lost=premise.match(/^(.+?)\s+(?:loses|lost)\s+(.+)$/i);
 if(size){
  const who=cap(size[1]),shrink=/^shr/i.test(size[2]),change=shrink?'smaller':'larger';
  chapters=[
   ['The Strange Change',who+' began to change size! Every time someone checked, '+who+' was a little '+change+'. Everyone wondered what was causing it.'],
   ['The First Clue','The next morning, a notebook of measurements showed something remarkable: '+who+' had changed again. A curious helper set out to discover why.'],
   ['A Bigger Mystery','A strange glow appeared nearby. The helper followed it, hoping to find out what was making '+who+' change size.'],
   ['A Clever Plan','The helper gathered friends to make a plan. Together they tested a tiny experiment and looked for a way to help '+who+'.'],
   ['The Unexpected Twist','Their experiment revealed something surprising! The friends had misunderstood the first clue, so they tried a different idea.'],
   ['Just the Right Size','At last, the friends understood the strange change. They worked together to find a safe new way forward for '+who+'.'],
   ['A New Discovery','Everyone celebrated what they had learned. Then another mysterious glow appeared in the distance. What could it mean?']
  ];
 }else if(find||lost){
  const match=find||lost,who=cap(match[1]),thing=match[2];
  chapters=[
   [find?'The Unexpected Discovery':'Where Did It Go?',find?who+' discovered '+thing+' in the most unexpected place. A tiny clue made the discovery even more mysterious.':who+' lost '+thing+'! After checking the usual places, an unexpected clue appeared.'],
   ['Following a Clue',who+' looked for more clues about '+thing+' and asked a friend for help. Together they made a plan.'],
   ['An Unexpected Friend','The clues led to a friendly stranger who knew something important about '+thing+'. But there was still one puzzle left to solve.'],
   ['The Great Challenge',who+' and the new friend tried a clever experiment. It did not work at first, but they refused to give up.'],
   ['The Answer at Last','At last, the friends discovered the answer to the mystery of '+thing+'. They celebrated by sharing what they had learned.'],
   ['A Fresh Adventure','Just as the adventure seemed to be over, another surprising clue appeared. The friends opened their notebooks again.']
  ];
 }else{
  // Open-ended prompts leave the author's own characters and plot in their hands.
  chapters=[
   ['The Beginning','In your adventure about “'+premise+'”, introduce the main character. Something unexpected happens and the adventure begins. What is the very first surprise?'],
   ['The Next Discovery','Continue “'+premise+'” from the last chapter. Your main character discovers a clue or meets a new friend. What do they learn?'],
   ['A Tricky Problem','A new challenge appears in your story about “'+premise+'”. Let your character try one idea, then invent a different plan when it does not quite work.'],
   ['The Big Adventure','Your character follows their plan. What surprising place, object or secret do they discover? Use something from the earlier chapters of “'+premise+'”.'],
   ['An Unexpected Twist','Something changes in “'+premise+'”! A clue from the beginning suddenly makes sense. How does your character use it?'],
   ['The Wonderful Ending','Let your character solve the problem in “'+premise+'”. How has their world changed? Finish the adventure in your own special way.'],
   ['One More Adventure','The story of “'+premise+'” is not over yet. A new invitation arrives! What will your characters do next?']
  ];
 }
 return {title,emoji,hero:'the main character',place:'the world of '+premise,chapters};
}
function adventure(book){return book.theme==='custom'?customAdventure(book.customTopic):themes[book.theme]||themes.bakery}
function storyReady(book){return book.theme!=='custom'||!!book.customTopic?.trim()}
const randomTopics=[
 "Saturn loses its rings",
 "A kitten finds a tiny rocket",
 "A shy dragon discovers a singing flower",
 "The Moon shrinking",
 "A penguin finds a warm island",
 "A library finds a book that grants wishes",
 "A squirrel loses its rainbow umbrella",
 "A tiny robot discovers a dance competition",
 "A mermaid finds a floating castle",
 "A strawberry growing",
 "A puppy discovers a secret garden",
 "A dinosaur finds a magical pencil",
 "A rabbit loses its birthday cake",
 "A sleepy volcano growing",
 "A fox discovers a door in a tree",
 "A little star finds a new galaxy",
 "A unicorn loses its rainbow",
 "A cloud shrinking",
 "A panda finds a tiny train",
 "A turtle discovers a hidden underwater city",
 "A bear finds a talking teapot",
 "A snowflake growing",
 "An owl loses its glasses",
 "A fairy discovers a garden of glowing mushrooms",
 "A dolphin finds a mysterious map",
 "A pumpkin growing",
 "A mouse discovers a tiny bakery",
 "A butterfly finds a flower that changes colors",
 "A giraffe loses its favorite scarf",
 "A mountain shrinking",
 "A crab finds a seashell telephone",
 "A detective kitten discovers a secret letter",
 "A dragon loses its magic paintbrush",
 "A jellybean growing",
 "A penguin discovers a rainbow bridge",
 "A hamster finds a miniature spaceship",
 "A snail loses its tiny house",
 "A comet shrinking",
 "A fox finds a musical sock",
 "A puppy discovers a pocket-sized world",
 "A frog finds an enchanted umbrella",
 "A whale loses its favorite song",
 "A pebble growing",
 "A koala finds a magical backpack",
 "A bee discovers a land of giant flowers",
 "A tiny snowman finds a summer garden",
 "An octopus loses its collection of shiny buttons",
 "A castle shrinking"
];
function randomTopic(previous=[],current='',rng=Math.random){
 const key=s=>typeof s==='string'?s.trim().toLowerCase():'';
 const used=new Set(previous.map(key));used.add(key(current));
 const fresh=randomTopics.filter(t=>!used.has(key(t)));
 const choices=fresh.length?fresh:randomTopics.filter(t=>key(t)!==key(current));
 return choices[Math.floor(rng()*choices.length)];
}
function topicChange(book,value){
 const topic=value.slice(0,110),old=book.customTopic||'',cover=book.pages[0];
 // Autofill only a blank/default/title that was previously autofilled.
 const canRename=!cover.title||cover.title==='My Amazing Book'||cover.title===old.trim()||
   (Object.values(themes).some(t=>t.title===cover.title)&&book.pages.slice(1).every(p=>!p.title&&!p.story));
 return {...book,theme:'custom',customTopic:topic,pages:book.pages.map((p,i)=>i===0&&canRename?{...p,title:topic.trim()||'My Amazing Book'}:p)};
}
function artFor(theme,cover=false,customTopic){return adventure({theme,customTopic}).emoji.split(' ').map((e,i)=>({e,x:[23,50,77][i],y:[68,35,68][i],s:cover?[37,65,37][i]:[38,54,37][i]}))}
function idea(book,index){const t=adventure(book),n=index-1,a=book.pages[index].attempt||0;let title,story;if(n<t.chapters.length){[title,story]=t.chapters[n];if(a)story+=' '+events[(n+a-1)%events.length]}else{const k=n-t.chapters.length;title=['A Surprise Visitor','The Hidden Treasure','The Big Challenge','A Wonderful Celebration','The Next Adventure','The Curious Discovery'][k%6]+' · '+index;story='On their next adventure, '+t.hero+' explored '+t.place+' and discovered '+objects[(Math.floor(k/events.length)+a)%objects.length]+'. '+events[(k+a)%events.length]+' It was the beginning of another exciting discovery.'}return {title,story}}
function normalizeBook(b){if(!b||typeof b.id!=='string'||!b.id||typeof b.author!=='string'||!Array.isArray(b.pages)||b.pages.length<2||b.pages.length>41)return null; if(!b.pages.every(p=>p&&typeof p.title==='string'&&typeof p.story==='string'&&/^#[0-9a-f]{6}$/i.test(p.color)&&patterns.includes(p.pattern)&&Array.isArray(p.art)&&p.art.length<=60&&p.art.every(a=>a&&typeof a.e==='string'&&a.e.length<=20&&Number.isFinite(a.x)&&Number.isFinite(a.y)&&Number.isFinite(a.s))))return null;return {id:b.id,author:b.author,theme:b.theme==='custom'||Object.hasOwn(themes,b.theme)?b.theme:'bakery',...(typeof b.customTopic==='string'?{customTopic:b.customTopic.slice(0,110)}:{}),pages:b.pages.map(p=>({title:p.title,story:p.story,color:p.color,pattern:p.pattern,art:p.art.map(a=>({e:a.e,x:Math.max(0,Math.min(100,a.x)),y:Math.max(0,Math.min(100,a.y)),s:Math.max(12,Math.min(100,a.s))})),attempt:Number.isSafeInteger(p.attempt)&&p.attempt>=0?p.attempt:0,generated:p.generated===true})),saved:b.saved!==false,updated:Number.isFinite(b.updated)?b.updated:Date.now()}}
function decode(raw){const data=JSON.parse(raw);if(!data||data.version!==1||!Array.isArray(data.books)||!data.books.every(b=>normalizeBook(b)))throw Error('This is not a valid bookshelf backup.');const normalized=data.books.map(normalizeBook);if(new Set(normalized.map(b=>b.id)).size!==normalized.length)throw Error('This backup contains duplicate book IDs.');return normalized}
function encode(books){return JSON.stringify({version:1,books})}
function load(storage){try{const raw=storage.getItem(KEY);return {books:raw?decode(raw):[],ok:true}}catch{return {books:[],ok:false}}}
function save(storage,books){try{storage.setItem(KEY,encode(books));return true}catch{return false}}
function upsert(books,book){return [copy(book),...books.filter(b=>b.id!==book.id)]}
function merge(books,imports){let next=books.map(copy),added=0;for(let b of imports){if(next.some(x=>x.id===b.id&&JSON.stringify(x)===JSON.stringify(b)))continue;let c=copy(b);if(next.some(x=>x.id===c.id))c.id=id();next=upsert(next,c);added++}return {books:next,added}}
function fromText(title,author,text){const b=newBook();b.pages[0].title=title.trim()||'My Old Book';b.author=author.trim();const blocks=text.split(/\n\s*---\s*\n/).filter(s=>s.trim());if(blocks.length>40)throw Error('Please import at most 40 chapters per book.');b.pages=[b.pages[0],...blocks.map(str=>{let m=str.trim().match(/^Chapter\s+\d+\s*[:–-]?\s*([^\n]*)\n([\s\S]*)$/i);return {...fresh(),title:m?m[1]:'',story:m?m[2]:str.trim()}})];if(b.pages.length===1)b.pages.push(fresh());return b}
const M={KEY,palette,stickers,patterns,themes,copy,nextTheme,newBook,fresh,adventure,storyReady,randomTopics,randomTopic,topicChange,artFor,idea,normalizeBook,decode,encode,load,save,upsert,merge,fromText};if(typeof module==='object'&&module.exports)module.exports=M;else root.BookStudioModel=M;
})(typeof globalThis!=='undefined'?globalThis:this);
