{
const $=i=>document.getElementById(i),cv=$('map'),cx=cv.getContext('2d'),mini=$('mini'),mx=mini.getContext('2d'),still=matchMedia('(prefers-reduced-motion:reduce)');
const PP={};PEOPLE.forEach(p=>PP[p.id]=p);
const CP={};CAST.forEach(p=>CP[p.id]=p);const FP={};FILM_PLACES.forEach(f=>{FP[f.id]=f;f.who.forEach(q=>(CP[q]||FACE[q]).spot=f)});
// One record for a film face, with or without a comics card
const face=id=>CP[id]||(FACE[id]&&{id,name:FACE[id][0],actor:FACE[id][1],status:FACE[id][2],spot:FACE[id].spot});
// Stand each banner on open ground, clear of the landmark, place names and other banners
const taken=[...PLACES.map(p=>[p.x-85,p.y-22,p.x+85,p.y+42]),...DOMAINS.map(d=>[d.sx-125,d.sy-105,d.sx+125,d.sy+130]),...FILM_PLACES.filter(f=>f.at).map(f=>[BY[f.at].sx-135,BY[f.at].sy-200,BY[f.at].sx+135,BY[f.at].sy-100])];
function openGround(d,i){for(const need of[4,2,0])for(let R=120;R<620;R+=30)for(let k=0;k<20;k++){const a=(k*7%20)*Math.PI/10+i,x=d.sx+Math.cos(a)*R,y=d.sy+Math.sin(a)*R,b=[x-34,y-80,x+34,y+18];
  if([[0,0],[-30,0],[30,0],[-28,-74],[28,-74]].filter(t=>ownerAt(x+t[0],y+t[1])===d.i).length<=need||ownerAt(x,y)!==d.i)continue;if(taken.some(t=>b[0]<t[2]&&b[2]>t[0]&&b[1]<t[3]&&b[3]>t[1]))continue;taken.push(b);return[x,y]}return snap(d,d.sx+100,d.sy+100,12)}
for(const d of DOMAINS){const q=PEOPLE.filter(p=>p.at===d.id);q.forEach((p,i)=>{if(d.wall){p.mx=d.x+(i-(q.length-1)/2)*330+140;p.my=wallY(p.mx)-70;return}[p.mx,p.my]=openGround(d,i)})}
// A few stand slightly elsewhere, so their names fit early
{const m='franklin 2420 1220 doom 2400 1720 sue 2230 1467 valeria 2560 1680 strange 4287 410 reed 1846 1673 tchalla 3818 656 cyclops 4635 484 peter 2056 1237 miles 2059 1394 ross 2320 340 jamie 2600 1000 medusa 2087 1592 blackbolt 1697 1438 zhengzu 3319 853 magneto 3086 1829 kelly 1544 815 kate 1918 800 rogers 603 1511 arkon 514 300 howard 3883 2020 starlord 1747 1301 wanda 2730 2142 carol 1225 2149 thor 2956 1297 sinister 890 2190 apocalypse 2798 320 maestro 2140 281 logan 761 582 shehulk 268 1900 shangchi 3191 832 parker 2293 1872 regent 2647 1817 osborn 4000 1527 stark 974 1654 morgan 338 260 kaufmann 3665 959 ultron 2324 2747 nomad 1144 1607 johnny 2600 1440 galactus 2590 1240 clint 2860 2300'.split(' ');for(let i=0;i<m.length;i+=3)[PP[m[i]].mx,PP[m[i]].my]=[+m[i+1],+m[i+2]];for(const[k,x]of[['ben',2200],['thanos',2730],['brand',3060]])[PP[k].mx,PP[k].my]=[x,wallY(x)-70]}
// Zoom order: land names, then flags with each name a little later: film favourites, big comics names, everyone else. Smaller places, medium scenery (mid.js) and tiny objects (tiny.js) follow
const BIGNAMES='galactus clint gwen shehulk apocalypse ultron cyclops maker sinister molecule valeria franklin khonshu modok blackbolt medusa ross hyperion kate parker'.split(' ');
{const rest=PEOPLE.filter(p=>!BIGNAMES.includes(p.id)&&!KNOWN.some(k=>k[1]===p.id)).map(p=>p.id);
 [[KNOWN.map(k=>k[1]),0,.235,.035,.285,.045],[BIGNAMES,1,.305,.045,.375,.055],[rest,2,.37,.05,.46,.06]].forEach(([l,g,f,a,n,b])=>l.forEach((id,i)=>{const p=PP[id],t=i/l.length;p.group=g;p.rank=g*99+i;p.up=f+a*t;p.say=n+b*t;p.tag=p.name.replace(/ \(.*/,'')}))}
PLACES.forEach(p=>p.up=.47+.08*hash(p.x|0,p.y|0,8));
const RANKED=[...PEOPLE].sort((a,b)=>a.rank-b.rank);
let vw=1,vh=1,dpr=1,cam={x:2430,y:1650,s:.25},fly=null,lens='art',sel=null,filmOn=false,dirty=true,labels=[];try{filmOn=localStorage.getItem('atlas-film')==='1'}catch{}
const fit=()=>filmOn?Math.min(vw/(W+90),(vh-top()-(vw>640?74:0))/(H+90)):Math.min(vw/(W-250),(vh-top())/(H-150)),top=()=>document.querySelector('header').offsetHeight,home=()=>({x:W/2-(filmOn?0:20),y:H/2-(top()-(filmOn&&vw>640?74:0))/2/fit(),s:fit()});
function clamp(){cam.s=Math.max(fit()*.8,Math.min(4.5,cam.s));cam.x=Math.max(0,Math.min(W,cam.x));cam.y=Math.max(0,Math.min(H,cam.y))}
const names=new Map();
function size(){const first=vw===1;vw=innerWidth;vh=innerHeight;dpr=Math.min(2,devicePixelRatio||1,Math.max(1,Math.sqrt(4.6e6/(vw*vh))));names.clear();cv.width=vw*dpr;cv.height=vh*dpr;if(first)Object.assign(cam,home());clamp();dirty=true;document.body.style.setProperty('--tools',$('tools').offsetHeight+'px')}
// Panel covers part of the map, so aim for the middle of what is still visible.
function flyTo(x,y,s){const open=!$('panel').hidden,small=vw<=640;const t={x:x+(open&&!small?$('panel').offsetWidth/2/s:0),y:y+(open&&small?vh*($('panel').classList.contains('chapter')?.345:.24)/s:-20/s),s};
  if(still.matches){cam=t;clamp();dirty=true;return}fly={a:{...cam},b:t,t:performance.now()}}
const S2=(x,y)=>[(x-cam.x)*cam.s+vw/2,(y-cam.y)*cam.s+vh/2],W2=(x,y)=>[(x-vw/2)/cam.s+cam.x,(y-vh/2)/cam.s+cam.y];

// ---- drawing
const CLOUDS=Array.from({length:11},(_,i)=>({x:hash(i,1)*W*1.3,y:hash(i,2)*H,s:90+hash(i,3)*110,v:9+hash(i,4)*10}));
const SHIPS=[[350,1500,150,420,0],[4600,1500,110,520,2],[2400,95,1500,45,1],[560,2760,170,150,4],[4420,2700,170,190,3]];
// While nothing is moving, paint the next sharper squares, so the first zoom finds them ready
const ahead=()=>vw>640?2:1,todo=[];for(const z of[1,2])for(let j=0;j<Math.ceil(H*LV[z]/TS);j++)for(let i=0;i<Math.ceil(W*LV[z]/TS);i++)todo.push([z,i,j]);
function prepare(){while(todo.length&&todo[0][0]<=ahead()){const[z,i,j]=todo.shift(),k=z+'/'+i+'/'+j;if(tiles.has(k))continue;const t=makeTile(z,i,j);tiles.set(k,t);cx.drawImage(t,0,0,1,1,0,0,1,1);return}}
function drawTiles(){
  let z=LV.findIndex(s=>s>=cam.s*dpr*.8);if(z<0)z=LV.length-1;const w=TS/LV[z],[x0,y0]=W2(0,0),[x1,y1]=W2(vw,vh);let made=0,miss=false;const t0=performance.now();
  for(let j=Math.max(0,Math.floor(y0/w));j<=Math.min(Math.ceil(H/w)-1,Math.floor(y1/w));j++)for(let i=Math.max(0,Math.floor(x0/w));i<=Math.min(Math.ceil(W/w)-1,Math.floor(x1/w));i++){
    const key=z+'/'+i+'/'+j;let t=tile(z,i,j);if(!t&&(!made||performance.now()-t0<14)){t=makeTile(z,i,j);made++}
    const[a,b]=S2(i*w,j*w),q=w*cam.s;
    if(t){tiles.delete(key);tiles.set(key,t);cx.drawImage(t,a,b,q+.6,q+.6)}
    else{miss=true;for(let k=z-1;k>=0;k--){const f=2**(z-k),u=tile(k,Math.floor(i/f),Math.floor(j/f));if(u){const n=TS/f;cx.drawImage(u,(i%f)*n,(j%f)*n,n,n,a,b,q+.6,q+.6);break}}}
  }
  const max=vw>640?230:130;if(tiles.size>max)for(const k of tiles.keys()){if(tiles.size<=max-20)break;if(+k[0]>ahead())tiles.delete(k)}
  return miss;
}
const lensOf=d=>lens==='family'?FAM[d.fam]:lens==='rule'?RULE[d.rule]:DANGER[d.danger];
// Outlined names are slow to draw, so each is drawn once per size step and that picture is scaled to fit in between.
function text(s,x,y,px,fill='#fff',w=900){const n=Math.ceil(Math.log(px*dpr)/.14-1e-6),id=s+fill+w+n;let c=names.get(id);
  if(!c){const p=Math.exp(n*.14),font=`${w} ${p}px "Londrina Solid",Impact,sans-serif`,o=Math.max(3.5*dpr,p*.24);c=document.createElement('canvas');let q=c.getContext('2d');q.font=font;c.width=Math.ceil(q.measureText(s).width+o*2+4);c.height=Math.ceil(p*1.5+o*2);q=c.getContext('2d');
    q.font=font;q.textAlign='center';q.textBaseline='middle';q.lineJoin='round';q.lineWidth=o;q.strokeStyle=INK;q.strokeText(s,c.width/2,c.height/2);q.fillStyle=fill;q.fillText(s,c.width/2,c.height/2);c.p=p;names.set(id,c);if(names.size>900)names.delete(names.keys().next().value)}
  const k=px/c.p;cx.drawImage(c,x-c.width*k/2,y-c.height*k/2,c.width*k,c.height*k)}
// Name widths, measured once and scaled
const widths=new Map(),wide=(t,w)=>{let v=widths.get(w+t);if(!v){cx.font=`${w} 100px "Londrina Solid",Impact,sans-serif`;v=cx.measureText(t).width/100;widths.set(w+t,v)}return v};
// A land's name, on two lines if it's long, moved up or down if something is in the way
function landName(d,s,x,y,hit){const px=Math.max(13,Math.min(38,54*s+(d.id==='doomstadt'?4:0)));let ls=[d.name],m=wide(d.name,900);
  if(m>5.6&&d.name.includes(' ')&&!d.wall){const q=d.name.split(' ');let best=1e9;for(let i=1;i<q.length;i++){const a=q.slice(0,i).join(' '),b=q.slice(i).join(' '),v=Math.max(wide(a,900),wide(b,900));if(v<best){best=v;ls=[a,b]}}m=best}
  for(const o of[0,-px*1.3,px*1.2,-px*2.6]){const r=[x-m*px/2-4,y+o-px*.5*ls.length,x+m*px/2+4,y+o+px*.5*ls.length];if(!hit(r))return{r,px,ls,o}}}
const landAt=d=>d.wall?[2420,2508]:[d.sx,d.sy+86],crosses=(a,b)=>a[0]<b[2]&&a[2]>b[0]&&a[1]<b[3]&&a[3]>b[1];
const LANDS=[...DOMAINS].sort((a,b)=>(b.id==='doomstadt')-(a.id==='doomstadt')||(b.wall||0)-(a.wall||0)||b.bb[2]-b.bb[0]-(a.bb[2]-a.bb[0]));
// Lands the film uses. A land can hold more than one of its places
const LIT=new Map();for(const f of FILM_PLACES)if(f.at)LIT.set(BY[f.at],[...LIT.get(BY[f.at])||[],f]);
// A banner with its name under it, and a place's dot with its name
const flagH=s=>Math.max(36,Math.min(150,76*s)),tagP=s=>Math.max(12,Math.min(22,13*s)),dotR=s=>Math.min(11,5+s*4),dotP=s=>Math.min(21,12+s*6);
const flagOnly=(q,s,x,y)=>{const h=flagH(s),w=h*.375;return[x-w,y-h,x+w,y+4]};
const flagBox=(q,s,x,y)=>{const h=flagH(s),w=Math.max(h*.75,wide(q.tag,400)*tagP(s)+6)/2;return[x-w,y-h,x+w,y+tagP(s)+6]};
// A place's name goes below its dot, or above or beside it if that fits sooner
const dotText=(p,s,x,y)=>{const w=wide(p.name,400)*dotP(s)/2+3,R=dotR(s),h=dotP(s);return[[x,y+R+h*.6+2],[x,y-R-h*.6-2],[x+R+w+2,y],[x-R-w-2,y]][p.side||0]};
const dotBox=(p,s,x,y)=>{const w=wide(p.name,400)*dotP(s)/2+3,R=dotR(s),h=dotP(s)*.6+2,[a,b]=dotText(p,s,x,y);return[Math.min(x-R,a-w),Math.min(y-R,b-h),Math.max(x+R,a+w),Math.max(y+R,b+h)]};
// Find how close you must be before each one fits. The more important one wins, and once shown it stays while you zoom in
function settle(){const steps=[];for(let s=4.5;s>.07;s*=.95){const used=[];for(const d of LANDS){const[x,y]=landAt(d),n=landName(d,s,x*s,y*s,r=>used.some(u=>crosses(r,u)));if(n)used.push(n.r)}steps.push({s,used,marks:DOMAINS.filter(d=>!d.wall).map(d=>[(d.sx-62)*s,(d.sy-130)*s,(d.sx+62)*s,(d.sy+40)*s])})}
  const fits=(q,box,x,y,up,own)=>{let n=0;for(;n<steps.length&&steps[n].s>=up;n++){const{s,used,marks}=steps[n],b=box(q,s,x*s,y*s),on=u=>u!==own?.[n]&&crosses(b,u);if(used.some(on)||box!==dotBox&&marks.some(on))break}return n};
  const keep=(q,box,x,y,up,own)=>{const n=fits(q,box,x,y,up,own),l=steps.slice(0,n).map(t=>box(q,t.s,x*t.s,y*t.s));l.forEach((b,i)=>steps[i].used.push(b));return{l,at:!n?9:n<steps.length&&steps[n].s<up?up:steps[n-1].s}};
  // Within each group all the flags find room first, then the names
  for(const g of[0,1,2]){const q=RANKED.filter(p=>p.group===g);for(const p of q){const k=keep(p,flagOnly,p.mx,p.my,p.up);p.from=k.at;p.own=k.l}for(const p of q)p.named=keep(p,flagBox,p.mx,p.my,Math.max(p.say,p.from),p.own).at}
  for(const p of PLACES){let best=-1,side=0;for(let i=0;i<4;i++){p.side=i;const n=fits(p,dotBox,p.x,p.y,p.up);if(n>best){best=n;side=i}}p.side=side;p.from=keep(p,dotBox,p.x,p.y,p.up).at}}
// Scenery that comes in later keeps clear of banners and names
function clearing(){for(const[grid,tall]of[[MIDS,1],[TINIES,0]])for(const[k,l]of grid)grid.set(k,l.filter(q=>{const[u,t]=tall&&BULK[q.k]||[1,1],s=q.at,b=[(q.x-u*q.s)*s,(q.y-t*q.s)*s,(q.x+u*q.s)*s,(q.y+3)*s];
  return!PEOPLE.some(p=>Math.abs(p.mx-q.x)<200&&Math.abs(p.my-q.y)<200&&crosses(b,flagBox(p,s,p.mx*s,p.my*s)))&&!PLACES.some(p=>Math.abs(p.x-q.x)<200&&Math.abs(p.y-q.y)<200&&crosses(b,dotBox(p,s,p.x*s,p.y*s)))}))}
// How close the reader is, counted from the whole-planet view, so big screens also start with a clean overview
const near1=s=>s*Math.min(1,.205/fit());
function drawLabels(){
  labels=[];const used=[],spots=new Map();cx.textAlign='center';cx.textBaseline='middle';if(filmOn)for(const f of BOXES)drawGroup(f,used);const s=cam.s,hit=r=>used.some(u=>crosses(r,u));
  const land=d=>{const[x,y]=S2(...landAt(d));if(x<-200||x>vw+200||y<-160||y>vh+160)return;const n=landName(d,s,x,y,hit);spots.set(d,n?n.r:[x,y,x,y]);if(!n)return;
    used.push(n.r);n.ls.forEach((l,i)=>text(l,x,y+n.o+(i-(n.ls.length-1)/2)*n.px*.95,n.px,d===sel?'#ffd23f':'#fff'));labels.push({r:n.r,d})};
  // Once the film's names open, their lands go first, so nearby names make room instead of hiding them
  const all=sel?[sel,...LANDS.filter(d=>d!==sel)]:LANDS,first=filmOn&&opened(s)?all.filter(d=>LIT.has(d)):all;first.forEach(land);
  if(filmOn)for(const[d,l]of LIT)if(spots.has(d))drawMark(d,l,spots.get(d),used,hit);if(first!==all)all.filter(d=>!LIT.has(d)).forEach(land);
  const z=near1(s);
  const hung=[];if(z>.235)for(const q of RANKED){const f=grown(z,Math.max(q.up,near1(q.from)),.06);if(!f)continue;const[x,y]=S2(q.mx,q.my),t=flagBox(q,s,x,y),b=flagOnly(q,s,x,y);if(t[0]>vw||t[2]<0||t[1]>vh||t[3]<0||s<.62&&hit(b))continue;
    const h=flagH(s)*f,w=h*.75;cx.fillStyle='rgba(27,20,32,.3)';cx.beginPath();cx.ellipse(x+w*.12,y+3,w*.4,h*.06,0,0,7);cx.fill();const o=warm('who:'+q.id)*h*.04;cx.fillStyle='#6b4630';cx.fillRect(x-2,y-h*.9-o,4,h*.92+o);cx.drawImage(thumb(q.id),x-w/2,y-h-o,w,h);hung.push({q,x,y,b,t})}
  // Then the names, fading in once there's room
  for(const o of hung)used.push(o.b);
  for(const{q,x,y,b,t}of hung){const at=Math.max(q.say,near1(q.named)),a=Math.min(1,(z-at)/(at*.012)),px=tagP(s),n=[t[0],y+4,t[2],t[3]],on=a>0&&!used.some(u=>u!==b&&crosses(n,u));
    if(on){used.push(n);cx.globalAlpha=a;text(q.tag,x,y+px*.6+4,px,hot==='who:'+q.id?'#ffeeb0':'#fff',400);cx.globalAlpha=1}labels.push({r:on?t:b,who:q.id,named:on})}
  if(z>.47)for(const p of PLACES){const f=grown(z,Math.max(p.up,near1(p.from)),.06);if(!f)continue;const[x,y]=S2(p.x,p.y),r=dotBox(p,s,x,y);if(r[0]>vw||r[2]<0||r[1]>vh||r[3]<0||hit(r))continue;const R=dotR(s),px=dotP(s);
    used.push(r);cx.beginPath();cx.arc(x,y,R*f,0,7);cx.fillStyle='#fff';cx.fill();cx.lineWidth=3;cx.strokeStyle=INK;cx.stroke();text(p.name,...dotText(p,s,x,y),px,'#fff',400);labels.push({r:[Math.min(r[0],x-15),Math.min(r[1],y-15),Math.max(r[2],x+15),Math.max(r[3],y+15)],d:p.d,p})}
}
// A loose brick in the Shield, for developers who zoom right in 
const BRICK={x:3392,w:24,h:12};BRICK.y=wallY(BRICK.x)-24;
function drawBrick(){const s=cam.s;if(s<1.8)return;const[x,y]=S2(BRICK.x,BRICK.y),w=BRICK.w*s,h=BRICK.h*s;if(x<-w||x>vw+w||y<-h||y>vh+h)return;cx.save();cx.translate(x,y);cx.rotate(-.07);cx.lineWidth=Math.max(2,1.6*s);cx.strokeStyle=INK;cx.lineJoin='round';cx.fillStyle='#b3a688';cx.fillRect(-w/2,-h/2,w,h);cx.strokeRect(-w/2,-h/2,w,h);cx.fillStyle='#4a3f38';cx.font=`700 ${h*.72}px ui-monospace,Menlo,monospace`;cx.textAlign='center';cx.textBaseline='middle';cx.fillText('</>',0,h*.04);cx.restore();const p=Math.max(0,22-h/2);labels.push({r:[x-w/2-4,y-h/2-p,x+w/2+4,y+h/2+p],v:'contribute'})}
// MCU notes on the map. Comics names always lead: a land the film uses has a small round red button by its name, with a star, or a question mark where the place is a guess. A little closer it opens into the film's name, always fully or not at all, and a thin red border fades in
const part=(v,a,b)=>Math.max(0,Math.min(1,(v-a)/(b-a))),mix=(a,b,k)=>a+(b-a)*k,closer=s=>part(s/fit(),1.04,1.18),opened=s=>s>=fit()*1.06;
// What the mouse is over: a film name, a person or a land. Each answers a little differently, and always faintly
let hot=null,busy=false;const eased=new Map();
// Moves a value to 0 or 1 on its own clock, so it always finishes, wherever the zoom or the mouse stops
function tween(key,to,ms){const now=performance.now(),g=eased.get(key)||{v:to,at:-1e9},dt=now-g.at;g.v=still.matches||dt>300?to:to>g.v?Math.min(1,g.v+dt/ms):Math.max(to,g.v-dt/ms);g.at=now;eased.set(key,g);if(g.v!==to)busy=true;return g.v*g.v*(3-2*g.v)}
const warm=id=>tween(id,hot===id?1:0,170),hotId=l=>!l?null:l.film||(l.who?'who:'+(l.box||'')+l.who:l.d?'land:'+l.d.id:null),hover=l=>{const h=hotId(l);if(h!==hot){hot=h;dirty=true}};
// A small button on the map: a sign (star, ? or none) and a name. Under the mouse its writing turns pale yellow and a shine crosses it once, while a star turns around and a question mark tilts its head one way, then the other
const pillW=(name,px,sign)=>wide(name,900)*px+px*(sign?1.95:1.3);
function pill([a,b,c,d],px,name,sign,id,k=1,shine=tween('shine:'+id,hot===id?1:0,hot===id?700:1)){const h=d-b,y=(b+d)/2,o=warm(id),ink=`rgb(255,${mix(255,226,o)|0},${mix(255,130,o)|0})`,e=Math.max(1.5,px*.12),face=()=>{cx.beginPath();cx.roundRect(a,b,c-a,h,h/2)};
  cx.lineJoin='round';cx.save();cx.save();cx.translate(0,e);face();cx.fillStyle=cx.strokeStyle=INK;cx.lineWidth=e*1.5;cx.stroke();cx.fill();cx.restore();face();cx.stroke();cx.fillStyle='#d92f2a';cx.fill();if(shine>0&&shine<1){const u=mix(a-h*1.5,c+h,shine);cx.save();face();cx.clip();cx.fillStyle='rgba(255,226,130,.42)';cx.beginPath();cx.moveTo(u+h*.5,b);cx.lineTo(u+h*1.2,b);cx.lineTo(u+h*.7,d);cx.lineTo(u,d);cx.fill();cx.restore()}cx.fillStyle=ink;
  if(sign){const u=a+h/2;if(sign==='?'){cx.font=`900 ${px}px "Londrina Solid",Impact,sans-serif`;cx.save();cx.translate(u,y+px*.05);cx.rotate(Math.sin(shine*Math.PI*2)*.34);cx.fillText('?',0,0);cx.restore()}else{cx.beginPath();for(let i=0;i<10;i++){const g=i*Math.PI/5+shine*Math.PI*2,q=px*(i%2?.2:.44);cx.lineTo(u+Math.sin(g)*q,y-Math.cos(g)*q)}cx.fill()}}
  if(name&&k>=.3){face();cx.clip();cx.globalAlpha=(k-.3)/.7;cx.font=`900 ${px}px "Londrina Solid",Impact,sans-serif`;const w=wide(name,900)*px,x=a+px*(sign?1.3:.6);cx.fillText(name,x+w/2,y+px*.05);}cx.restore()}
function drawMark(d,l,n,used,hit){const s=cam.s,px=Math.max(11,Math.min(21,36*s)),h=px*1.4,m=h/2,name=l[0].name+(l[1]?' +'+(l.length-1):''),w=pillW(name,px,1)/2,x=(n[0]+n[2])/2,c=(n[1]+n[3])/2,box=(x,y,w)=>[x-w,y-m,x+w,y+m],free=l=>l.find(r=>!hit(r)),over=r=>used.reduce((t,u)=>t+Math.max(0,Math.min(r[2],u[2])-Math.max(r[0],u[0]))*Math.max(0,Math.min(r[3],u[3])-Math.max(r[1],u[1])),0),spot=l=>free(l)||l.reduce((a,b)=>over(b)<over(a)?b:a);
  const low=n[3]+m+1,high=n[1]-m-3,near=opened(s)&&free([0,-.5,.5].flatMap(o=>[box(x+o*w,low,w),box(x+o*w,high,w)])),far=spot([[n[2]+m,c],[x,low],[x,high],[n[0]-m,c],[n[2]+m*.6,low],[n[0]-m*.6,low],[n[2]+m*.6,high],[n[0]-m*.6,high]].map(([x,y])=>box(x,y,m))),r=near||far,id=l[1]?d.id:l[0].id;
  const k=tween(d,near?1:0,220),to=near||box(x,low,w),y=mix((far[1]+far[3])/2,(to[1]+to[3])/2,Math.min(1,k*1.8)),l0=mix(far[0],to[0],k),r0=mix(far[2],to[2],k);
  pill([l0,y-m,r0,y+m],px,k&&name,l[0].guess?'?':'*',l[1]?'land:'+id:id,k);used.push(r);labels.push(l[1]?{r,d}:{r,film:id})}
function drawLit(){const s=cam.s,k=closer(s),w=mix(1.2,2.4,part(s,.1,.5));if(!k)return;cx.lineJoin='round';cx.lineCap='butt';cx.strokeStyle='#d92f2a';cx.globalAlpha=k*.9;
  for(const[d,[f]]of LIT){const[a,b]=S2(d.bb[0],d.bb[1]),[c,e]=S2(d.bb[2],d.bb[3]);if(a>vw+20||b>vh+20||c<-20||e<-20)continue;cx.lineWidth=w/s;if(f.guess)cx.setLineDash([7/s,5/s]);cx.stroke(d.path);cx.setLineDash([])}cx.globalAlpha=1}
// Groups of people wait in the sea, everyone's flag in view. hd and room = space kept for the box's name and for the names under the flags. The box's name sits on top of the box when the map is small
const BOXES=FILM_PLACES.filter(f=>f.box),cells=(f,hd=46,room=26)=>{const[x,y,w,h,n]=f.box,rows=Math.ceil(f.who.length/n),[side,foot]=f.id==='f-fallen'?[40,26]:[16,18],cw=(w-side)/n,ch=(h-hd-foot)/rows,bh=Math.min(ch-room,(cw-10)/.75);return f.who.map((id,i)=>{const j=Math.floor(i/n),k=j===rows-1?f.who.length-j*n:n;return{id,x:x+w/2+(i%n-(k-1)/2)*cw,y:y+hd+6+j*ch,w:bh*.75,h:bh,cw,ch}})};
// How close the names under those flags appear, and each flag starts to answer on its own: a little before the small places, but never in the full view of a big screen. Long names take two lines, so they fit this early. cw = the width each flag has
const groupAt=()=>Math.max(.42,fit()*1.5),groupP=s=>Math.max(12,14*s);
const over=f=>hot===f.id||!!hot?.startsWith('who:'+f.id),tagLines=(id,cw)=>{const t=face(id).name.replace(/ \(.*|,.*/,'');if(t.length<(cw<120?11:12)||!t.includes(' '))return[t];const c=[...t].map((v,i)=>v===' '?i:-1).filter(i=>i>0).sort((a,b)=>Math.abs(a-t.length/2)-Math.abs(b-t.length/2))[0];return[t.slice(0,c),t.slice(c+1)]};
BOXES.forEach(f=>{f.cells=cells(f);f.tags=f.who.map(id=>tagLines(id,f.cells[0].cw))});
// Each group sits on its own ground, drawn in map units, and answers the mouse in its own way. o = how far the hover is in, r = runs once from 0 to 1 when the mouse arrives
const tint=(a,b,k)=>`rgb(${a.map((v,i)=>mix(v,b[i],k)|0)})`;let march=0,marched=0;
const crack=[[.744,0],[.679,.11],[.704,.15],[.6,.25],[.6,.84],[.579,.9],[.604,1]],ring=(fill,line,w)=>{cx.fillStyle=fill;cx.fill();cx.lineWidth=Math.max(w,w*.35/cam.s);cx.strokeStyle=line;cx.stroke()};
const GROUND={
'f-vault':(w,h,f,l,o,r)=>{ // frozen in green: glass with a sheen, and everyone in a tube. The frost clears and a light runs through the tubes
  cx.beginPath();cx.roundRect(0,0,w,h,16);ring('rgba(72,176,116,.8)',INK,6);cx.save();cx.clip();cx.translate(70*o,0);cx.fillStyle='rgba(214,255,226,.28)';for(const[a,b]of[[.1,.13],[.27,.04],[.72,.09]]){cx.beginPath();cx.moveTo(w*a+150,0);cx.lineTo(w*(a+b)+150,0);cx.lineTo(w*(a+b)-150,h);cx.lineTo(w*a-150,h);cx.fill()}cx.restore();
  for(const q of l){cx.beginPath();cx.roundRect(q.x-f.box[0]-q.w/2-8,q.y-f.box[1]-7,q.w+16,q.h+13,26);const c=(q.x-f.box[0])/w*.6;ring(tint([196,248,211],[246,255,240],Math.max(o*.55,Math.sin(part(r,c,c+.4)*Math.PI))),'#1f6b43',3)}},
'f-lost':(w,h,f,l,o,r)=>{ // two worlds that hit each other, under a red sky. The crack opens a little, with a jolt, and glows
  const gap=5+5*o+Math.sin(r*Math.PI*6)*(1-r)*4;if(o){cx.beginPath();for(const[x,y]of crack)cx.lineTo(w*x,h*y);cx.lineWidth=30;cx.globalAlpha=o;cx.strokeStyle='#ffc94a';cx.stroke();cx.globalAlpha=1}
  for(const[g,c]of[[-1,'#8d2a35'],[1,'#b0432f']]){cx.beginPath();cx.moveTo(g<0?0:w,g*7);for(const[x,y]of crack)cx.lineTo(w*x+g*gap,h*y+g*7);cx.lineTo(g<0?0:w,h+g*7);cx.closePath();ring(c,INK,6)}},
'f-fallen':(w,h,f,l,o)=>{ // a memorial stone. Candlelight comes up from below
  cx.beginPath();cx.moveTo(0,h);cx.lineTo(0,46);cx.quadraticCurveTo(0,0,60,-4);cx.quadraticCurveTo(w/2,-44,w-60,-4);cx.quadraticCurveTo(w,0,w,46);cx.lineTo(w,h);cx.closePath();ring('#3a3644',INK,6);if(o){const c=cx.createRadialGradient(w/2,h,10,w/2,h,h*1.1),a=o*(still.matches?.42:.42+.05*Math.sin(performance.now()/170)+.03*Math.sin(performance.now()/67));c.addColorStop(0,`rgba(255,190,100,${a})`);c.addColorStop(1,'rgba(255,190,100,0)');cx.save();cx.clip();cx.fillStyle=c;cx.fillRect(0,-50,w,h+50);cx.restore()}
  cx.beginPath();cx.moveTo(13,h-13);cx.lineTo(13,50);cx.quadraticCurveTo(13,12,64,8);cx.quadraticCurveTo(w/2,-30,w-64,8);cx.quadraticCurveTo(w-13,12,w-13,50);cx.lineTo(w-13,h-13);cx.closePath();cx.lineWidth=2.5;cx.strokeStyle=tint([138,132,150],[240,205,140],o);cx.stroke()},
'f-next':(w,h,f,l,o)=>{ // not filled in yet. The dashes set off around the box
  const now=performance.now();if(!still.matches)march+=o*Math.min(60,now-marched)*Math.max(.045,.012/cam.s);marched=now;
  cx.beginPath();cx.roundRect(0,0,w,h,16);cx.fillStyle=`rgba(255,255,255,${mix(.12,.22,o)})`;cx.fill();const e=Math.max(1,.45/cam.s);cx.lineDashOffset=-march;cx.setLineDash([Math.max(20,3.5/cam.s),Math.max(13,2.6/cam.s)]);cx.lineWidth=9*e;cx.strokeStyle=INK;cx.stroke();cx.lineWidth=4.5*e;cx.strokeStyle='#fff3c4';cx.stroke();cx.setLineDash([]);cx.lineDashOffset=0}};
function drawGroup(f,used){const s=cam.s,[x,y,w,h]=f.box,[X,Y]=S2(0,0),px=Math.max(12,Math.min(38,34*s)),n=pillW(f.name,px),l=Math.max(X+4,Math.min(X+W*s-n-4,X+(x+w/2)*s-n/2)),b=[X+x*s,Y+y*s,X+(x+w)*s,Y+(y+h)*s],k=part(s,.1,.19),low=b[1]+Math.max(26*s,px*.75),v=Math.max(mix(b[1]-px*.3,low,k),Math.min(low,top()+px*.7));if(Math.min(b[0],l)>vw||Math.max(b[2],l+n)<0||b[1]>vh||b[3]<0)return;
  const all=cells(f,Math.max(46*k,(v+px*.98+2-b[1])/s),mix(12,(groupP(s)*2.1+2)/s+(f.id==='f-vault'?13:3),part(s,.24,groupAt()))),ground=GROUND[f.id],on=over(f)?1:0,o=tween('in:'+f.id,on,420),wave=tween('wave:'+f.id,on,on?900:1),near=s>=groupAt(),shown=tween('names:'+f.id,near?1:0,220),tp=groupP(s);cx.save();cx.translate(b[0],b[1]);cx.scale(s,s);cx.lineJoin='round';ground(w,h,f,all,o,wave);cx.restore();
  used.push(b,[l,v-px*.7,l+n,v+px*.7]);labels.push({r:b,film:f.id},{r:[l,v-px*.7,l+n,v+px*.7],film:f.id});
  for(const[i,q]of all.entries()){const[u,v]=S2(q.x,q.y),m=q.w*s,n=q.h*s;const lift=warm('who:'+f.id+q.id),rise=lift*Math.min(n*.04,4*s);cx.drawImage(thumb(q.id),u-m/2,v-rise,m,n);if(f.id==='f-vault'){cx.fillStyle=`rgba(80,224,140,${mix(.15,.02,o)})`;cx.beginPath();cx.roundRect(u-m/2-8*s,v-7*s,m+16*s,n+13*s,26*s);cx.fill()}
    if(near)labels.push({r:[u-q.cw*s/2,v-3*s,u+q.cw*s/2,v+(q.ch-3)*s],who:q.id,box:f.id});if(shown){cx.globalAlpha=shown;f.tags[i].forEach((t,j)=>text(t,u,v+n+2+tp*(.62+j*.95),tp,lift?'#ffeeb0':'#fff',400));cx.globalAlpha=1}}
  pill([l,v-px*.7,l+n,v+px*.7],px,f.name,'',f.id,1,wave)}
function draw(now){
  cx.setTransform(dpr,0,0,dpr,0,0);cx.fillStyle=SEA;cx.fillRect(0,0,vw,vh);
  busy=false;let miss=drawTiles();const t=still.matches?0:now/1000;if(lens==='art')drawTiny(cx,cam.s,near1(cam.s),dpr,...W2(0,0),...W2(vw,vh),S2);if(lens==='art'&&drawMids(cx,cam.s,near1(cam.s),dpr,...W2(0,0),...W2(vw,vh),S2,still.matches,now))miss=true;
  cx.save();cx.translate(vw/2,vh/2);cx.scale(cam.s,cam.s);cx.translate(-cam.x,-cam.y);
  if(lens!=='art')for(const d of DOMAINS){cx.globalAlpha=.72;cx.fillStyle=lensOf(d)[1];cx.fill(d.path);cx.globalAlpha=1;cx.lineWidth=7;cx.strokeStyle=INK;cx.stroke(d.path)}
  for(const d of DOMAINS)if(!d.wall){const o=d===sel?0:warm('land:'+d.id);if(o){cx.fillStyle='#fff';cx.globalAlpha=.1*o;cx.fill(d.path);cx.globalAlpha=1}}
  if(filmOn)drawLit();
  // moving water
  cx.strokeStyle='rgba(255,255,255,.55)';cx.lineCap='round';cx.lineWidth=4;const[a0,b0]=W2(0,0),[a1,b1]=W2(vw,vh);
  for(let j=Math.max(0,Math.floor(b0/130));j<=Math.min(25,b1/130);j++)for(let i=Math.max(0,Math.floor(a0/170));i<=Math.min(28,a1/170);i++){const x=(i+hash(i,j,61))*170,y=(j+hash(i,j,62))*130;if([0,60,-60].some(q=>ownerAt(x+q,y)>=0||ownerAt(x,y+q)>=0))continue;const o=Math.sin(t*.9+i*2+j)*12;cx.beginPath();cx.moveTo(x-24+o,y);cx.quadraticCurveTo(x-12+o,y-12,x+o,y);cx.quadraticCurveTo(x+12+o,y-12,x+24+o,y);cx.stroke()}
  for(const[x,y,rx,ry,p]of SHIPS){const a=t*.035+p,u=x+Math.cos(a)*rx,v=y+Math.sin(a)*ry;if(ownerAt(u,v)>=0)continue;cx.save();cx.translate(u,v);cx.scale(Math.sin(a)>0?-30:30,30);cx.lineWidth=.09;cx.strokeStyle=INK;cx.lineJoin='round';g=cx;F('#8a4a2f',[[-1,-.25],[1,-.25],[.65,.2],[-.7,.2]]);L([0,-.25],[0,-1.5]);F('#fff7e8',[[.06,-1.45],[.85,-.45],[.06,-.42]]);F('#d92f2a',[[-.06,-1.3],[-.65,-.45],[-.06,-.42]]);cx.restore()}
  cx.lineWidth=10;cx.strokeStyle=INK;cx.strokeRect(-60,-60,W+120,H+120);cx.lineWidth=26;cx.strokeStyle='#ffd23f';cx.strokeRect(-82,-82,W+164,H+164);cx.lineWidth=10;cx.strokeStyle=INK;cx.strokeRect(-104,-104,W+208,H+208);
  cx.save();cx.translate(4560,3010);cx.scale(150,150);g=cx;cx.lineWidth=.035;cx.strokeStyle=INK;O('#fff8e8',0,0,.86);O('#ffd23f',0,0,.7);star(0,0,.68,'#fff',4,.25);cx.save();cx.rotate(Math.PI/4);star(0,0,.45,'#168a96',4,.3);cx.restore();F('#d92f2a',[[-.13,0],[0,-.8],[.13,0]]);O(INK,0,0,.07);cx.restore();cx.font='900 46px "Londrina Solid",Impact,sans-serif';cx.textAlign='center';cx.textBaseline='middle';cx.lineJoin='round';cx.lineWidth=11;cx.strokeStyle=INK;cx.strokeText('N',4560,2862);cx.fillStyle='#fff';cx.fillText('N',4560,2862);
  if(sel){cx.save();cx.lineWidth=8/Math.max(cam.s,.3)*.55;cx.strokeStyle='#fff';cx.stroke(sel.path);cx.lineWidth*=.55;cx.strokeStyle='#d92f2a';cx.setLineDash([26,16]);cx.lineDashOffset=-t*26;cx.stroke(sel.path);cx.restore()}
  if(lens==='art'&&cam.s<1.1){cx.globalAlpha=Math.min(.8,(1.1-cam.s)*1.4);for(const c of CLOUDS){const x=((c.x+t*c.v)%(W*1.3))-W*.15,s=c.s;if(ownerAt(x,c.y)>=0&&ownerAt(x+s,c.y)>=0)cx.globalAlpha=Math.min(.42,(1.1-cam.s));else cx.globalAlpha=Math.min(.85,(1.1-cam.s)*1.5);cx.fillStyle='#fff';cx.beginPath();for(const[a,b,r]of[[0,0,.5],[.5,-.18,.62],[1.05,0,.48],[.5,.12,.55]]){cx.moveTo(x+a*s+r*s*.6,c.y+b*s);cx.ellipse(x+a*s,c.y+b*s,r*s*.6,r*s*.36,0,0,7)}cx.fill()}cx.globalAlpha=1}
  cx.restore();drawLabels();drawBrick();drawMini();return miss||busy;
}
let mb=null;
function drawMini(){const far=cam.s<fit()*1.25;if(document.body.classList.contains('far')!==far){document.body.classList.toggle('far',far);point()}if(far)return;if(!mb){mb=document.createElement('canvas');mb.width=292;mb.height=200;const x=mb.getContext('2d'),s=292/W;x.scale(s,200/H);x.fillStyle=SEA;x.fillRect(0,0,W,H);for(const d of DOMAINS){x.fillStyle=d.c;x.fill(d.path);x.lineWidth=14;x.strokeStyle=INK;x.stroke(d.path)}}
  mx.drawImage(mb,0,0);const[a,b]=W2(0,0),[c,d]=W2(vw,vh),k=292/W,l=200/H;mx.lineWidth=4;mx.strokeStyle=INK;mx.strokeRect(a*k,b*l,(c-a)*k,(d-b)*l);mx.lineWidth=2;mx.strokeStyle='#ffd23f';mx.strokeRect(a*k,b*l,(c-a)*k,(d-b)*l)}
let last=0,mouse=null;
// Zooming glides: input moves the goal, and each frame closes part of the gap, keeping the point under the cursor still
let aim=null,prev=0;
const limit=s=>Math.max(fit()*.8,Math.min(4.5,s));
function zoomTo(x,y,f,soft){if(still.matches)return zoomAt(x,y,f);fly=null;aim={x,y,s:limit((aim?aim.s:cam.s)*f),soft};dirty=true}
function ease(dt){const l=Math.log(aim.s/cam.s),{x,y,s,soft}=aim;if(Math.abs(l)<.0008){place(x,y,s);aim=null;return}place(x,y,cam.s*Math.exp(l*(1-Math.exp(-dt/soft))))}
function place(x,y,s){const[a,b]=W2(x,y);cam.s=s;clamp();cam.x=a-(x-vw/2)/cam.s;cam.y=b-(y-vh/2)/cam.s;clamp();dirty=true}
function loop(now){requestAnimationFrame(loop);const dt=Math.min(50,now-prev);prev=now;if(aim&&!fly)ease(dt);if(fly){const k=Math.min(1,(now-fly.t)/(fly.ms||900)),e=k*k*(3-2*k),{a,b}=fly;cam.s=a.s*Math.pow(b.s/a.s,e);const m=Math.abs(b.s/a.s-1)<.05?e:(1/cam.s-1/a.s)/(1/b.s-1/a.s);cam.x=a.x+(b.x-a.x)*m;cam.y=a.y+(b.y-a.y)*m;if(k===1)fly=null;aim=null;clamp();dirty=true}
  if(!dirty&&!aim&&!fly&&!ptr.size)prepare();
  if(!dirty&&(still.matches||now-last<45))return;last=now;dirty=draw(now);
  // In the boxes, zooming changes what is under a mouse that isn't moving
  if(mouse&&BOXES.some(over))hover(pick(...mouse))}

// ---- pointer, wheel, keys
const ptr=new Map();let moved=0,pinch=0;
const touch=matchMedia('(pointer:coarse)');
const pick=(x,y)=>{for(let i=labels.length-1;i>=0;i--){const l=labels[i];if(x>l.r[0]&&x<l.r[2]&&y>l.r[1]&&y<l.r[3])return l}
  // The film's marks are small, so they can be tapped a little outside too, more so with a finger
  const p=touch.matches?22:11,far=l=>Math.hypot(x-(l.r[0]+l.r[2])/2,y-(l.r[1]+l.r[3])/2),near=labels.filter(l=>l.film&&Math.abs(y-(l.r[1]+l.r[3])/2)<p&&Math.abs(x-(l.r[0]+l.r[2])/2)<Math.max(p,(l.r[2]-l.r[0])/2)).sort((a,b)=>far(a)-far(b))[0];if(near)return near;
  const[u,v]=W2(x,y);if(Math.abs(v-wallY(u)+10)<50&&u>WALL[0][0]&&u<WALL.at(-1)[0])return{d:BY.shield};const o=ownerAt(u,v);return o>=0?{d:DOMAINS[o]}:null};
function zoomAt(x,y,f){place(x,y,cam.s*f);fly=aim=null}
cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);ptr.set(e.pointerId,[e.clientX,e.clientY]);if(ptr.size===1)moved=0;pinch=0;fly=aim=null;$('hits').hidden=true};
cv.onpointermove=e=>{const p=ptr.get(e.pointerId);if(!p){const l=pick(e.clientX,e.clientY);cv.classList.toggle('hot',!!l);mouse=e.pointerType==='touch'?null:[e.clientX,e.clientY];hover(mouse&&l);return}const dx=e.clientX-p[0],dy=e.clientY-p[1];p[0]=e.clientX;p[1]=e.clientY;moved+=Math.abs(dx)+Math.abs(dy);
  if(ptr.size===2){const[a,b]=[...ptr.values()],D=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pinch)zoomAt((a[0]+b[0])/2,(a[1]+b[1])/2,D/pinch);pinch=D}else{cam.x-=dx/cam.s;cam.y-=dy/cam.s;clamp();cv.classList.add('drag')}dirty=true};
