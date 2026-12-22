{
const $=i=>document.getElementById(i),cv=$('map'),cx=cv.getContext('2d'),mini=$('mini'),mx=mini.getContext('2d'),still=matchMedia('(prefers-reduced-motion:reduce)');
const PP={};PEOPLE.forEach(p=>PP[p.id]=p);
// Stand each banner on open ground, clear of the landmark, place names and other banners
const taken=[...PLACES.map(p=>[p.x-85,p.y-22,p.x+85,p.y+42]),...DOMAINS.map(d=>[d.sx-125,d.sy-105,d.sx+125,d.sy+130]),...FILM_PLACES.map(f=>[BY[f.at].sx-135,BY[f.at].sy-200,BY[f.at].sx+135,BY[f.at].sy-100])];
function openGround(d,i){for(const need of[4,2,0])for(let R=120;R<620;R+=30)for(let k=0;k<20;k++){const a=(k*7%20)*Math.PI/10+i,x=d.sx+Math.cos(a)*R,y=d.sy+Math.sin(a)*R,b=[x-34,y-80,x+34,y+18];
  if([[0,0],[-30,0],[30,0],[-28,-74],[28,-74]].filter(t=>ownerAt(x+t[0],y+t[1])===d.i).length<=need||ownerAt(x,y)!==d.i)continue;if(taken.some(t=>b[0]<t[2]&&b[2]>t[0]&&b[1]<t[3]&&b[3]>t[1]))continue;taken.push(b);return[x,y]}return snap(d,d.sx+100,d.sy+100,12)}
for(const d of DOMAINS){const q=PEOPLE.filter(p=>p.at===d.id);q.forEach((p,i)=>{if(d.wall){p.mx=d.x+(i-(q.length-1)/2)*330+140;p.my=wallY(p.mx)-70;return}[p.mx,p.my]=openGround(d,i)})}
let vw=1,vh=1,dpr=1,cam={x:2430,y:1650,s:.25},fly=null,lens='art',sel=null,filmOn=false,dirty=true,labels=[],chapter=0;
const fit=()=>Math.min(vw/(W-250),(vh-top())/(H-150)),top=()=>document.querySelector('header').offsetHeight,home=()=>({x:W/2-20,y:H/2-top()/2/fit(),s:fit()});
function clamp(){cam.s=Math.max(fit()*.8,Math.min(4.5,cam.s));cam.x=Math.max(0,Math.min(W,cam.x));cam.y=Math.max(0,Math.min(H,cam.y))}
function size(){const first=vw===1;vw=innerWidth;vh=innerHeight;dpr=Math.min(2,devicePixelRatio||1);cv.width=vw*dpr;cv.height=vh*dpr;if(first)Object.assign(cam,home());clamp();dirty=true}
// Panel covers part of the map, so aim for the middle of what is still visible.
function flyTo(x,y,s){const open=!$('panel').hidden,small=vw<=640;const t={x:x+(open&&!small?$('panel').offsetWidth/2/s:0),y:y+(open&&small?vh*.24/s:-20/s),s};
  if(still.matches){cam=t;clamp();dirty=true;return}fly={a:{...cam},b:t,t:performance.now()}}
const S2=(x,y)=>[(x-cam.x)*cam.s+vw/2,(y-cam.y)*cam.s+vh/2],W2=(x,y)=>[(x-vw/2)/cam.s+cam.x,(y-vh/2)/cam.s+cam.y];

// ---- drawing
const CLOUDS=Array.from({length:11},(_,i)=>({x:hash(i,1)*W*1.3,y:hash(i,2)*H,s:90+hash(i,3)*110,v:9+hash(i,4)*10}));
const SHIPS=[[350,1500,150,420,0],[4600,1500,110,520,2],[2400,95,1500,45,1],[560,2760,170,150,4],[4420,2700,170,190,3]];
function drawTiles(){
  let z=LV.findIndex(s=>s>=cam.s*dpr*.8);if(z<0)z=LV.length-1;const w=TS/LV[z],[x0,y0]=W2(0,0),[x1,y1]=W2(vw,vh);let made=0,miss=false;const t0=performance.now();
  for(let j=Math.max(0,Math.floor(y0/w));j<=Math.min(Math.ceil(H/w)-1,Math.floor(y1/w));j++)for(let i=Math.max(0,Math.floor(x0/w));i<=Math.min(Math.ceil(W/w)-1,Math.floor(x1/w));i++){
    const key=z+'/'+i+'/'+j;let t=tile(z,i,j);if(!t&&(!made||performance.now()-t0<14)){t=makeTile(z,i,j);made++}
    const[a,b]=S2(i*w,j*w),q=w*cam.s;
    if(t){tiles.delete(key);tiles.set(key,t);cx.drawImage(t,a,b,q+.6,q+.6)}
    else{miss=true;for(let k=z-1;k>=0;k--){const f=2**(z-k),u=tile(k,Math.floor(i/f),Math.floor(j/f));if(u){const n=TS/f;cx.drawImage(u,(i%f)*n,(j%f)*n,n,n,a,b,q+.6,q+.6);break}}}
  }
  if(tiles.size>130)for(const k of tiles.keys()){if(tiles.size<=110)break;if(!k.startsWith('0/'))tiles.delete(k)}
  return miss;
}
const lensOf=d=>lens==='family'?FAM[d.fam]:lens==='rule'?RULE[d.rule]:DANGER[d.danger];
function text(s,x,y,px,fill='#fff',w=900){cx.font=`${w} ${px}px "Londrina Solid",Impact,sans-serif`;cx.lineJoin='round';cx.lineWidth=Math.max(3.5,px*.24);cx.strokeStyle=INK;cx.strokeText(s,x,y);cx.fillStyle=fill;cx.fillText(s,x,y)}
function drawLabels(){
  labels=[];const used=[];drawFilm(used);const s=cam.s,hit=r=>used.some(u=>r[0]<u[2]&&r[2]>u[0]&&r[1]<u[3]&&r[3]>u[1]);cx.textAlign='center';cx.textBaseline='middle';
  const ds=[...DOMAINS].sort((a,b)=>(b===sel)-(a===sel)||(b.id==='doomstadt')-(a.id==='doomstadt')||(b.wall||0)-(a.wall||0)||b.bb[2]-b.bb[0]-(a.bb[2]-a.bb[0]));
  for(const d of ds){const px=Math.max(13,Math.min(38,54*s+(d.id==='doomstadt'?4:0)));const[x,y]=S2(d.wall?2420:d.sx,d.wall?2508:d.sy+86);if(x<-200||x>vw+200||y<-40||y>vh+40)continue;
    cx.font=`900 ${px}px "Londrina Solid",Impact,sans-serif`;let ls=[d.name],m=cx.measureText(d.name).width;
    if(m>px*5.6&&d.name.includes(' ')&&!d.wall){const q=d.name.split(' ');let b=1,best=1e9;for(let i=1;i<q.length;i++){const v=Math.max(cx.measureText(q.slice(0,i).join(' ')).width,cx.measureText(q.slice(i).join(' ')).width);if(v<best){best=v;b=i}}ls=[q.slice(0,b).join(' '),q.slice(b).join(' ')];m=best}
    let r=null;for(const o of[0,-px*1.3,px*1.2,-px*2.6]){const t=[x-m/2-4,y+o-px*.5*ls.length,x+m/2+4,y+o+px*.5*ls.length];if(!hit(t)){r=t;r.o=o;break}}if(!r)continue;
    used.push(r);ls.forEach((l,i)=>text(l,x,y+r.o+(i-(ls.length-1)/2)*px*.95,px,d===sel?'#ffd23f':'#fff'));labels.push({r,d})}
  if(s>.42)for(const p of PLACES){const[x,y]=S2(p.x,p.y);if(x<-100||x>vw+100||y<-40||y>vh+40)continue;const R=Math.min(11,5+s*4);
    cx.beginPath();cx.arc(x,y,R,0,7);cx.fillStyle='#fff';cx.fill();cx.lineWidth=3;cx.strokeStyle=INK;cx.stroke();
    const px=Math.min(21,12+s*6),nm=p.name;cx.font=`400 ${px}px "Londrina Solid",sans-serif`;const m=cx.measureText(nm).width,r=[x-m/2-3,y+R+2,x+m/2+3,y+R+px+4];labels.push({r:[x-15,y-15,x+15,y+15],d:p.d,p});
    if(!hit(r)){used.push(r);text(nm,x,y+R+px*.6+2,px,'#fff',400);labels.push({r,d:p.d,p})}}
  if(s>.62)for(const q of PEOPLE){const[x,y]=S2(q.mx,q.my),h=Math.min(150,76*s),w=h*.75;if(x<-w||x>vw+w||y<-h||y>vh+h)continue;const b=[x-w/2,y-h,x+w/2,y];cx.fillStyle='rgba(27,20,32,.3)';cx.beginPath();cx.ellipse(x+w*.12,y+3,w*.4,h*.06,0,0,7);cx.fill();cx.fillStyle='#6b4630';cx.fillRect(x-2,y-h*.9,4,h*.92);cx.drawImage(thumb(q.id),b[0],b[1],w,h);labels.push({r:b,who:q.id});
    if(s>1.25){const px=Math.min(18,11*s*.8);cx.font=`400 ${px}px "Londrina Solid",sans-serif`;const nm=q.name.replace(/ \(.*/,''),m=cx.measureText(nm).width,t=[x-m/2,y+3,x+m/2,y+px+6];if(!hit(t)){used.push(t);text(nm,x,y+px*.6+4,px,'#fff',400)}}}
}
// Film pins: only drawn once the reader has accepted the spoiler warning
function drawFilm(used){if(!filmOn)return;cx.textAlign='center';cx.textBaseline='middle';for(const f of FILM_PLACES){const d=BY[f.at],[x,y]=S2(d.sx,d.sy-150),px=Math.max(15,Math.min(26,40*cam.s));cx.font=`900 ${px}px "Londrina Solid",Impact,sans-serif`;const m=cx.measureText(f.name).width+px*1.3,b=[x-m/2,y-px*.9,x+m/2,y+px*.9];
  cx.lineJoin='round';cx.lineWidth=3.5;cx.strokeStyle=INK;cx.fillStyle='#d92f2a';cx.beginPath();cx.moveTo(b[0],b[1]);cx.lineTo(b[2],b[1]);cx.lineTo(b[2],b[3]);cx.lineTo(x+9,b[3]);cx.lineTo(x,b[3]+15);cx.lineTo(x-9,b[3]);cx.lineTo(b[0],b[3]);cx.closePath();cx.stroke();cx.fill();cx.fillStyle='#fff';cx.fillText(f.name,x,y+1);used.push([b[0],b[1],b[2],b[3]+12]);labels.push({r:b,film:f.id})}}
function draw(now){
  cx.setTransform(dpr,0,0,dpr,0,0);cx.fillStyle=SEA;cx.fillRect(0,0,vw,vh);
  const miss=drawTiles(),t=still.matches?0:now/1000;
  cx.save();cx.translate(vw/2,vh/2);cx.scale(cam.s,cam.s);cx.translate(-cam.x,-cam.y);
  if(lens!=='art')for(const d of DOMAINS){cx.globalAlpha=.72;cx.fillStyle=lensOf(d)[1];cx.fill(d.path);cx.globalAlpha=1;cx.lineWidth=7;cx.strokeStyle=INK;cx.stroke(d.path)}
  // moving water
  cx.strokeStyle='rgba(255,255,255,.55)';cx.lineCap='round';cx.lineWidth=4;const[a0,b0]=W2(0,0),[a1,b1]=W2(vw,vh);
  for(let j=Math.max(0,Math.floor(b0/130));j<=Math.min(25,b1/130);j++)for(let i=Math.max(0,Math.floor(a0/170));i<=Math.min(28,a1/170);i++){const x=(i+hash(i,j,61))*170,y=(j+hash(i,j,62))*130;if([0,60,-60].some(q=>ownerAt(x+q,y)>=0||ownerAt(x,y+q)>=0))continue;const o=Math.sin(t*.9+i*2+j)*12;cx.beginPath();cx.moveTo(x-24+o,y);cx.quadraticCurveTo(x-12+o,y-12,x+o,y);cx.quadraticCurveTo(x+12+o,y-12,x+24+o,y);cx.stroke()}
  for(const[x,y,rx,ry,p]of SHIPS){const a=t*.035+p,u=x+Math.cos(a)*rx,v=y+Math.sin(a)*ry;if(ownerAt(u,v)>=0)continue;cx.save();cx.translate(u,v);cx.scale(Math.sin(a)>0?-30:30,30);cx.lineWidth=.09;cx.strokeStyle=INK;cx.lineJoin='round';g=cx;F('#8a4a2f',[[-1,-.25],[1,-.25],[.65,.2],[-.7,.2]]);L([0,-.25],[0,-1.5]);F('#fff7e8',[[.06,-1.45],[.85,-.45],[.06,-.42]]);F('#d92f2a',[[-.06,-1.3],[-.65,-.45],[-.06,-.42]]);cx.restore()}
  cx.lineWidth=10;cx.strokeStyle=INK;cx.strokeRect(-60,-60,W+120,H+120);cx.lineWidth=26;cx.strokeStyle='#ffd23f';cx.strokeRect(-82,-82,W+164,H+164);cx.lineWidth=10;cx.strokeStyle=INK;cx.strokeRect(-104,-104,W+208,H+208);
  cx.save();cx.translate(4560,3010);cx.scale(150,150);g=cx;cx.lineWidth=.035;cx.strokeStyle=INK;O('#fff8e8',0,0,.86);O('#ffd23f',0,0,.7);star(0,0,.68,'#fff',4,.25);cx.save();cx.rotate(Math.PI/4);star(0,0,.45,'#168a96',4,.3);cx.restore();F('#d92f2a',[[-.13,0],[0,-.8],[.13,0]]);O(INK,0,0,.07);cx.restore();text('N',4560,2862,46);
  if(sel){cx.lineWidth=10/Math.max(cam.s,.3)*.55;cx.strokeStyle='#fff';cx.stroke(sel.path);cx.lineWidth*=.55;cx.strokeStyle='#d92f2a';cx.setLineDash([26,16]);cx.lineDashOffset=-t*26;cx.stroke(sel.path);cx.setLineDash([])}
  if(lens==='art'&&cam.s<1.1){cx.globalAlpha=Math.min(.8,(1.1-cam.s)*1.4);for(const c of CLOUDS){const x=((c.x+t*c.v)%(W*1.3))-W*.15,s=c.s;if(ownerAt(x,c.y)>=0&&ownerAt(x+s,c.y)>=0)cx.globalAlpha=Math.min(.42,(1.1-cam.s));else cx.globalAlpha=Math.min(.85,(1.1-cam.s)*1.5);cx.fillStyle='#fff';cx.beginPath();for(const[a,b,r]of[[0,0,.5],[.5,-.18,.62],[1.05,0,.48],[.5,.12,.55]]){cx.moveTo(x+a*s+r*s*.6,c.y+b*s);cx.ellipse(x+a*s,c.y+b*s,r*s*.6,r*s*.36,0,0,7)}cx.fill()}cx.globalAlpha=1}
  cx.restore();drawLabels();drawMini();return miss;
}
let mb=null;
function drawMini(){const far=cam.s<fit()*1.25;document.body.classList.toggle('far',far);if(far)return;if(!mb){mb=document.createElement('canvas');mb.width=292;mb.height=200;const x=mb.getContext('2d'),s=292/W;x.scale(s,200/H);x.fillStyle=SEA;x.fillRect(0,0,W,H);for(const d of DOMAINS){x.fillStyle=d.c;x.fill(d.path);x.lineWidth=14;x.strokeStyle=INK;x.stroke(d.path)}}
  mx.drawImage(mb,0,0);const[a,b]=W2(0,0),[c,d]=W2(vw,vh),k=292/W,l=200/H;mx.lineWidth=4;mx.strokeStyle=INK;mx.strokeRect(a*k,b*l,(c-a)*k,(d-b)*l);mx.lineWidth=2;mx.strokeStyle='#ffd23f';mx.strokeRect(a*k,b*l,(c-a)*k,(d-b)*l)}
let last=0;
function loop(now){requestAnimationFrame(loop);if(fly){const k=Math.min(1,(now-fly.t)/900),e=k*k*(3-2*k),{a,b}=fly;cam.s=a.s*Math.pow(b.s/a.s,e);cam.x=a.x+(b.x-a.x)*e;cam.y=a.y+(b.y-a.y)*e;if(k===1)fly=null;clamp();dirty=true}
  if(!dirty&&(still.matches||now-last<45))return;last=now;dirty=draw(now)}

// ---- pointer, wheel, keys
const ptr=new Map();let moved=0,pinch=0;
const pick=(x,y)=>{for(let i=labels.length-1;i>=0;i--){const l=labels[i];if(x>l.r[0]&&x<l.r[2]&&y>l.r[1]&&y<l.r[3])return l}const[u,v]=W2(x,y);if(Math.abs(v-wallY(u)+10)<50&&u>WALL[0][0]&&u<WALL.at(-1)[0])return{d:BY.shield};const o=ownerAt(u,v);return o>=0?{d:DOMAINS[o]}:null};
function zoomAt(x,y,f){const[a,b]=W2(x,y);cam.s*=f;clamp();cam.x=a-(x-vw/2)/cam.s;cam.y=b-(y-vh/2)/cam.s;clamp();fly=null;dirty=true}
cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);ptr.set(e.pointerId,[e.clientX,e.clientY]);if(ptr.size===1)moved=0;pinch=0;fly=null;$('hits').hidden=true};
cv.onpointermove=e=>{const p=ptr.get(e.pointerId);if(!p){cv.classList.toggle('hot',!!pick(e.clientX,e.clientY));return}const dx=e.clientX-p[0],dy=e.clientY-p[1];p[0]=e.clientX;p[1]=e.clientY;moved+=Math.abs(dx)+Math.abs(dy);
  if(ptr.size===2){const[a,b]=[...ptr.values()],D=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pinch)zoomAt((a[0]+b[0])/2,(a[1]+b[1])/2,D/pinch);pinch=D}else{cam.x-=dx/cam.s;cam.y-=dy/cam.s;clamp();cv.classList.add('drag')}dirty=true};
