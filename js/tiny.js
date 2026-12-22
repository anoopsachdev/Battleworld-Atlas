// Tiny things nobody asked for. Each one waits for its own zoom level, then grows out of the ground, so the map fills in as you get closer.
// Unit space matches render.js: base at y=0, up is negative.
const wheel=(x,y,r)=>{O(INK,x,y,r);O('#cfc8d4',x,y,r*.4,r*.4,0)};
const TINY={
 flowers(p){for(const[x,h,c]of[[-.5,.55,p.k],[0,.85,'#fff'],[.45,.6,p.h]]){g.strokeStyle='#2f6b3a';L([x*.5,0],[x,-h]);g.strokeStyle=INK;O(c,x,-h,.22);O('#ffd84a',x,-h,.08,.08,0)}},
 bush(p){const c=mix(p.d,'#3e8f45',.55);O(c,-.35,-.28,.42,.32);O(c,.35,-.26,.4,.3);O(mix(c,'#ffffff',.2),0,-.42,.42,.36)},
 stump(){R('#8a5a3a',-.4,-.5,.8,.5);O('#e2bd8c',0,-.5,.4,.16);O('#8a5a3a',0,-.5,.18,.07,0)},
 pebbles(p){O(p.l,-.4,-.16,.32,.2);O(p.h,.25,-.2,.42,.26);O(p.l,.72,-.1,.2,.13)},
 mushroom(){R('#fff3e6',-.13,-.5,.26,.5);g.beginPath();g.ellipse(0,-.48,.5,.45,0,Math.PI,0);g.closePath();g.fillStyle='#d92f2a';g.fill();g.stroke();O('#fff',-.18,-.65,.09,.09,0);O('#fff',.16,-.72,.08,.08,0)},
 sheep(){for(const x of[-.35,.3])L([x,-.3],[x,0]);O('#fff',0,-.5,.58,.36);O(INK,.58,-.6,.18,.2)},
 hen(){L([0,-.2],[0,0]);F('#fff',[[-.6,-.75],[-.1,-.45],[.3,-.9],[.5,-.5],[.2,-.15],[-.3,-.18]]);F('#d92f2a',[[.2,-.9],[.3,-1.12],[.42,-.86]]);F('#ffb52e',[[.42,-.75],[.7,-.66],[.44,-.58]])},
 log(){F('#ff8a2a',[[-.35,-.15],[-.18,-.7],[0,-.4],[.16,-.95],[.36,-.15]]);F('#ffe14a',[[-.14,-.15],[0,-.5],[.15,-.15]],0);R('#6b4630',-.6,-.2,1.2,.2)},
 tent(p){F(p.k,[[-.75,0],[0,-.95],[.75,0]]);F(INK,[[-.2,0],[0,-.55],[.2,0]],0)},
 well(p){R('#b9b2be',-.45,-.4,.9,.4);L([-.4,-.4],[-.4,-.9]);L([.4,-.4],[.4,-.9]);F(p.k,[[-.62,-.85],[0,-1.25],[.62,-.85]])},
 barrel(){R('#a8703f',-.32,-.8,.64,.8);R(INK,-.32,-.64,.64,.09,0);R(INK,-.32,-.25,.64,.09,0)},
 cart(){R('#a8703f',-.65,-.6,1.1,.32);L([.45,-.45],[.95,-.25]);wheel(-.3,-.2,.21);wheel(.2,-.2,.21)},
 hay(){g.beginPath();g.ellipse(0,0,.6,.75,0,Math.PI,0);g.closePath();g.fillStyle='#f0c850';g.fill();g.stroke();L([-.25,-.5],[-.3,-.1]);L([.1,-.6],[.12,-.15]);L([.35,-.4],[.38,-.1])},
 sign(p){R('#6b4630',-.07,-1,.14,1);F(p.h,[[-.5,-1],[.4,-1],[.65,-.82],[.4,-.62],[-.5,-.62]])},
 car(p){F(p.k,[[-.85,-.18],[-.85,-.48],[-.45,-.52],[-.25,-.85],[.3,-.85],[.52,-.52],[.85,-.45],[.85,-.18]]);R('#cdeefa',-.18,-.77,.4,.24,0);wheel(-.48,-.17,.18);wheel(.48,-.17,.18)},
 bus(p){R('#ffd23f',-.95,-.95,1.9,.78);for(let i=0;i<4;i++)R('#cdeefa',-.82+i*.44,-.82,.32,.26,0);wheel(-.55,-.16,.17);wheel(.55,-.16,.17)},
 lamp(){R(INK,-.05,-1.2,.1,1.2,0);R(INK,-.2,-.07,.4,.07,0);O('#ffe98a',0,-1.25,.2)},
 hydrant(){R('#d92f2a',-.2,-.62,.4,.62);R('#d92f2a',-.36,-.45,.72,.17);O('#d92f2a',0,-.64,.2,.14)},
 bench(){for(const x of[-.55,.45])R(INK,x,-.3,.1,.3,0);R('#a8703f',-.7,-.4,1.4,.13);R('#a8703f',-.7,-.72,1.4,.15)},
 bin(p){F('#8c95a0',[[-.3,-.7],[.3,-.7],[.23,0],[-.23,0]]);R(p.d,-.38,-.82,.76,.14)},
 stall(p){R('#fff6ea',-.6,-.5,1.2,.5);for(let i=0;i<4;i++)R(i%2?'#fff':p.k,-.72+i*.36,-1,.36,.32)},
 crate(){R('#b98a56',-.45,-.75,.9,.75);L([-.45,-.75],[.45,0]);L([.45,-.75],[-.45,0])},
 skull(){O('#fff7e8',0,-.42,.4,.36);R('#fff7e8',-.2,-.22,.4,.2);O(INK,-.15,-.42,.1,.1,0);O(INK,.15,-.42,.1,.1,0)},
 bone(){g.save();g.rotate(-.35);R('#fff7e8',-.5,-.28,1,.15);for(const x of[-.5,.5]){O('#fff7e8',x,-.31,.12);O('#fff7e8',x,-.12,.12)}g.restore()},
 crow(){L([-.05,-.2],[-.05,0]);F(INK,[[-.65,-.35],[-.1,-.6],[.2,-.72],[.4,-.55],[.25,-.25],[-.2,-.2]]);F('#ffb52e',[[.36,-.62],[.62,-.5],[.36,-.46]])},
 post(){F('#8a6a50',[[-.4,0],[-.45,-.7],[-.3,-.85],[-.22,0]]);F('#8a6a50',[[.2,0],[.22,-.5],[.36,-.62],[.4,0]]);L([-.5,-.4],[.5,-.28])},
 weed(){g.strokeStyle='#5a4a3a';for(const[a,b]of[[-.5,.55],[-.2,.85],[.12,.9],[.45,.6]])L([0,0],[a,-b]);g.strokeStyle=INK},
 tumble(){g.save();g.strokeStyle='#8a5f34';for(const[a,b]of[[.45,.45],[.2,.45],[.45,.2]]){g.beginPath();g.ellipse(0,-.45,a,b,.5,0,7);g.stroke()}g.restore()},
 pot(p){F(p.k,[[-.2,0],[-.42,-.4],[-.18,-.78],[.18,-.78],[.42,-.4],[.2,0]]);R(p.h,-.24,-.9,.48,.13);R(p.h,-.38,-.48,.76,.1,0)},
 shoot(){R('#4f9a5a',-.13,-.85,.26,.85);R('#4f9a5a',-.42,-.6,.14,.26);R('#4f9a5a',-.42,-.42,.32,.12);O('#ff8fb0',0,-.88,.13)},
 drone(p){O(p.l,0,-.85,.34,.2);O(p.k,0,-.82,.11);L([-.32,-.9],[-.62,-1.02]);L([.32,-.9],[.62,-1.02]);R(INK,-.84,-1.08,.44,.07,0);R(INK,.4,-1.08,.44,.07,0)},
 antenna(p){L([-.3,0],[0,-.8]);L([.3,0],[0,-.8]);L([0,-.8],[0,-1.2]);F(p.l,[[-.5,-1.05],[.05,-.62],[-.35,-.5]]);O(p.k,0,-1.22,.1)},
 shard(p){F(p.k,[[-.3,0],[-.35,-.5],[-.12,-.85],[.05,0]]);F(p.h,[[.05,0],[.12,-.5],[.35,-.6],[.4,0]])}
};
const NEARBY={city:['car','lamp','hydrant','bench','bin','stall','bus','sign'],town:['well','barrel','cart','hay','sign','hen','sheep','flowers','bush'],wild:['flowers','bush','stump','pebbles','mushroom','sheep','log','tent'],dry:['tumble','skull','pot','shoot','pebbles','sign','crate'],dead:['skull','bone','crow','post','weed','pebbles','crate'],tech:['drone','antenna','crate','barrel','lamp','shard']};
const THEME={};for(const[t,l]of Object.entries({city:'block tower neon factory billboard villa beacon web toy',town:'house cottage field windmill hall pagoda pond fence',wild:'peak totem fern palm oak pine bamboo shroom stones gamma rock',dry:'mesa dune pyramid obelisk cactus',dead:'ruin spike trench bones grave deadtree crater volcano furnace',tech:'pylon machine hive hangar crystal'}))l.split(' ').forEach(k=>THEME[k]=t);
// Scatter them in the gaps, and file them by map square so only the visible ones are drawn
const TC=240,TINIES=new Map(),near=new Map();
for(const q of PROPS){const k=Math.floor(q.x/80)+','+Math.floor(q.y/80);(near.get(k)||near.set(k,[]).get(k)).push(q)}
for(let j=0;j<H/27;j++)for(let i=0;i<W/30;i++){
  const x=(i+.15+hash(i,j,71)*.7)*30,y=(j+.15+hash(i,j,72)*.7)*27,o=ownerAt(x,y);if(o<0)continue;const d=DOMAINS[o];
  if([[-16,0],[16,0],[0,-18],[0,10]].some(t=>ownerAt(x+t[0],y+t[1])!==o)||Math.abs(y-wallY(x))<92&&x>800&&x<4050&&!d.isle||nearSeat(x,y,d))continue;
  let best=null,bd=1e9,hit=false;const a=Math.floor(x/80),b=Math.floor(y/80);
  for(let u=a-1;u<=a+1&&!hit;u++)for(let v=b-1;v<=b+1&&!hit;v++)for(const q of near.get(u+','+v)||[]){const dx=Math.abs(x-q.x),dy=y-q.y;if(dx<q.s*.8+9&&dy>-q.s*1.25&&dy<17){hit=true;break}const D=dx+Math.abs(dy);if(D<bd&&q.k){bd=D;best=q}}
  if(hit||RIVERS.some(r=>r.pts.some((q,n)=>{if(!n)return false;const s=r.pts[n-1],l=(q[0]-s[0])**2+(q[1]-s[1])**2,t=Math.max(0,Math.min(1,((x-s[0])*(q[0]-s[0])+(y-s[1])*(q[1]-s[1]))/l));return Math.hypot(x-s[0]-t*(q[0]-s[0]),y-s[1]-t*(q[1]-s[1]))<30})))continue;
  const l=NEARBY[THEME[best?.k||d.g[0]]||'wild'],k=l[Math.floor(hash(i,j,73)*l.length)],c=Math.floor(x/TC)+','+Math.floor(y/TC);
  (TINIES.get(c)||TINIES.set(c,[]).get(c)).push({k,x,y,d,s:8+hash(i,j,74)*3,at:.225*Math.pow(6,hash(i,j,75)),flip:hash(i,j,76)<.5});
}
for(const l of TINIES.values())l.sort((a,b)=>a.y-b.y);
// How far something has grown at this zoom: 0 = still hidden, 1 = full size, with a small bounce on the way
const grown=(s,at)=>{const t=Math.max(0,Math.min(1,(s-at)/(at*.22)));return t===0||t===1?t:1+2.2*Math.pow(t-1,3)+1.2*Math.pow(t-1,2)};
// Each drawing is made once per domain at two sizes, then stamped
const stamps=new Map();
function stamp(q,big){const id=q.k+q.d.id+big;let c=stamps.get(id);if(c)return c;const n=big?168:42;c=document.createElement('canvas');c.width=c.height=n;const old=g;g=c.getContext('2d');g.translate(n/2,n*.92);g.scale(n*.42,n*.42);g.lineWidth=.1;g.lineJoin=g.lineCap='round';g.strokeStyle=INK;g.fillStyle='rgba(27,20,32,.2)';g.beginPath();g.ellipse(.1,0,.75,.12,0,0,7);g.fill();TINY[q.k](q.d.pal);g=old;stamps.set(id,c);return c}
function drawTiny(cx,s,z,dpr,x0,y0,x1,y1,S2){if(z<.225)return 0;let n=0;
  for(let j=Math.floor((y0-20)/TC);j<=(y1+30)/TC;j++)for(let i=Math.floor((x0-20)/TC);i<=(x1+20)/TC;i++)for(const q of TINIES.get(i+','+j)||[]){const f=grown(z,q.at);if(!f)continue;
    const w=Math.max(q.s*s,6.5)*f/.42,[a,b]=S2(q.x,q.y),c=stamp(q,w*dpr>46);n++;if(q.flip){cx.save();cx.translate(a,b);cx.scale(-1,1);cx.drawImage(c,-w/2,-w*.92,w,w);cx.restore()}else cx.drawImage(c,a-w/2,b-w*.92,w,w)}
  return n}