// A card can open right under the finger. Ignore the click that follows the same tap, so it can't press something on the card
let tapped=-1e9;addEventListener('click',e=>{if(e.target!==cv&&e.timeStamp-tapped<350){e.stopPropagation();e.preventDefault()}tapped=-1e9},true);
cv.onpointerup=cv.onpointercancel=e=>{const n=ptr.size;ptr.delete(e.pointerId);pinch=0;cv.classList.remove('drag');if(n===1&&moved<7&&e.type==='pointerup'){const h=pick(e.clientX,e.clientY);if(h&&e.pointerType==='touch')tapped=e.timeStamp;if(h)h.v?go(h.v):h.film?go('film',h.film):h.who?go('person',h.who):go('domain',h.d.id,h.p)}};
cv.onpointerleave=()=>{mouse=null;hover(null)};
cv.addEventListener('wheel',e=>{e.preventDefault();const d=Math.max(-240,Math.min(240,e.deltaY*[1,33,400][e.deltaMode]));zoomTo(e.clientX,e.clientY,Math.exp(-d*(e.ctrlKey?.01:.0016)),Math.abs(d)<50?60:105)},{passive:false});
cv.onkeydown=e=>{const s=90/cam.s,m={ArrowLeft:[-s,0],ArrowRight:[s,0],ArrowUp:[0,-s],ArrowDown:[0,s]}[e.key];if(m){cam.x+=m[0];cam.y+=m[1];clamp();fly=aim=null;dirty=true;e.preventDefault()}else if(e.key==='+'||e.key==='=')glide(1.3);else if(e.key==='-')glide(1/1.3)};
addEventListener('keydown',e=>{if(e.key==='Escape'){if(!$('tip').hidden){tip(false);HB.focus()}else if(!$('hits').hidden){if($('hits').contains(document.activeElement))$('q').focus();$('hits').hidden=true}else if(asking)unask();else if($('panel').hidden&&!$('hint').hidden)hinted();else shut()}else if(e.key==='/'&&e.target.tagName!=='INPUT'){e.preventDefault();$('q').focus()}});
const glide=f=>zoomTo(vw/2,vh/2,f,120);$('in').onclick=()=>glide(1.5);$('out').onclick=()=>glide(1/1.5);$('home').onclick=()=>{shut();fly={a:{...cam},b:home(),t:performance.now()}};
const jump=e=>{if(e.type==='pointermove'&&!e.buttons)return;const r=mini.getBoundingClientRect();cam.x=(e.clientX-r.left)/r.width*W;cam.y=(e.clientY-r.top)/r.height*H;clamp();fly=aim=null;dirty=true};mini.onpointerdown=mini.onpointermove=jump;