cv.onpointerup=cv.onpointercancel=e=>{const n=ptr.size;ptr.delete(e.pointerId);pinch=0;cv.classList.remove('drag');if(n===1&&moved<7&&e.type==='pointerup'){const h=pick(e.clientX,e.clientY);if(h)h.film?go('film',h.film):h.who?go('person',h.who):go('domain',h.d.id,h.p)}};
cv.addEventListener('wheel',e=>{e.preventDefault();zoomAt(e.clientX,e.clientY,Math.exp(-e.deltaY*(e.ctrlKey?.01:.0016)))},{passive:false});
cv.onkeydown=e=>{const s=90/cam.s,m={ArrowLeft:[-s,0],ArrowRight:[s,0],ArrowUp:[0,-s],ArrowDown:[0,s]}[e.key];if(m){cam.x+=m[0];cam.y+=m[1];clamp();fly=null;dirty=true;e.preventDefault()}else if(e.key==='+'||e.key==='=')zoomAt(vw/2,vh/2,1.3);else if(e.key==='-')zoomAt(vw/2,vh/2,1/1.3)};
addEventListener('keydown',e=>{if(e.key==='Escape'){if(!$('hits').hidden)$('hits').hidden=true;else shut()}else if(e.key==='/'&&e.target.tagName!=='INPUT'){e.preventDefault();$('q').focus()}});
$('in').onclick=()=>zoomAt(vw/2,vh/2,1.5);$('out').onclick=()=>zoomAt(vw/2,vh/2,1/1.5);$('home').onclick=()=>{shut();fly={a:{...cam},b:home(),t:performance.now()}};
const jump=e=>{if(e.type==='pointermove'&&!e.buttons)return;const r=mini.getBoundingClientRect();cam.x=(e.clientX-r.left)/r.width*W;cam.y=(e.clientY-r.top)/r.height*H;clamp();fly=null;dirty=true};mini.onpointerdown=mini.onpointermove=jump;

