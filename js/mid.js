// ---- medium scenery: more of each land's own trees, houses, buildings and mountains, which rise out of the gaps as you zoom in.
// The whole-planet view never shows them.
const MIDS=new Map(),MC=240;
// How wide (each side) and how tall each kind is, so new pieces only go where they really fit
const BULK={};'mesa .97 .87 furnace .63 1.73 block .63 1.07 crystal .6 1.63 fern .83 .87 shroom .67 1.3 peak 1.03 1.57 ruin .63 1.17 spike .67 1.87 totem .3 1.33 palm .77 1.23 pyramid .97 1.27 dune 1.03 .7 gamma 1.03 1.43 pine .53 1.5 bones .63 .63 stones .7 .9 rock .63 .8 obelisk .23 1.67 tower .57 2.5 factory .93 1.73 trench .93 .5 field .93 .47 hangar .83 .8 fence .83 .97 billboard .63 1.23 pylon .53 1.63 windmill .8 1.73 oak .57 1.27 pagoda .73 1.73 cottage .63 1.03 cactus .5 1.03 bamboo .7 1.47 volcano 1.03 1.77 crater .9 .53 house .6 1 hall .87 .97 web .83 1.13 villa .63 .77 grave .7 .7 neon .53 2.33 pond .87 .53 toy .83 .87 beacon .23 1.7 hive .67 1.33 deadtree .5 1.13 machine .63 1.27'.split(' ').forEach((v,i,a)=>{if(i%3===0)BULK[v]=[+a[i+1],+a[i+2]]});
{const file=(m,c,x,y,q)=>{const k=Math.floor(x/c)+','+Math.floor(y/c);(m.get(k)||m.set(k,[]).get(k)).push(q)},props=new Map(),specks=new Map(),taken=new Map();
 for(const q of PROPS)file(props,80,q.x,q.y,q);for(const l of TINIES.values())for(const q of l)file(specks,80,q.x,q.y,q);
 const round=(m,x,y,f)=>{const a=Math.floor(x/80),b=Math.floor(y/80);for(let u=a-1;u<=a+1;u++)for(let v=b-1;v<=b+1;v++)if((m.get(u+','+v)||[]).some(f))return true;return false};
 const byRiver=(x,y)=>RIVERS.some(r=>r.pts.some((q,n)=>{if(!n)return false;const s=r.pts[n-1],l=(q[0]-s[0])**2+(q[1]-s[1])**2,t=Math.max(0,Math.min(1,((x-s[0])*(q[0]-s[0])+(y-s[1])*(q[1]-s[1]))/l));return Math.hypot(x-s[0]-t*(q[0]-s[0]),y-s[1]-t*(q[1]-s[1]))<38}));
 for(let j=0;j<H/15;j++)for(let i=0;i<W/17;i++){
  const x=(i+hash(i,j,81))*17,y=(j+hash(i,j,82))*15,o=ownerAt(x,y);if(o<0)continue;const d=DOMAINS[o],s=15+hash(i,j,83)*7,k=d.g[Math.floor(hash(i,j,84)*d.g.length)],[hw,ht]=BULK[k]||[1,1.7];
  const over=q=>{const[u,t]=q.lm?[2,3]:BULK[q.k]||[1,1.7];return Math.abs(x-q.x)<hw*s+u*q.s+2.5&&y-ht*s<q.y+4&&y+4>q.y-t*q.s};
  if(round(props,x,y,over)||round(taken,x,y,over)||round(specks,x,y,q=>Math.abs(x-q.x)<hw*s+5&&q.y>y-2&&q.y<y+11))continue;
  if([[-26,0],[26,0],[0,-34],[0,14]].some(t=>ownerAt(x+t[0],y+t[1])!==o)||Math.abs(y-wallY(x))<100&&x>800&&x<4050&&!d.isle||nearSeat(x,y,d)||byRiver(x,y))continue;
  const q={k,x,y,s,d,v:Math.floor(hash(i,j,85)*3),at:.55*Math.pow(1.75,hash(i,j,86)),ms:450+hash(i,j,87)*350,up:0,seen:-9};
  file(taken,80,x,y,q);file(MIDS,MC,x,y,q)}
 for(const l of MIDS.values())l.sort((a,b)=>a.y-b.y)}
// Each one takes its own half second or so to rise, however fast the zoom moves
const pace={n:0,at:0,dt:16,was:0,left:0,busy:false};
const midStamps=new Map();
function midStamp(q,n){const id=q.k+q.d.id+q.v+'/'+n;let c=midStamps.get(id);if(!c){c=document.createElement("canvas");c.width=c.height=n*4;const x=c.getContext('2d');x.scale(n,n);prop(x,{k:q.k,d:q.d,x:2,y:3.2,s:1,r:q.v/3+.15});midStamps.set(id,c)}return c}
function drawMids(cx,s,z,dpr,x0,y0,x1,y1,S2,still,now){
  pace.dt=Math.min(34,now-(pace.at||now));pace.at=now;pace.busy=false;if(!pace.n)pace.was=z;pace.n++;
  if(z>=.55||pace.left){let n=0;
    for(let j=Math.floor((y0-10)/MC);j<=(y1+50)/MC;j++)for(let i=Math.floor((x0-40)/MC);i<=(x1+40)/MC;i++)for(const q of MIDS.get(i+','+j)||[]){
      if(q.seen<pace.n-1)q.up=pace.was>q.at?1:0;q.seen=pace.n;const to=z>q.at?1:0;
      if(q.up!==to){q.up=still?to:to?Math.min(1,q.up+pace.dt/q.ms):Math.max(0,q.up-pace.dt/q.ms);if(q.up!==to)pace.busy=true}
      if(!q.up)continue;n++;const f=q.up*q.up*(3-2*q.up),k=q.s*s*(.5+.5*f),p=k*dpr,[a,b]=S2(q.x,q.y);cx.globalAlpha=Math.min(1,f*1.4);
      if(p>70&&f===1)prop(cx,{k:q.k,d:q.d,x:a,y:b,s:k,r:q.v/3+.15});else cx.drawImage(midStamp(q,p<=18?18:p<=36?36:72),a-2*k,b-3.2*k,4*k,4*k)}
    cx.globalAlpha=1;pace.left=n}
  pace.was=z;return pace.busy}