// ---- lenses
const LENS={art:'Map',family:'Whose stories',rule:'Who rules',danger:'Danger'};
const VICON={art:'<path d="M3 6l6-2.500 6 2.500 6-2.500V18l-6 2.500L9 18l-6 2.500z"/><path d="M9 3.500V18M15 6v14.500"/>',family:'<path d="M12 6.500C9.500 4.500 6 4.300 3 5v13.500c3-.7 6.500-.5 9 1.500 2.500-2 6-2.200 9-1.500V5c-3-.7-6.500-.5-9 1.500z"/><path d="M12 6.500V20"/>',rule:'<path d="M3.500 19V7l5 4.500L12 4.500l3.500 7 5-4.500v12z"/>',danger:'<path d="M12 2.800a8.300 8.300 0 0 0-8.300 8.200c0 2.700 1.300 4.600 3.100 5.700V21h10.400v-4.300c1.800-1.100 3.100-3 3.100-5.700A8.300 8.300 0 0 0 12 2.800z"/><path d="M12 18v3"/><g fill="#1b1420"><circle cx="8.900" cy="11.300" r="1.700"/><circle cx="15.100" cy="11.300" r="1.700"/></g>'},vicon=k=>`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${VICON[k]}</svg>`; // a map, a book, a crown and a skull
function openViews(o){$('views').hidden=!o;$('view').setAttribute('aria-expanded',o)}
function setLens(l){lens=l;dirty=true;$('lens').innerHTML=`<button id="view" aria-expanded="false" aria-controls="views" aria-label="Map view: ${LENS[l]}">${vicon(l)}<b>${LENS[l]}</b><svg class="up" viewBox="0 0 11 8" aria-hidden="true"><path d="M1.500 6l4-4 4 4"/></svg></button><div id="views" role="group" aria-label="Map views" hidden>${Object.entries(LENS).map(([k,v])=>`<button data-l="${k}" class="${k===l?'on':''}" aria-pressed="${k===l}">${vicon(k)}${v}</button>`).join('')}</div>`;
  const m={family:FAM,rule:RULE,danger:DANGER}[l];$('key').innerHTML=m?Object.values(m).map(v=>`<span><i style="background:${v[1]}"></i>${v[0]}</span>`).join('')+(l==='danger'?'<small>My own rating</small>':''):'';document.body.style.setProperty('--tools',$('tools').offsetHeight+'px');point()}
