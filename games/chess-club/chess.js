(function(root){
const FILES='abcdefgh', NAMES={p:'Pawn',n:'Knight',b:'Bishop',r:'Rook',q:'Queen',k:'King'};
const opposite=c=>c==='w'?'b':'w';
const side=p=>p?p[0]:null;
const type=p=>p?p[1]:null;
const square=i=>FILES[i%8]+(8-Math.floor(i/8));
const inBoard=(r,c)=>r>=0&&r<8&&c>=0&&c<8;
const knight=[[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]];
const diagonals=[[-1,-1],[-1,1],[1,-1],[1,1]], straights=[[-1,0],[1,0],[0,-1],[0,1]], adjacent=diagonals.concat(straights);
function initial(){let b=Array(64).fill(null), back='rnbqkbnr';for(let c=0;c<8;c++){b[c]='b'+back[c];b[c+8]='bp';b[c+48]='wp';b[c+56]='w'+back[c]}return {b,turn:'w',castle:'KQkq',ep:-1,half:0,full:1}}
function attacked(s,i,by){
 const b=s.b,r=i>>3,c=i%8,pr=r+(by==='w'?1:-1);
 for(let dc of [-1,1])if(inBoard(pr,c+dc)&&b[pr*8+c+dc]===by+'p')return true;
 for(let [dr,dc] of knight)if(inBoard(r+dr,c+dc)&&b[(r+dr)*8+c+dc]===by+'n')return true;
 for(let [dr,dc] of adjacent){for(let n=1;inBoard(r+dr*n,c+dc*n);n++){let p=b[(r+dr*n)*8+c+dc*n];if(!p)continue;if(side(p)===by&&(type(p)==='q'||(dr&&dc?type(p)==='b':type(p)==='r')||(n===1&&type(p)==='k')))return true;break}}
 return false;
}
function inCheck(s,c=s.turn){let i=s.b.indexOf(c+'k');return i>=0&&attacked(s,i,opposite(c))}
function pseudo(s){
 const moves=[],b=s.b,who=s.turn,enemy=opposite(who);
 for(let f=0;f<64;f++){
  let p=b[f];if(side(p)!==who)continue;let t=type(p),r=f>>3,c=f%8;
  const add=(to,extra={})=>{if(side(b[to])!==who&&type(b[to])!=='k')moves.push({from:f,to,...extra})};
  const pawn=(to,extra={})=>{if((to>>3)===0||(to>>3)===7)for(let promotion of ['q','r','b','n'])add(to,{...extra,promotion});else add(to,extra)};
  if(t==='p'){
   let d=who==='w'?-1:1,rr=r+d;
   if(inBoard(rr,c)&&!b[rr*8+c]){pawn(rr*8+c);if(r===(who==='w'?6:1)&&!b[(r+2*d)*8+c])add((r+2*d)*8+c,{double:true})}
   for(let dc of [-1,1])if(inBoard(rr,c+dc)){let to=rr*8+c+dc;if(side(b[to])===enemy)pawn(to);else if(to===s.ep&&b[r*8+c+dc]===enemy+'p')pawn(to,{enpassant:true})}
  }else if(t==='n'||t==='k'){
   for(let [dr,dc] of (t==='n'?knight:adjacent))if(inBoard(r+dr,c+dc))add((r+dr)*8+c+dc);
   if(t==='k'&&f===(who==='w'?60:4)&&!inCheck(s,who)){
    let k=who==='w'?'K':'k',q=who==='w'?'Q':'q';
    if(s.castle.includes(k)&&b[f+3]===who+'r'&&!b[f+1]&&!b[f+2]&&!attacked(s,f+1,enemy)&&!attacked(s,f+2,enemy))add(f+2,{castle:'k'});
    if(s.castle.includes(q)&&b[f-4]===who+'r'&&!b[f-1]&&!b[f-2]&&!b[f-3]&&!attacked(s,f-1,enemy)&&!attacked(s,f-2,enemy))add(f-2,{castle:'q'});
   }
  }else{
   for(let [dr,dc] of (t==='b'?diagonals:t==='r'?straights:adjacent))for(let n=1;inBoard(r+dr*n,c+dc*n);n++){let to=(r+dr*n)*8+c+dc*n;add(to);if(b[to])break}
  }
 }
 return moves;
}
function apply(s,m){
 let b=s.b.slice(),p=b[m.from],target=b[m.to],who=s.turn,castle=s.castle;
 b[m.from]=null;b[m.to]=m.promotion?who+m.promotion:p;
 if(m.enpassant)b[m.to+(who==='w'?8:-8)]=null;
 if(m.castle){let rf=m.castle==='k'?m.from+3:m.from-4,rt=m.castle==='k'?m.from+1:m.from-1;b[rt]=b[rf];b[rf]=null}
 if(type(p)==='k')castle=castle.replace(who==='w'?/[KQ]/g:/[kq]/g,'');
 const corners={0:'q',7:'k',56:'Q',63:'K'};
 for(let i of [m.from,m.to])if(corners[i])castle=castle.replace(corners[i],'');
 return {b,turn:opposite(who),castle,ep:m.double?(m.from+m.to)/2:-1,half:type(p)==='p'||target||m.enpassant?0:s.half+1,full:s.full+(who==='b'?1:0)};
}
function legal(s){return pseudo(s).filter(m=>!inCheck(apply(s,m),s.turn))}
function key(s){return s.b.map(p=>p||'--').join('')+'|'+s.turn+'|'+s.castle+'|'+(s.ep!==-1&&legal(s).some(m=>m.enpassant)?s.ep:'-')}
function insufficient(s){
 let p=s.b.map((p,i)=>({p,i})).filter(x=>x.p&&type(x.p)!=='k');
 if(p.length===0)return true;
 if(p.length===1&&['b','n'].includes(type(p[0].p)))return true;
 return p.every(x=>type(x.p)==='b')&&p.every(x=>((x.i>>3)+x.i%8)%2===((p[0].i>>3)+p[0].i%8)%2);
}
function result(s,positions=[]){let moves=legal(s),check=inCheck(s);
 if(!moves.length)return check?{kind:'mate',winner:opposite(s.turn)}:{kind:'draw',reason:'Stalemate'};
 if(insufficient(s))return {kind:'draw',reason:'Not enough pieces to checkmate'};
 if(s.half>=100)return {kind:'draw',reason:'50-move rule'};
 if(positions.filter(k=>k===key(s)).length>=3)return {kind:'draw',reason:'Threefold repetition'};
 return {kind:check?'check':'playing'};
}
function notation(s,m,next=apply(s,m),moves=legal(s)){
 let t=type(s.b[m.from]),capture=!!s.b[m.to]||m.enpassant, str='';
 if(m.castle)str=m.castle==='k'?'O-O':'O-O-O';
 else {if(t!=='p'){str=t.toUpperCase();let others=moves.filter(x=>x.to===m.to&&x.from!==m.from&&type(s.b[x.from])===t);if(others.length){let file=others.some(x=>x.from%8===m.from%8),rank=others.some(x=>(x.from>>3)===(m.from>>3));str+=!file?FILES[m.from%8]:!rank?String(8-(m.from>>3)):square(m.from)}}else if(capture)str=FILES[m.from%8];
 str+=(capture?'x':'')+square(m.to)+(m.promotion?'='+m.promotion.toUpperCase():'');}
 if(inCheck(next))str+=legal(next).length?'+':'#';return str;
}
const value={p:100,n:320,b:330,r:500,q:900,k:0};
function evaluation(s){let score=0;for(let i=0;i<64;i++){let p=s.b[i];if(!p)continue;let t=type(p),c=side(p),r=i>>3,f=i%8,central=7-(Math.abs(r-3.5)+Math.abs(f-3.5)),advance=c==='w'?6-r:r-1;
 let v=value[t]+(t==='p'?advance*9+central*3:t==='n'||t==='b'?central*10:t==='q'?central*2:t==='k'?-central*2:central*3);score+=(c==='w'?v:-v)}
 return score*(s.turn==='w'?1:-1)}
function ordered(s,moves){return moves.sort((a,b)=>priority(b)-priority(a));function priority(m){return (s.b[m.to]?10*value[type(s.b[m.to])]-value[type(s.b[m.from])]:0)+(m.enpassant?1000:0)+(m.promotion?value[m.promotion]:0)+(m.castle?40:0)}}
function search(s,depth,alpha,beta){let moves=legal(s);if(!moves.length)return inCheck(s)?-100000-depth:0;if(insufficient(s))return 0;if(depth===0)return evaluation(s);for(let m of ordered(s,moves)){let v=-search(apply(s,m),depth-1,-beta,-alpha);if(v>=beta)return v;if(v>alpha)alpha=v}return alpha}
function choose(s,level='easy'){let moves=ordered(s,legal(s));if(!moves.length)return null;let depth=level==='hard'?3:level==='medium'?2:1;let best=-Infinity,pick=moves[0];for(let m of moves){let v=-search(apply(s,m),depth-1,-Infinity,Infinity);if(level==='easy')v+=(Math.random()-.5)*125;if(v>best){best=v;pick=m}}return pick}
const api={initial,legal,apply,inCheck,attacked,notation,result,key,choose,square,side,type,opposite,NAMES};
if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.Chess=api;
})(globalThis);