// ---- lenses
const LENS={art:'Artwork',family:'Story family',rule:'Who rules',danger:'Danger'};
function setLens(l){lens=l;dirty=true;$('lens').innerHTML=Object.entries(LENS).map(([k,v])=>`<button data-l="${k}" class="${k===l?'on':''}" aria-pressed="${k===l}">${v}</button>`).join('');
  const m={family:FAM,rule:RULE,danger:DANGER}[l];$('key').innerHTML=m?Object.values(m).map(v=>`<span><i style="background:${v[1]}"></i>${v[0]}</span>`).join('')+(l==='danger'?'<span>My own rating</span>':''):''}
$('lens').onclick=e=>{const b=e.target.closest('[data-l]');if(b)setLens(b.dataset.l)};

// ---- panel
const chip=p=>`<button class="chip" data-go="person:${p}">${PP[p].name}</button>`,dchip=d=>`<button class="chip" data-go="domain:${d}">${BY[d].name}</button>`;
const spoil=s=>!s?'':`<div class="sp"><button data-sp>Show film spoiler</button><div hidden>${s}</div></div>`;
const link=id=>{const l=LINK[id];return!l?'':'<h3>Comics and film</h3>'+spoil(`<dl><dt>Same</dt><dd>${l[0]}</dd><dt>Different</dt><dd>${l[1]}</dd><dt>Unknown</dt><dd>${l[2]}</dd></dl>${src(l[3])}`)};
const fate=s=>s?`<h3>What happens</h3><p>${s}</p>`:'';
const flagBtn=q=>`<button data-go="person:${q.id}"><canvas data-b="${q.id}"></canvas><span>${q.name}</span></button>`;
const src=a=>`<p class="src">Checked against ${a.map(k=>`<a href="${SOURCES[k][1]}">${SOURCES[k][0]}</a>`).join(', ')}.</p>`;
function show(html,after){$('panel').hidden=false;$('body').innerHTML=html;$('body').scrollTop=0;after&&after()}
function shut(){$('panel').hidden=true;sel=null;dirty=true;mark('');setHash('')}
const mark=v=>document.querySelectorAll('nav button').forEach(b=>b.classList.toggle('on',b.dataset.v===v));
const setHash=h=>{try{history.replaceState(null,'',h?'#'+h:location.pathname)}catch{}};
const at0=()=>$('body').querySelector('canvas');
let view=null;
const VIEW={
 domain(id,p){const d=BY[id];sel=d;mark('');setHash(id);const who=PEOPLE.filter(q=>q.at===id),ch=STORY.filter(s=>s.at===id),pl=PLACES.filter(q=>q.d===d);
  show(`<canvas></canvas><h2>${d.name}</h2><p>${d.text}</p><dl><dt>Ruler</dt><dd>${d.ruler}</dd><dt>Built from</dt><dd>${d.from}</dd><dt>Read</dt><dd>${d.read}</dd><dt>Danger</dt><dd>${DANGER[d.danger][0]} (my rating)</dd><dt>Map number</dt><dd>${d.n} of 41</dd></dl>${fate(d.sp)}${NERD[id]?`<p class="nerd"><b>Nerd note.</b> ${NERD[id]}</p>`:''}${link(id)}
  ${pl.length?'<h3>Places here</h3>'+pl.map(q=>`<p><b>${q.name}.</b> ${q.note}</p>`).join(''):''}
  ${who.length?'<h3>People here</h3><div class="flags">'+who.map(flagBtn).join('')+'</div>':''}${ch.length?'<h3>In the story</h3><div class="row">'+ch.map(s=>`<button class="chip" data-go="chapter:${STORY.indexOf(s)}">${s.t}</button>`).join('')+'</div>':''}
  <p class="src">The position and scenery are my own arrangement, not a published map.</p>${src(id==='egyptia'?['A','E','F']:id==='wastelands'?['A','E','O']:['A','E'])}`,()=>{domainScene(at0(),d);emb()});
  if(p)flyTo(p.x,p.y,Math.max(cam.s,1.3));else{const b=d.bb;flyTo((b[0]+b[2])/2,(b[1]+b[3])/2,Math.max(.3,Math.min(1.1,(vw<=640?vw:vw-420)/(b[2]-b[0])*.8,vh*(vw<=640?.35:.7)/(b[3]-b[1]))))}},
 person(id){const p=PP[id],d=BY[p.at];sel=d;mark('people');setHash('who-'+id);const ch=STORY.filter(s=>s.who.includes(id));
  show(`<canvas class="tall"></canvas><p class="cap">${BANNER[id][4]}</p><h2>${p.name}</h2><p>${p.who}</p><dl><dt>Found in</dt><dd>${dchip(p.at)}</dd><dt>Wants</dt><dd>${p.wants}</dd></dl>${fate(p.sp)}${link(id)}${p.ally.length?`<h3>Allies and ties</h3><div class="flags">${p.ally.map(q=>flagBtn(PP[q])).join('')}</div>`:''}${p.foe.length?`<h3>Rivals</h3><div class="flags">${p.foe.map(q=>flagBtn(PP[q])).join('')}</div>`:''}${ch.length?'<h3>Chapters</h3><div class="row">'+ch.map(s=>`<button class="chip" data-go="chapter:${STORY.indexOf(s)}">${s.t}</button>`).join('')+'</div>':''}${src(id==='howlett'||id==='khonshu'?['A','F']:['W','A'])}`,()=>{personScene(at0(),p);emb()});
  flyTo(p.mx,p.my-40,1)},
 chapter(i){i=+i;const s=STORY[i];sel=s.at?BY[s.at]:null;mark('story');setHash('story-'+s.id);
  show(`<canvas class="tall"></canvas><h2>${s.t}</h2><p>${s.tease}</p><p>${s.sp}</p><dl><dt>Read</dt><dd>${s.read}</dd>${s.at?`<dt>Where</dt><dd>${dchip(s.at)}</dd>`:''}</dl><h3>Who matters</h3><div class="flags">${s.who.map(q=>flagBtn(PP[q])).join('')}</div><div class="step"><button data-go="chapter:${i-1}" ${i?'':'disabled'}>Back</button><span>${i+1} of ${STORY.length}</span><button data-go="chapter:${i+1}" ${i<STORY.length-1?'':'disabled'}>Next</button></div>${src(['W','A'])}`,()=>{scene(at0(),s.art);emb()});
  if(sel)flyTo(sel.wall?sel.x:sel.sx,sel.wall?sel.y:sel.sy,sel.wall?.45:.75);else fly={a:{...cam},b:home(),t:performance.now()}},
 story(){mark('story');sel=null;setHash('story');show(`<h2>The story</h2><p>Ten chapters, from the first collisions to the last duel. Swipe or scroll sideways.</p><div class="reel" tabindex="0" aria-label="Story timeline">${STORY.map((s,i)=>`<button data-go="chapter:${i}"><canvas data-scene="${s.art}"></canvas><b>${s.t}</b><span>${s.tease}</span></button>`).join('')}</div><div class="step"><button data-reel="-1">Earlier</button><button data-reel="1">Later</button></div><h3>Before the end: the Last Days</h3><p>While the main story raced ahead, these series showed ordinary heroes facing the final collision.</p>${LASTDAYS.map(l=>`<p><b>${l[0]}.</b> ${l[1]}</p>`).join('')}${src(['W','R'])}`,emb)},
 people(){mark('people');sel=null;setHash('people');show(`<h2>People</h2><p>${PEOPLE.length} characters, each with an original banner. The symbols hint at who they are. Open one to read what they mean.</p><div class="flags wide">${PEOPLE.map(flagBtn).join('')}</div>`,emb)},
 places(){mark('places');sel=null;setHash('places');show(`<h2>Places</h2><p>All 41 numbered domains.</p><div class="list">${DOMAINS.map(d=>`<button data-go="domain:${d.id}"><canvas data-e="${d.id}"></canvas><span><b>${d.name}</b>${d.from}</span></button>`).join('')}</div><h3>Known, but not placed</h3>${OFFMAP.map(o=>`<p><b>${o[0]}.</b> ${o[1]}</p>`).join('')}`,emb)},
 film(id){const f=FILM_PLACES.find(f=>f.id===id);mark('films');if(!filmOn)return go('films');sel=BY[f.at];show(`<canvas class="tall"></canvas><h2>${f.name}</h2><p>${f.what}</p><dl><dt>Closest comics match</dt><dd>${f.match}</dd></dl><h3>What changed</h3><p>${f.diff}</p><p class="nerd">The film doesn’t show where this is. I pinned it to its nearest comics domain.</p><div class="row">${dchip(f.at)}<button class="chip" data-go="films">All film notes</button></div>${src(f.src)}`,()=>scene(at0(),f.art));flyTo(sel.sx,sel.sy-60,.75)},
 films(){mark('films');sel=null;setHash('films');show(`<h2>On film</h2><p>The films tell their own version. Nothing here changes the comics map, and anything that gives away the plot is behind a red button.</p>${FILMS.map(f=>`<h3>${f.t}</h3><p><b>${f.when}</b></p><p>${f.tease}</p>${spoil(f.sp)}${src(f.src)}`).join('')}
  <h3>Places named on screen</h3>${spoil(FILM_PLACES.map(f=>`<canvas class="shot" data-scene="${f.art}"></canvas><p><b>${f.name}.</b> ${f.what}</p><p>${f.diff}</p>`).join('')+src(['N','T','V']))}
  <h3>Two ways to run a planet</h3>${spoil(RULES.map(r=>`<h4>${r[0]}</h4><dl><dt>Comics</dt><dd>${r[1]}</dd><dt>Film</dt><dd>${r[2]}</dd></dl>`).join('')+src(['D','T','W']))}
  <h3>Who is in Secret Wars?</h3><p>Marvel’s own page lists one actor. The rest come from actors, the press or the account changes, and each is labelled.</p>${spoil(`<div class="roster">${ROSTER.map(r=>`<p><i style="background:${STATUS[r[2]][1]}"></i><b>${r[0]}</b>${r[1]?' · '+r[1]:''}<span>${STATUS[r[2]][0]}. ${r[3]}</span></p>`).join('')}</div>`+src(['C','I','M']))}
  <p class="src">Correct as of December 23, 2026.</p>`,emb)},
 warn(){mark('films');sel=null;show(`<h2>Film spoilers ahead</h2><p>The film layer pins places from the end of Avengers: Doomsday onto this map, next to their closest comics matches.</p><div class="step"><button data-film="1">Show film layer</button><button data-film="0">Not now</button></div>`)},
 about(){mark('about');sel=null;setHash('about');show(`<h2>About this atlas</h2><p>This is an unofficial fan project. It isn’t affiliated with or endorsed by Marvel, which owns the characters and stories named here.</p><p>All of the artwork is original and drawn in code. Banners use symbols instead of likenesses, and no Marvel art, logos or costume designs are used. The summaries are written for this page.</p><h3>How accurate is it?</h3><p>Domain names, rulers and reading lists were checked against published guides. Film notes come from reviews and explainers, with their sources linked and open questions marked as unknown.</p><p>The layout is mine. It keeps a few facts, such as Doomstadt near the middle and the three forbidden lands south of the Shield, and invents the rest.</p><h3>Getting around</h3><p>Drag to move, scroll or pinch to zoom, and click anything, including the banners that appear as you zoom in. Press / to search, and Escape to close a card.</p>${src(Object.keys(SOURCES))}`)}
};
// Small round badge with a domain's landmark
function emblem(c,d){const p=d.pal;c.width=c.height=132;g=c.getContext('2d');g.lineJoin='round';g.beginPath();g.arc(66,66,62,0,7);g.fillStyle=p.c;g.fill();g.save();g.clip();if(d.wall){for(let j=0;j<4;j++)for(let i=-1;i<5;i++){g.strokeStyle=INK;g.lineWidth=4;R(p.l,i*36+(j%2)*18,50+j*22,36,22)}}else at(66,102,24,()=>LM[d.lm](p));g.restore();g.lineWidth=7;g.strokeStyle=INK;g.beginPath();g.arc(66,66,62,0,7);g.stroke()}
const emb=()=>{$('body').querySelectorAll('[data-e]').forEach(c=>emblem(c,BY[c.dataset.e]));$('body').querySelectorAll('[data-b]').forEach(c=>{c.width=120;c.height=160;c.getContext('2d').drawImage(thumb(c.dataset.b),0,0)});$('body').querySelectorAll('[data-scene]').forEach(c=>c.offsetParent&&scene(c,c.dataset.scene))};
function setFilm(on){filmOn=on;$('film').textContent='Film layer: '+(on?'on':'off');$('film').classList.toggle('on',on);$('film').setAttribute('aria-pressed',on);dirty=true}
$('film').onclick=()=>{if(filmOn)setFilm(false);else{go('warn')}};
function go(v,a,b){view=[v,a,b];VIEW[v](a,b);dirty=true}
$('body').onclick=e=>{const b=e.target.closest('[data-go]');if(b){const[v,a]=b.dataset.go.split(':');go(v,a);return}const s=e.target.closest('[data-sp]');if(s){s.nextElementSibling.hidden=false;s.remove();emb();return}const f=e.target.closest('[data-film]');if(f){setFilm(f.dataset.film==='1');shut();if(filmOn)fly={a:{...cam},b:home(),t:performance.now()};return}const r=e.target.closest('[data-reel]');if(r)$('body').querySelector('.reel').scrollBy({left:r.dataset.reel*290,behavior:still.matches?'auto':'smooth'})};
$('close').onclick=shut;document.querySelector('nav').onclick=e=>{const v=e.target.dataset.v;if(v)go(v)};
// ---- search
const fold=s=>s.toLowerCase().replace(/[^a-z0-9 ]/g,'');
const IDX=[...DOMAINS.map(d=>[d.name,d.from,'domain:'+d.id]),...PLACES.map(p=>[p.name,'Place in '+p.d.name,'place:'+p.id]),...PEOPLE.map(p=>[p.name,'Person in '+BY[p.at].name,'person:'+p.id])];
$('q').oninput=()=>{const q=fold($('q').value.trim()),h=$('hits');if(!q){h.hidden=true;return}const r=[...IDX,...(filmOn?FILM_PLACES.map(f=>[f.name,'Film place, spoilers','film:'+f.id]):[])].filter(i=>fold(i[0]+' '+i[1]).includes(q)).sort((a,b)=>fold(b[0]).includes(q)-fold(a[0]).includes(q)||fold(a[0]).indexOf(q)-fold(b[0]).indexOf(q)).slice(0,9);h.innerHTML=r.map(i=>`<li><button data-h="${i[2]}">${i[0]}<span>${i[1]}</span></button></li>`).join('')||'<li><button disabled>No matches</button></li>';h.hidden=false};
$('q').onkeydown=e=>{if(e.key==='Enter')$('hits').querySelector('[data-h]')?.click();if(e.key==='ArrowDown'){e.preventDefault();$('hits').querySelector('button')?.focus()}};
$('hits').onclick=e=>{const b=e.target.closest('[data-h]');if(!b)return;const[v,a]=b.dataset.h.split(':');$('hits').hidden=true;$('q').value='';if(v==='place'){const p=PLACES.find(p=>p.id===a);go('domain',p.d.id,p)}else go(v,a)};
function route(){const h=location.hash.slice(1);if(!h)return;if(BY[h])go('domain',h);else if(h.startsWith('who-')&&PP[h.slice(4)])go('person',h.slice(4));else if(h.startsWith('story-')){const i=STORY.findIndex(s=>s.id===h.slice(6));if(i>=0)go('chapter',i)}else if(['story','people','places','films','about'].includes(h))go(h)}
size();setLens('art');for(let j=0;j<Math.ceil(H*.25/TS);j++)for(let i=0;i<Math.ceil(W*.25/TS);i++)tiles.set('0/'+i+'/'+j,makeTile(0,i,j));
addEventListener('resize',size);addEventListener('hashchange',route);document.fonts?.ready.then(()=>dirty=true);route();requestAnimationFrame(loop);
}