$('lens').onclick=e=>{const b=e.target.closest('[data-l]');if(b){setLens(b.dataset.l);$('view').focus({preventScroll:true})}else if(e.target.closest('#view'))openViews($('views').hidden)};
$('lens').onkeydown=e=>{if(e.key==='Escape'&&!$('views').hidden){e.stopPropagation();openViews(false);$('view').focus()}};addEventListener('pointerdown',e=>{if(!$('views').hidden&&!e.target.closest('#lens'))openViews(false)},true);

// ---- panel
const chip=p=>`<button class="chip" data-go="person:${p}">${PP[p].name}</button>`,dchip=d=>`<button class="chip" data-go="domain:${d}">${BY[d].name}</button>`;
const gate=(t='Seen Doomsday? Show the MCU note')=>`<button class="gate" data-film="1">${t}<small>Contains film spoilers</small></button>`;
const tag=f=>`<span class="tag"><i style="background:${STATUS[f.status][1]}"></i>${STATUS[f.status][0]}</span>`;
const scenesOf=id=>REELS.filter(s=>s.who.includes(id));
const reelChips=l=>l.length?`<div class="row">${l.map(s=>`<button class="chip" data-go="reel:${REELS.indexOf(s)}">${s.t}</button>`).join('')}</div>`:'';
// Film characters who belong together, linked both ways
const kin=id=>KIN.filter(p=>p.includes(id)).map(p=>p.find(q=>q!==id)),kinRow=(id,head)=>kin(id).length?head+flags(kin(id),castBtn):'';
// The film note inside a comics card
// A big button to the other version of a place
const placeBtn=(go,art,label,name,kind='')=>`<button class="place ${kind}" data-go="${go}"><i class="pic"><canvas ${art}></canvas></i><span><small>${label}</small><b>${name}</b></span></button>`;
// The film's side of a comics card. A land the film uses also gets a button to each of its film places
const places=id=>filmOn&&BY[id]&&LIT.get(BY[id])||[];
const after=id=>{const a=AFTER[id],f=PP[id]&&face(id),here=places(id);if(!a&&!f&&!here.length)return'';if(!filmOn)return gate();
  return`<div class="film"><h3>In the films</h3>${f?`<p class="by"><b>${f.actor||f.name}</b>${f.actor?' as '+f.name:''} ${tag(f)}</p>`:''}${a?`<p>${a[0]}</p>`:''}${f?`<div class="row">${f.spot?`<button class="chip" data-go="film:${f.spot.id}">Now: ${f.spot.name}</button>`:''}</div>${scenesOf(id).length?'<p class="sm">Scenes in Doomsday</p>'+reelChips(scenesOf(id)):''}${kinRow(id,'<p class="sm">Who they know in the films</p>')}`:''}${a&&a[2]?flags([a[2]],castBtn):''}${here.map(q=>placeBtn(`film:${q.id}`,`data-scene="${q.art}"`,'<i class="star"></i>MCU place',q.name)).join('')}</div>`};
// Only banners that still carry a symbol need explaining. A portrait speaks for itself
const symbolNote=id=>LOOK[id]?'':`<dt>The banner</dt><dd>${BANNER[id][4]}</dd>`;
const more=a=>`<details class="src"><summary>Sources</summary>${a.map(k=>`<a href="${SOURCES[k][1]}">${SOURCES[k][0]}</a>`).join('')}</details>`;
const XSRC={namor:['W','A','U','BL','BN'],starlord:['U','H'],wanda:['Q','W'],shiklah:['J'],nomad:['K'],captain:['P'],redking:['P'],maestro:['X','U'],ross:['X'],magneto:['Q','AR'],galactus:['AQ','U'],clint:['AR','AS','Q','BD'],howlett:['A','F'],khonshu:['A','F'],logan:['O','A']};
// The same for places, and the main story's places list everyone with a short line: first who lives there, then who passes through
const DSRC={doomstadt:['A','E','U','W','BE'],agamotto:['A','E','U','W','BF'],utopolis:['A','E','U','BG','BK'],shield:['A','E','U','W','BH'],doomgard:['A','E','U','BI','BJ','BK'],egyptia:['A','E','F','U','W'],deadlands:['A','E','U','W','BJ'],avalon:['A','E','U','BP'],'bar-sinister':['A','E','U','BJ','BO'],manhattan:['A','E','U','BM'],wastelands:['A','E','O'],greenland:['A','E','P'],'monarchy-of-m':['A','E','Q'],warzone:['A','E','AT']};
const paras=t=>t.split('\n').map(p=>`<p>${p}</p>`).join('');
const tieRow=([q,n])=>`<button data-go="person:${q}"><canvas data-b="${q}"></canvas><span><b>${PP[q].name}</b>${n}</span></button>`;
const meet=id=>[['Who you’ll meet',true],['Who passes through',false]].map(([t,home])=>{const l=Object.entries(MEET[id]).filter(([q])=>(PP[q].at===id)===home);return l.length?`<h3>${t}</h3><div class="list ties">${l.map(tieRow).join('')}</div>`:''}).join('');
const flagBtn=q=>`<button data-go="person:${q.id}"><canvas data-b="${q.id}"></canvas><span>${q.name}</span></button>`;
const castBtn=id=>{const f=face(id);return`<button data-go="person:${id}"><canvas data-b="${id}"></canvas><span>${f.name}<small><i style="background:${STATUS[f.status][1]}"></i>${f.actor||''}</small></span></button>`};
const flags=(l,b)=>`<div class="flags">${l.map(b).join('')}</div>`;
const statusKey=l=>`<p class="keys">${Object.entries(STATUS).filter(([k])=>l.some(id=>face(id).status===k)).map(([,v])=>`<span class="tag"><i style="background:${v[1]}"></i>${v[0]}</span>`).join('')}</p>`;
// Previous, Next and the progress bar. They sit outside the scrolling part, so they're always in view.
// v = which story (chapter or reel), i = where you are in it. Other cards pass neither
function turn(v,i){const p=$('panel').classList,on=!!v,film=v==='reel',n=(film?REELS:STORY).length,last=i===n-1,f=document.activeElement,had=$('turn').contains(f);p.toggle('chapter',on);p.toggle('scene',film);past();
  if(!on){if(had)($('back').hidden?$('close'):$('back')).focus({preventScroll:true});return}
  if(!i&&f===$('prev'))$('next').focus({preventScroll:true});
  $('prev').disabled=!i;$('prev').dataset.go=v+':'+(i-1);$('next').dataset.go=last?film?'who':'story':v+':'+(i+1);
  const kind=film?'scene':'chapter',end=film?'Who’s where now':'All chapters';$('turn').setAttribute('aria-label',film?'Scenes':'Chapters');$('prev').setAttribute('aria-label','Previous '+kind);$('next').setAttribute('aria-label',last?end:'Next '+kind);
  $('next').innerHTML=last?end:'Next<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6 2.5L11.5 8 6 13.5"/></svg>';
  const b=$('prog').firstChild;b.style.width=(i+1)/n*100+'%';b.className=last?'all':''}
// Fade the text behind Back and close, but only once the picture has scrolled away
const past=()=>{const c=$('body').firstElementChild;$('panel').classList.toggle('past',!!c&&$('body').scrollTop>c.offsetHeight-62)};
$('body').addEventListener('scroll',past,{passive:true});
// Our own thin scroll bar, on every card that scrolls. It fades when nothing moves. On phones a story card also grows once, to show there is more to read,
// and its line dips until the reader has scrolled that story once
let scrolled={},telling='',barIdle=0,growT=0;try{scrolled=JSON.parse(localStorage.getItem('atlas-scrolled'))||{}}catch{}
function barLine(){const b=$('body'),r=$('bar'),i=r.firstChild,max=b.scrollHeight-b.clientHeight,h=r.clientHeight,l=Math.max(26,Math.min(h*.4,h*b.clientHeight/b.scrollHeight));r.classList.toggle('none',max<=40);i.style.height=l+'px';i.style.top=(h-l)*Math.max(0,Math.min(1,b.scrollTop/max||0))+'px'}
function barWake(ms){barLine();$('bar').classList.add('on');clearTimeout(barIdle);barIdle=setTimeout(()=>$('bar').classList.remove('on'),ms)}
function cardOpen(v){const p=$('panel').classList;telling=v||'';p.toggle('more',!!v&&!scrolled[v]);clearTimeout(growT);if(!v)p.remove('grown');else if(!p.contains('grown'))still.matches?p.add('grown'):growT=setTimeout(()=>p.add('grown'),700);barWake(2200)}
$('body').addEventListener('scroll',()=>{barWake(900);if(telling&&!scrolled[telling]&&$('body').scrollTop>24){scrolled[telling]=1;$('panel').classList.remove('more');try{localStorage.setItem('atlas-scrolled',JSON.stringify(scrolled))}catch{}}},{passive:true});
$('body').addEventListener('toggle',barLine,true);new ResizeObserver(barLine).observe($('body'));
// With a mouse the line can be dragged, like the one it replaces
$('bar').addEventListener('wheel',e=>{$('body').scrollTop+=e.deltaY*(e.deltaMode?16:1)},{passive:true});
$('bar').onpointerdown=e=>{const b=$('body'),r=$('bar'),i=r.firstChild,box=i.getBoundingClientRect(),grab=e.clientY>=box.top&&e.clientY<=box.bottom?e.clientY-box.top:box.height/2;e.preventDefault();r.setPointerCapture(e.pointerId);
  const to=e=>{b.scrollTop=(e.clientY-grab-r.getBoundingClientRect().top)/(r.clientHeight-box.height)*(b.scrollHeight-b.clientHeight)};to(e);r.onpointermove=to;r.onpointerup=r.onpointercancel=()=>{r.onpointermove=null}};
function show(html,after,...at){$('panel').hidden=false;$('back').hidden=!hist.length;$('body').innerHTML=html;$('body').scrollTop=0;turn(...at);after&&after();cardOpen(at[0])}
function shut(){hist=[];$('panel').hidden=true;sel=null;dirty=true;mark('');setHash('')}
const mark=v=>document.querySelectorAll('nav button').forEach(b=>b.classList.toggle('on',b.dataset.v===v));
const setHash=h=>{try{history.replaceState(null,'',h?'#'+h:location.pathname)}catch{}};
const reel=()=>`<div class="reel" tabindex="0" aria-label="Doomsday timeline">${REELS.map((s,i)=>`<button data-go="reel:${i}"><canvas data-scene="${s.art}"></canvas><b>${i+1}. ${s.t}</b><span>${s.tease}</span></button>`).join('')}</div><div class="step"><button data-reel="-1">Earlier</button><button data-reel="1">Later</button></div>`;
const at0=()=>$('body').querySelector('canvas');
let view=null,hist=[]; // hist = the cards you came through, for the Back button
const REPO='https://github.com/anoopsachdev/Battleworld-Atlas',FORM='https://docs.google.com/forms/d/e/1FAIpQLSfQ4qtz66KqkgWu-XKy_4eUI7MCicjsgSwlkFUktjB4ZrylYA/viewform';
console.log('Know something that should be on this map? Add it here: '+REPO);
const VIEW={
 start(){mark('start');sel=null;setHash('start');show(`<canvas class="tall"></canvas><h2>What is Battleworld?</h2><p class="lead">Every universe died. Doctor Doom saved the scraps, joined them into one planet, and told everyone he had always been their god.</p><p>That is the 2015 comic Secret Wars, and the next Avengers film shares its name. This map shows who lives there, what they do, and how it all falls apart.</p>
  <div class="step"><button data-go="chapter:0">Read the story</button><button data-go="people">Meet everyone</button></div>
  
  <h3>How the planet works</h3><div class="list">${[['doomstadt','One god','Doom rules from Doomstadt. Only a few people know it was ever different.'],['manhattan','Forty-one domains','Each is a piece of a dead universe, so you can meet several Spider-Men and more than one Steve Rogers.'],['doomgard','A police force of Thors','Hundreds of them, from every world, keep people inside their borders.'],['shield','A wall in the south','Behind it are zombies, killer robots and swarming insects.']].map(a=>`<button data-go="domain:${a[0]}"><canvas data-e="${a[0]}"></canvas><span><b>${a[1]}</b>${a[2]}</span></button>`).join('')}</div>
  <h3>Find someone you know</h3><p>Faces from the films, and who to look up here.</p><div class="flags">${KNOWN.map(([n,id,as,say])=>`<button data-go="person:${id}"><canvas data-b="${as||id}"></canvas><span>${n}${say?`<small>${say}</small>`:''}</span></button>`).join('')}</div>
  <h3>Just seen Doomsday?</h3><p>See how the film builds its own Battleworld, where it leaves everyone, and who is coming back.</p><div class="row"><button class="chip" data-go="films">The films</button></div>`,()=>{scene(at0(),'patch');emb()})},
 domain(id,p){const d=BY[id];sel=d;mark('places');setHash(id);const who=PEOPLE.filter(q=>q.at===id),ch=STORY.filter(s=>s.at===id),pl=PLACES.filter(q=>q.d===d);
  show(`<canvas></canvas><h2>${d.name}</h2><p class="lead">${d.text}</p>${places(id).length?after(id):''}${d.sp?`<h3>What happens here</h3>${paras(d.sp)}`:''}${places(id).length?'':after(id)}
  ${MEET[id]?meet(id):who.length?'<h3>Who you’ll meet</h3><div class="flags">'+who.map(flagBtn).join('')+'</div>':''}
  ${pl.length?'<h3>Places to find</h3>'+pl.map(q=>`<p><b>${q.name}.</b> ${q.note}</p>`).join(''):''}
  ${ch.length?'<h3>In the main story</h3><div class="row">'+ch.map(s=>`<button class="chip" data-go="chapter:${STORY.indexOf(s)}">${s.t}</button>`).join('')+'</div>':''}
  ${NERD[id]?`<p class="nerd"><b>Good to know.</b> ${NERD[id]}</p>`:''}
  <dl><dt>Ruler</dt><dd>${d.ruler}</dd><dt>Based on</dt><dd>${d.from}</dd><dt>Read it in</dt><dd>${d.read}</dd></dl>${more(DSRC[id]||['A','E'])}`,()=>{domainScene(at0(),d);emb()});
  if(p)flyTo(p.x,p.y,Math.max(cam.s,1.3));else{const b=d.bb;flyTo((b[0]+b[2])/2,(b[1]+b[3])/2,Math.max(.3,Math.min(1.1,(vw<=640?vw:vw-420)/(b[2]-b[0])*.8,vh*(vw<=640?.35:.7)/(b[3]-b[1]))))}},
 person(id){if(!PP[id])return VIEW.cast(id);const p=PP[id],d=BY[p.at],[now,end,ties,read]=ROLE[id];sel=d;mark('people');setHash('who-'+id);const ch=STORY.filter(s=>s.who.includes(id)),t=Object.entries(ties);
  show(`<canvas class="tall"></canvas><h2>${p.name}</h2><p class="lead">${p.who}</p><div class="row">${dchip(p.at)}</div><h3>On Battleworld</h3><p>${now}</p>${end?`<h3>How it ends</h3><p>${end}</p>`:''}${after(id)}
  ${t.length?`<h3>Who they cross paths with</h3><div class="list ties">${t.map(tieRow).join('')}</div>`:''}
  ${ch.length?'<h3>See them in the story</h3><div class="row">'+ch.map(s=>`<button class="chip" data-go="chapter:${STORY.indexOf(s)}">${s.t}</button>`).join('')+'</div>':''}
  <dl><dt>Read it in</dt><dd>${read}</dd>${symbolNote(id)}</dl>${more(XSRC[id]||['W','A','U'])}${drawn(id)}`,()=>{personScene(at0(),p);emb()});
  flyTo(p.mx,p.my-40,1)},
 chapter(i){i=+i;const s=STORY[i];sel=s.at?BY[s.at]:null;mark('story');setHash('story-'+s.id);
  show(`<canvas class="tall"></canvas><p class="count">Chapter ${i+1} of ${STORY.length}</p><h2>${s.t}</h2><p class="lead">${s.tease}</p>${paras(s.sp)}${filmOn&&REELS.some(f=>f.comic===i)?`<div class="film"><h3>In Doomsday</h3><p>${REELS.filter(f=>f.comic===i).map(f=>f.par).join(' ')}</p>${reelChips(REELS.filter(f=>f.comic===i))}</div>`:''}<h3>Who matters here</h3><div class="flags">${s.who.map(q=>flagBtn(PP[q])).join('')}</div><dl><dt>Read it in</dt><dd>${s.read}</dd>${s.at?`<dt>Where</dt><dd>${dchip(s.at)}</dd>`:''}</dl>${more(s.src||['W','A','U'])}`,()=>{scene(at0(),s.art);emb()},'chapter',i);
  if(sel)flyTo(sel.wall?sel.x:sel.sx,sel.wall?sel.y:sel.sy,sel.wall?.45:.75);else fly={a:{...cam},b:home(),t:performance.now()}},
 story(){mark('story');sel=null;setHash('story');show(`<h2>The story</h2><p>The comics story in ten chapters, from the first collisions to the last duel.</p><div class="reel" tabindex="0" aria-label="Story timeline">${STORY.map((s,i)=>`<button data-go="chapter:${i}"><canvas data-scene="${s.art}"></canvas><b>${i+1}. ${s.t}</b><span>${s.tease}</span></button>`).join('')}</div><div class="step"><button data-reel="-1">Earlier</button><button data-reel="1">Later</button></div>${filmOn?`<h3>How Doomsday gets to Battleworld</h3><p>The film takes its own route. Nine scenes, each matched to a chapter of the comic.</p>${reel()}`:gate('Seen Doomsday? Add the film’s story')}<h3>Before the end: the Last Days</h3><p>While the main story raced ahead, these series showed ordinary heroes facing the final collision.</p>${LASTDAYS.map(l=>`<p><b>${l[0]}.</b> ${l[1]}</p>`).join('')}${more(['W','R'])}`,emb)},
 people(){mark('people');sel=null;setHash('people');const g=new Set(GROUPS.flatMap(x=>x[2]));show(`<h2>Characters</h2><p>${PEOPLE.length} characters and what they do on Battleworld.</p>${filmOn?`<div class="row"><button class="chip" data-go="who">Film cast: who’s where after Doomsday</button></div>`:''}${[...GROUPS,['Rebels, drifters and everyone else','They live in one corner of the planet, and most have a story of their own.',PEOPLE.filter(p=>!g.has(p.id)).map(p=>p.id)]].map(x=>`<h3>${x[0]}</h3><p>${x[1]}</p><div class="flags">${x[2].map(q=>flagBtn(PP[q])).join('')}</div>`).join('')}`,emb)},
 places(){mark('places');sel=null;setHash('places');show(`<h2>Places</h2><p>All 41 domains. Each one is a piece of a dead universe.</p><div class="list">${DOMAINS.map(d=>`<button data-go="domain:${d.id}"><canvas data-e="${d.id}"></canvas><span><b>${d.name}</b>${d.from}</span></button>`).join('')}</div><h3>Not on the map</h3>${OFFMAP.map(o=>`<p><b>${o[0]}.</b> ${o[1]}</p>`).join('')}`,emb)},
 cast(id){const f=CP[id];mark('films');setHash('who-'+id);const sp=f.spot;sel=sp?.at?BY[sp.at]:null;const see=f.see.filter(q=>PP[q]),dm=f.see.filter(q=>BY[q]);
  show(`<canvas class="tall"></canvas><h2>${f.name}</h2>${f.actor?`<p class="lead">Played by ${f.actor}</p>`:''}<p>${tag(f)}</p><h3>${f.status==='gone'?'What happens in Doomsday':'After Doomsday'}</h3><p>${f.now}</p>${sp?`<div class="row"><button class="chip" data-go="film:${sp.id}">${sp.name}</button></div>`:''}${scenesOf(id).length?'<h3>Scenes in Doomsday</h3>'+reelChips(scenesOf(id)):''}${kinRow(id,'<h3>Who they cross paths with</h3>')}
  ${f.comic?`<div class="film comics"><h3>On Battleworld in the comics</h3><p>${f.comic}</p>`:''}${see.length?flags(see.map(q=>PP[q]),flagBtn):''}${dm.length?`<div class="row">${dm.map(dchip).join('')}</div>`:''}${f.comic?'</div>':''}${LOOK[id]?'':`<dl>${symbolNote(id)}</dl>`}${more(f.src)}${drawn(id)}`,()=>{personScene(at0(),{id,at:sp?.at||'doomstadt'});emb()});spot(sp,id)},
 film(id){const f=FP[id];mark('films');setHash(id);sel=f.at?BY[f.at]:null;show(`<canvas class="tall"></canvas><h2>${f.name}</h2><p class="lead">${f.what}</p>${f.who.length?`<h3>${f.who.length>1?'Who is here':'Who to look for'}</h3>${flags(f.who,castBtn)}${statusKey(f.who)}`:''}${f.id!=='f-next'?`<div class="film comics"><h3>In the comics</h3><p>${f.diff}</p>${f.at?placeBtn('domain:'+f.at,`data-land="${f.at}"`,'Comics place',BY[f.at].name,'land'):''}${f.see?`<p class="sm">See also</p><div class="row">${f.see.map(dchip).join('')}</div>`:''}${f.at?'<p class="pin">The film doesn’t show where this is. I pinned it near its closest match in the comics.</p>':''}</div>`:`<h3>What’s next</h3><p>${f.diff}</p>`}${more(f.src)}`,()=>{scene(at0(),f.art);emb()});spot(f)},
 reel(i){i=+i;const s=REELS[i];mark('films');sel=null;setHash('film-'+s.id);const c=STORY[s.comic];show(`<canvas class="tall"></canvas><p class="count">Doomsday, scene ${i+1} of ${REELS.length}</p><h2>${s.t}</h2><p class="lead">${s.tease}</p><p>${s.sp}</p><h3>In the comics</h3><p>${s.par}</p><div class="row"><button class="chip" data-go="chapter:${s.comic}">Chapter ${s.comic+1}: ${c.t}</button></div><h3>Who is involved</h3>${flags(s.who,castBtn)}${more(['D','AC','AA'])}`,()=>{scene(at0(),s.art);emb()},'reel',i);if(vw>640)fly={a:{...cam},b:home(),t:performance.now()};else flyTo(W/2,H/2,fit())},
 who(){mark('films');sel=null;setHash('who');const all=FILM_PLACES.flatMap(f=>f.who);show(`<h2>Who’s where after Doomsday</h2><p>${all.length} film characters. The colored dot shows how sure their return in Avengers: Secret Wars is.</p>${statusKey(all)}${FILM_PLACES.filter(f=>f.who.length).map(f=>`<h3>${f.name}</h3><p>${f.what}</p>${flags(f.who,castBtn)}<div class="row"><button class="chip" data-go="film:${f.id}">Show on the map</button></div>`).join('')}
  <h3>Not placed yet</h3><p>Doomsday doesn’t say what happened to these heroes. Here is what they do on Battleworld in the comics.</p><div class="list">${UNPLACED.map(([n,t,k])=>{const[v,a]=k.split(':');return`<button data-go="${k}"><canvas data-${v==='person'?'b':'e'}="${a}"></canvas><span><b>${n}</b>${t}</span></button>`}).join('')}</div><p>No word on Daredevil, Valkyrie, the Eternals or Blade either.</p>${more(['AA','AB','C','I','AH','AO','AK','J'])}`,emb)},
 films(){mark('films');sel=null;setHash('films');const back=Object.keys({...FACE,...CP}).filter(id=>['official','actor','reported','hint'].includes(face(id).status));
  show(`<h2>The films</h2><p class="lead">Avengers: Doomsday builds a Battleworld of its own. Avengers: Secret Wars opens on December 17, 2027.</p>${filmOn?`<div class="step"><button data-go="reel:0">How Doomsday got here</button><button data-go="who">Who’s where now</button></div>
  <h3>Doomsday in nine scenes</h3>${reel()}<h3>What the comics hint at next</h3><p>Clues from the comics, not leaks.</p><div class="list ties">${NEXT.map(n=>`<button data-go="person:${n[2]}"><canvas data-b="${n[2]}"></canvas><span><b>${n[0]}</b>${n[1]}</span></button>`).join('')}</div>
  <h3>Battleworld places from the film</h3>${FILM_PLACES.filter(f=>f.at).map(f=>`<button class="shot" data-go="film:${f.id}"><canvas data-scene="${f.art}"></canvas><b>${f.name}</b><span>${f.what}</span></button>`).join('')}`:`<p>Turn on MCU notes to see how Doomsday reaches Battleworld, where it leaves more than fifty characters, and what the comics hint at next. The map gains new places too.</p>${gate('I’ve seen Doomsday. Show MCU notes')}`}
  <h3>Who is coming to Secret Wars</h3><p>Marvel’s own page lists only Robert Downey Jr. so far. The rest come from the actors or the press. One reporter also expects Ryan Gosling’s Ghost Rider.</p><div class="roster">${back.map(id=>{const f=face(id);return`<p><i style="background:${STATUS[f.status][1]}"></i><b>${f.actor||f.name}</b>${f.actor?' · '+f.name:''}<span>${STATUS[f.status][0]}</span></p>`}).join('')}</div>
  <h3>What Marvel has said</h3><p>The Russo brothers are directing again, and the main shoot starts on January 6, 2027. They have said both films borrow from the 1984 and the 2015 Secret Wars comics. Kevin Feige points to Jonathan Hickman’s run, and says the film will launch a new era in 2028.</p>
  ${filmOn?`<h3>Marvel’s accounts hail Doom</h3><p>${FILMS[1].tease} ${FILMS[1].sp} Marvel hasn’t commented on it. A line after the credits promises that God Emperor Doom will return.</p><h3>Reported, not confirmed</h3><p>Spanish reports say a few days of filming are planned for Almería in February 2027, at the old Alcazaba fortress and a desert set built for Westerns. One writer thinks the fortress could stand in for Doomstadt.</p>`:''}<p class="src">Correct as of December 24, 2026.</p>${more(['M','C','AN','AG','AD','AC','I','B','AE','Y','Z'])}`,emb)},
 about(){mark('');sel=null;setHash('about');show(`<h2 class="orb">About this atlas</h2><p class="made">Made by <a href="https://anoopsachdev.com" target="_blank" rel="noopener">Anoop Sachdev</a></p><p>This is an unofficial fan project. It isn’t affiliated with or endorsed by Marvel, which owns the characters and stories named here.</p><p>The logo is a fan redraw of Marvel’s Battleworld sphere. Everything else is original and drawn in code. Portraits on the banners follow the comics. A few film characters wear their film costumes, but none copies an actor’s face. The summaries are written for this page.</p><h3>How accurate is it?</h3><p>Domains, rulers and stories were checked against published guides and issue summaries. MCU notes come from reviews and explainers, and guesses are marked as guesses.</p><p>The layout is mine. It keeps a few facts, such as Doomstadt near the middle and the three forbidden lands south of the Shield, and invents the rest.</p><h3>Getting around</h3><p>Drag to move, scroll or pinch to zoom, and click anything, including the banners that appear as you zoom in. MCU notes add red pins and framed groups in the sea, with every film character in place. Press / to search, and Escape to close a card.</p>${more(Object.keys(SOURCES))}`)}
};
// Small round badge with a domain's landmark
function emblem(c,d){const p=d.pal;c.width=c.height=132;g=c.getContext('2d');g.lineJoin='round';g.beginPath();g.arc(66,66,62,0,7);g.fillStyle=p.c;g.fill();g.save();g.clip();if(d.wall){for(let j=0;j<4;j++)for(let i=-1;i<5;i++){g.strokeStyle=INK;g.lineWidth=4;R(p.l,i*36+(j%2)*18,50+j*22,36,22)}}else at(66,102,24,()=>LM[d.lm](p));g.restore();g.lineWidth=7;g.strokeStyle=INK;g.beginPath();g.arc(66,66,62,0,7);g.stroke()}
const emb=()=>{$('body').querySelectorAll('[data-e]').forEach(c=>emblem(c,BY[c.dataset.e]));$('body').querySelectorAll('[data-b]').forEach(c=>{c.width=120;c.height=160;c.getContext('2d').drawImage(thumb(c.dataset.b),0,0)});$('body').querySelectorAll('[data-scene]').forEach(c=>c.offsetParent&&scene(c,c.dataset.scene));$('body').querySelectorAll('[data-land]').forEach(c=>domainScene(c,BY[c.dataset.land]))};
// Fly to a film pin, an inset, or one banner inside an inset
function spot(f,id){if(!f)return;if(f.at)return flyTo(BY[f.at].sx,BY[f.at].sy-(vw>640?60:10),.75);const[x,y,w,h]=f.box,q=id&&f.cells.find(c=>c.id===id);if(q)return flyTo(q.x,q.y+q.h/2,1.3);const big=vw>640,z=Math.min(1.1,(big?vw-460:vw)/w*.92,(big?vh-370:vh*.4)/h);flyTo(x+w/2,y+h/2+(big?105/z:0),z)}
// saidYes = the spoiler question was answered yes in this tab, so switching off and on doesn't ask again. A new tab asks once more
let saidYes=filmOn;try{saidYes=saidYes||sessionStorage.getItem('atlas-yes')==='1'}catch{}
function setFilm(on){filmOn=on;if(on){saidYes=true;try{sessionStorage.setItem('atlas-yes','1')}catch{}}try{localStorage.setItem('atlas-film',on?'1':'0')}catch{}$('film').innerHTML=`<i class="star"></i>MCU notes <span>${on?'on':'off'}</span>`;$('film').classList.toggle('on',on);$('film').setAttribute('aria-pressed',on);if(on)hinted();clamp();dirty=true}
// Cards that only exist with MCU notes on
const filmOnly=(v,a)=>['film','reel','who'].includes(v)||v==='person'&&!PP[a];
// step = where the guide is (-1 when it isn't running), asking = the spoiler question is up, pending = the film card a link asked for
let step=-1,asking=false,asked=false,pending=null;
$('film').onclick=()=>{if(!filmOn&&saidYes&&!asking)return setFilm(true);if(!filmOn)return asking&&!pending?unask():ask(pending,true);
  setFilm(false);if(view&&!$('panel').hidden)filmOnly(view[0],view[1])?go('films'):go(...view);
  hist=hist.filter(h=>!filmOnly(h.v[0],h.v[1])&&h.v+''!==view+'');$('back').hidden=!hist.length}; // Back never leads to a card that's now hidden
// The Thor on guard above the zoom buttons: a tour, who made this, and feedback
const HB=document.querySelector('.help'),tip=on=>{$('tip').hidden=!on;HB.setAttribute('aria-expanded',on)};
HB.onclick=()=>tip($('tip').hidden);$('tip').onclick=e=>{const b=e.target.closest('button,a');if(!b)return;tip(false);if(b.dataset.ask)go(b.dataset.ask)};$('tip').querySelector('[data-form]').href=FORM;
addEventListener('pointerdown',e=>{if(!e.target.closest('#tip,.help'))tip(false)},true);
function go(v,a,b,back){if(v==='contribute')return tip(true);if(v==='guide'){shut();asking=asked=false;return guide(0)}
  if(!filmOn&&filmOnly(v,a))return ask([v,a]);if(asking)unask();
  // Remember the card we came from, but not every step through the chapters or film scenes
  if(!back&&view&&!$('panel').hidden&&!(v===view[0]&&(a===view[1]||v==='chapter'||v==='reel')))hist=[...hist.slice(-29),{v:view,y:$('body').scrollTop}];
  view=[v,a,b];VIEW[v](a,b);dirty=true}
// Show the open card again, in the same place, after MCU notes come on
const refresh=()=>{const y=$('body').scrollTop;go(...view);$('body').scrollTop=y};
$('back').onclick=()=>{const h=hist.pop();if(h){go(h.v[0],h.v[1],h.v[2],true);$('body').scrollTop=h.y;($('back').hidden?$('close'):$('back')).focus({preventScroll:true})}};
$('body').onclick=e=>{const b=e.target.closest('[data-go]');if(b){const[v,a]=b.dataset.go.split(':');go(v,a);return}if(e.target.closest('[data-film]')){setFilm(true);refresh();return}const r=e.target.closest('[data-reel]');if(r)r.closest('.step').previousElementSibling.scrollBy({left:r.dataset.reel*290,behavior:still.matches?'auto':'smooth'})};
$('turn').onclick=e=>{const b=e.target.closest('[data-go]');if(b)go(...b.dataset.go.split(':'))};
$('close').onclick=shut;document.querySelector('nav').onclick=e=>{const v=e.target.dataset.v;if(v)go(v)};
// ---- search
const fold=s=>s.toLowerCase().replace(/[^a-z0-9 ]/g,'');
const IDX=[...KNOWN.map(([n,id,as,say,film])=>[n,(say||'Character')+' in '+BY[PP[id].at].name,'person:'+id,as,film]),...DOMAINS.map(d=>[d.name,d.from,'domain:'+d.id]),...PLACES.map(p=>[p.name,'In '+p.d.name,'place:'+p.id]),...PEOPLE.filter(p=>!KNOWN.some(k=>k[0]===p.name)).map(p=>[p.name,'Character in '+BY[p.at].name,'person:'+p.id])];
const FIDX=[...FILM_PLACES.map(f=>[f.name,'Film place','film:'+f.id]),...REELS.map((f,i)=>[f.t,'Scene in Doomsday','reel:'+i]),...CAST.map(f=>[f.name,f.actor||'In the films','person:'+f.id]),...Object.keys(FACE).filter(k=>FACE[k][1]).map(k=>[FACE[k][1],'Plays '+FACE[k][0],'person:'+k]),...UNPLACED.filter(u=>!IDX.some(i=>i[0].startsWith(u[0]))).map(u=>[u[0],'Not placed yet. See the comics',u[2]])];
// Popular: from Umami, the character cards opened by the most different visitors, with card opens as the tie-breaker. Refresh it from the dashboard now and then.
const POPULAR=[['Sue Storm','sue'],['Spider-Man','peter'],['Steve Rogers','captain'],['Franklin Richards','franklin']];
// Recent: the last 5 things opened from search. Kept only in this browser (localStorage), never sent anywhere.
let recent=[];try{recent=JSON.parse(localStorage.getItem('atlas-recent'))||[]}catch{}
const keep=()=>{try{localStorage.setItem('atlas-recent',JSON.stringify(recent))}catch{}};
// Every row: a picture, the name, one grey line. Banners for people, the land's emblem for places, a red star for other film-only results
const pic=i=>{const[v,a]=i[2].split(':');return v==='contribute'?'<svg class="ic" viewBox="0 0 28 36" aria-hidden="true"><path d="M5 9h18a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H13l-5 5v-5H5a2 2 0 0 1-2-2V11a2 2 0 0 1 2-2z" fill="#fff" stroke="#1b1420" stroke-width="2.5" stroke-linejoin="round"/></svg>':v==='person'?`<canvas data-pb="${i[3]||a}" width="120" height="160"></canvas>`:FIDX.includes(i)?'<i class="ic st"><i class="star"></i></i>':`<canvas data-pe="${v==='place'?PLACES.find(p=>p.id===a).d.id:a}"></canvas>`};
const row=(i,x)=>`<li${x?' class="rec"':''}><button class="pop" data-h="${i[2]}">${pic(i)}<span class="nm"><b>${i[0]}</b><span>${i[1]}</span></span></button>${x?`<button class="x" data-x="${x-1}" aria-label="Remove ${i[0]} from recent">×</button>`:''}</li>`;
const fill=html=>{const h=$('hits');h.innerHTML=html;h.querySelectorAll('[data-pb]').forEach(c=>c.getContext('2d').drawImage(thumb(c.dataset.pb),0,0));h.querySelectorAll('[data-pe]').forEach(c=>emblem(c,BY[c.dataset.pe]));h.hidden=false;h.scrollTop=0;const r=h.querySelectorAll('li:has([data-h])')[5];h.style.maxHeight=r?r.offsetTop+6+'px':''}; // five rows show, the rest scroll
function popular(){const r=recent.map((s,k)=>[[...IDX,...(filmOn?FIDX:[])].find(i=>i[2]===s[1]&&i[0]===s[0]),k]).filter(e=>e[0]); // film-only ones stay hidden while MCU notes are off
  fill((r.length?'<li class="hd">Recent</li>'+r.map(([i,k])=>row(i,k+1)).join(''):'')+'<li class="hd">Popular</li>'+POPULAR.map(([n,id])=>row(IDX.find(i=>i[0]===n&&i[2]==='person:'+id))).join(''))}
// A whole word in a person's name comes first, so "doom" finds Doctor Doom before Doomgard. Then any match in the name, then in another name (ALIAS), then in the grey line. Spaces don't matter in names, so "ironman" works too.
// Each card shows once, under its fullest matching name: "Thor (Jane Foster)" rather than "Thor"
function find(q){const t=q.replace(/ /g,''),has=s=>fold(s).includes(q)||t.length>3&&fold(s).replace(/ /g,'').includes(t),one=i=>i[2].startsWith('person:'),rate=i=>one(i)&&(' '+fold(i[0])+' ').includes(' '+q+' ')?4:has(i[0])?3:one(i)&&has(ALIAS[i[2].slice(7)]||'')?2:fold(i[0]+' '+i[1]).includes(q)?1:0;
  const all=[...IDX.filter(i=>!filmOn||!i[4]),...(filmOn?FIDX:[])].map(i=>[i,rate(i)]).filter(e=>e[1]).sort((a,b)=>b[1]-a[1]||fold(a[0][0]).indexOf(q)-fold(b[0][0]).indexOf(q)).map(e=>e[0]),same=i=>all.filter(o=>o[2]===i[2]);
  return all.filter(i=>same(i)[0]===i).map(i=>same(i).find(o=>o!==i&&!o[3]&&!i[3]&&o[0].includes(i[0]))||i).slice(0,9)}
$('q').onfocus=$('q').onclick=()=>{if(!$('q').value.trim())popular()};
$('q').oninput=()=>{const q=fold($('q').value.trim());if(!q)return popular();const r=find(q);if(['dev','github','code'].includes(q)||q.length>2&&('contribute'.startsWith(q)||'feedback'.startsWith(q)))r.unshift(['Feedback','Say what’s wrong or missing','contribute']);fill(r.map(i=>row(i)).join('')||'<li><button disabled>No matches</button></li>')};
$('q').onkeydown=e=>{if(e.key==='Escape'&&!$('hits').hidden)e.preventDefault();if(e.key==='Enter'&&$('q').value.trim())$('hits').querySelector('[data-h]')?.click();if(e.key==='ArrowDown'){e.preventDefault();if($('hits').hidden)$('q').oninput();$('hits').querySelector('[data-h]')?.focus()}};
// Up and down move between rows (the × is next with Tab). Up from the first row goes back to the box
$('hits').onkeydown=e=>{if(e.key!=='ArrowDown'&&e.key!=='ArrowUp')return;e.preventDefault();const b=[...$('hits').querySelectorAll('[data-h]')],n=b.indexOf(e.target.closest('li')?.querySelector('[data-h]'))+(e.key==='ArrowDown'?1:-1);(n<0?$('q'):b[Math.min(n,b.length-1)]).focus()};
$('hits').onclick=e=>{const x=e.target.closest('[data-x]');if(x){const at=[...$('hits').querySelectorAll('[data-x]')].indexOf(x);recent.splice(+x.dataset.x,1);keep();popular();if(!e.detail){const xs=$('hits').querySelectorAll('[data-x]');(xs[at]||xs[at-1]||$('q')).focus()}return}
  const b=e.target.closest('[data-h]');if(!b)return;const[v,a]=b.dataset.h.split(':');if(v!=='contribute'){recent=[[b.querySelector('b').textContent,b.dataset.h],...recent.filter(s=>s[1]!==b.dataset.h)].slice(0,5);keep()}
  $('hits').hidden=true;$('q').value='';if(v==='place'){const p=PLACES.find(p=>p.id===a);go('domain',p.d.id,p)}else go(v,a)};
addEventListener('pointerdown',e=>{if(!e.target.closest('#find'))$('hits').hidden=true},true);
$('find').addEventListener('focusout',e=>{if(e.relatedTarget&&!$('find').contains(e.relatedTarget))$('hits').hidden=true});
function route(){const h=location.hash.slice(1);if(!h)return;if(BY[h])go('domain',h);else if(FP[h])go('film',h);else if(h.startsWith('film-')){const i=REELS.findIndex(s=>s.id===h.slice(5));if(i>=0)go('reel',i)}else if(h.startsWith('who-')&&(PP[h.slice(4)]||CP[h.slice(4)]))go('person',h.slice(4));else if(h.startsWith('story-')){const i=STORY.findIndex(s=>s.id===h.slice(6));if(i>=0)go('chapter',i)}else if(['start','story','people','places','films','who','about','contribute'].includes(h))go(h);else if(h==='dev')go('contribute')}
settle();clearing();size();setLens('art');for(let j=0;j<Math.ceil(H*.25/TS);j++)for(let i=0;i<Math.ceil(W*.25/TS);i++)tiles.set('0/'+i+'/'+j,makeTile(0,i,j));
const LG=document.querySelector('.logo'),glow=()=>LG.classList.add('glow');LG.onanimationend=()=>LG.classList.remove('glow');$('home').addEventListener('click',glow);{const i=new Image();i.onload=()=>setTimeout(glow,500);i.src='img/logo.png?v=1'} // glow once on every visit, when the picture is ready
addEventListener('resize',size);addEventListener('hashchange',route);{const redo=()=>{names.clear();widths.clear();settle();dirty=true};document.fonts?.ready.then(redo);document.fonts?.addEventListener?.('loadingdone',redo)}setFilm(filmOn);
// The guide: one small bubble that moves from button to button and ends on MCU notes. It shows until someone finishes it, then never again in this browser
const GUIDE=[['#zoom','Zoom in slowly','Characters, hidden towns and tiny details turn up as you get closer. Tap anything to open it.'],
 ['nav','New to all this?','Start here explains Battleworld. Story tells the comic in ten chapters. The rest list every character, place and film.'],
 ['#q','Looking for someone?','Type a character or a place, and the map takes you there.'],
 ['#lens','Four ways to see the map','Colour the lands by whose stories they tell, who rules them, or how dangerous they are.'],
 ['#film','Seen Doomsday?','MCU notes add its characters, places and scenes to the map.<br>Full spoilers.']],stops=()=>filmOn||asked?GUIDE.slice(0,-1):GUIDE;
const YESNO='<button data-film="1">Turn on</button><button data-film="0">Not yet</button>';
function guide(i){const g=stops(),end=i===g.length-1,h=$('hint'),had=h.contains(document.activeElement),[q,t,p]=g[i];step=i;try{localStorage.setItem('atlas-step',i)}catch{}
  bubble(q,t,p,`${q==='#film'?YESNO:end?'<button data-film="0">Done</button>':`<button data-to="${i+1}">Next</button><button data-to="skip">Skip</button>`}<small>${i+1} of ${g.length}</small>`);if(had)h.querySelector('button').focus({preventScroll:true})}
function bubble(q,t,p,b){const h=$('hint');unmark();document.querySelector(q).classList.add('here');h.classList.toggle('ask',asking);h.innerHTML=`<b id="hint-t">${t}</b><p>${p}</p><div>${b}</div>`;h.hidden=false;point()}
// The spoiler question, in the same bubble. An open card stays, unless it covers the button (phones) or a link asked for another one
function ask(card,focus){$('hits').hidden=true;tip(false);if(card||vw<=640){const l=location.hash.slice(1);shut();if(card)setHash(l)}
  asking=true;pending=card;const[q,t,p]=GUIDE.at(-1);bubble(q,t,card?'This link opens an MCU note.<br>Full spoilers.':p,YESNO);if(focus)$('hint').focus({preventScroll:true})}
// Close it without turning notes on. If the guide was running, carry on from the same step, without asking twice
function unask(){if(pending)setHash('');asking=false;asked=true;pending=null;step>=0&&step<stops().length?guide(step):hinted()}
function unmark(){document.querySelector('.here')?.classList.remove('here')}
function hinted(){const h=$('hint'),had=h.contains(document.activeElement);h.hidden=true;unmark();step=-1;asking=false;pending=null;if(had)$('film').focus({focusVisible:false});try{localStorage.setItem('atlas-hint','1')}catch{}}
// Sit above or below the button, inside the screen, with the arrow on the button
function point(){const h=$('hint'),w=h.offsetWidth,t=document.querySelector('.here')?.getBoundingClientRect();if(!w||!t)return;const m=vw>640?16:10,c=t.left+t.width/2,x=Math.max(m,Math.min(vw-w-m,c-w/2)),up=t.top<vh/2;h.classList.toggle('up',up);h.style.left=x+'px';h.style.top=(up?t.bottom+13:t.top-13-h.offsetHeight)+'px';h.style.setProperty('--a',Math.max(12,Math.min(w-30,c-x-9))+'px')}
$('hint').onanimationstart=point;addEventListener('resize',point);
$('hint').onclick=e=>{const n=e.target.closest('[data-to]'),f=e.target.closest('[data-film]');
  if(n){const to=n.dataset.to;return to!=='skip'?guide(+to):filmOn||asked?hinted():guide(GUIDE.length-1)} // skipping still ends on MCU notes, the one people miss
  if(!f)return;if(f.dataset.film==='0')return asking?unask():hinted();
  const card=pending;setFilm(true);if(card)return go(...card);
  if(!$('panel').hidden)refresh();if(!sel)fly={a:{...cam},b:home(),t:performance.now()}}; // show the whole planet, so everything new is in view, unless the open card is about one place
try{if(!filmOn&&localStorage.getItem('atlas-hint')!=='1')guide(Math.min(GUIDE.length-1,+localStorage.getItem('atlas-step')||0))}catch{}
route();
let seen;try{seen=localStorage.getItem('atlas-seen');localStorage.setItem('atlas-seen','1')}catch{}if(!seen&&!location.hash.slice(1))go('start');requestAnimationFrame(loop);window.ATLAS_READY=true;
}
