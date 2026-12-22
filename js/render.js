// All scenery is drawn here with plain canvas shapes. Unit space: base at y=0, up is negative.
const INK='#1b1420';
const hex=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),mix=(a,b,t)=>{const p=hex(a),q=hex(b);return'#'+p.map((v,i)=>Math.round(v+(q[i]-v)*t).toString(16).padStart(2,'0')).join('')};
for(const d of DOMAINS)d.pal={c:d.c,l:mix(d.c,'#ffffff',.38),h:mix(d.c,'#ffffff',.68),d:mix(d.c,INK,.32),e:mix(d.c,INK,.58),k:d.k,kd:mix(d.k,INK,.35)};
let g; // current context
const F=(col,pts,line=1)=>{g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.fillStyle=col;g.fill();line&&g.stroke()};
const R=(col,x,y,w,h,line=1)=>F(col,[[x,y],[x+w,y],[x+w,y+h],[x,y+h]],line);
const O=(col,x,y,a,b=a,line=1)=>{g.beginPath();g.ellipse(x,y,a,b,0,0,7);g.fillStyle=col;g.fill();line&&g.stroke()};
const L=(...p)=>{g.beginPath();p.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.stroke()};
const box=(p,x,w,h,a=p.l,b=p.d)=>{R(a,x,-h,w,h);R(b,x+w*.6,-h,w*.4,h,0);g.strokeRect(x,-h,w,h)};
const wins=(col,x,w,h,nx,ny,top=.12)=>{for(let i=0;i<nx;i++)for(let j=0;j<ny;j++)R(col,x+w*(i+.25)/nx,-h+h*(top+(1-top)*(j+.15)/ny),w*.45/nx,h*.4/ny,0)};
const roof=(col,x,w,y,h)=>F(col,[[x-w*.12,y],[x+w/2,y-h],[x+w*1.12,y]]);
const flag=(p,x,y,h=.5)=>{L([x,y],[x,y-h]);F(p.k,[[x,y-h],[x+.38,y-h+.12],[x,y-h+.26]])};
const crenel=(col,x,w,h,n)=>{for(let i=0;i<n;i++)R(col,x+w*(i+.12)/n,-h-.1,w*.6/n,.12)};
const K={
 peak(p,r){const t=-1.25-r*.35;F(p.l,[[-1,0],[-.5,-.62],[-.12,t],[.22,t+.28],[.55,-.55],[1,0]]);F(p.d,[[-.12,t],[.22,t+.28],[.55,-.55],[1,0],[.1,0],[.22,-.5],[-.02,-.8]],0);F('#fff',[[-.12,t],[.22,t+.28],[.3,t+.46],[.1,t+.4],[0,t+.58],[-.16,t+.42],[-.34,t+.52]],0);L([-1,0],[-.5,-.62],[-.12,t],[.22,t+.28],[.55,-.55],[1,0])},
 gamma(p,r){K.peak({l:p.d,d:p.e},r*.5);for(const[x,y]of[[-.4,-.25],[.1,-.55],[.45,-.18]])F(p.k,[[x-.13,y],[x,y-.34],[x+.13,y]])},
 mesa(p,r){const w=.7+r*.3;F(p.l,[[-w,0],[-w*.8,-.75],[-w*.55,-.82],[w*.6,-.8],[w*.78,-.7],[w,0]]);F(p.d,[[w*.2,-.8],[w*.6,-.8],[w*.78,-.7],[w,0],[w*.3,0]],0);R(p.k,-w*.86,-.5,w*1.7,.09,0);R(p.k,-w*.9,-.27,w*1.8,.06,0)},
 rock(p,r){F(p.l,[[-.6,0],[-.45,-.42],[0,-.62-r*.2],[.4,-.4],[.6,0]]);F(p.d,[[0,-.62-r*.2],[.4,-.4],[.6,0],[.15,0]],0)},
 dune(p,r){g.beginPath();g.moveTo(-1,0);g.quadraticCurveTo(-.3,-.75-r*.2,.15,-.6);g.quadraticCurveTo(.45,-.2,1,0);g.closePath();g.fillStyle=p.l;g.fill();g.stroke();g.beginPath();g.moveTo(.15,-.6);g.quadraticCurveTo(.45,-.2,1,0);g.lineTo(-.1,0);g.quadraticCurveTo(.25,-.25,.15,-.6);g.fillStyle=p.d;g.fill()},
 pine(p,r){R('#6b4630',-.08,-.25,.16,.25);for(let i=0;i<3;i++){const y=-.2-i*.34,w=.5-i*.12;F(i%2?p.d:mix(p.d,'#1f6b45',.4),[[-w,y],[0,y-.6],[w,y]])}},
 oak(p,r){R('#6b4630',-.09,-.4,.18,.4);const c=mix(p.d,'#3e8f45',.55);O(c,0,-.78,.55,.46);O(mix(c,'#ffffff',.25),-.15,-.92,.26,.2,0)},
 palm(p,r){g.save();g.lineWidth*=2.2;L([0,0],[.08,-.5],[.02,-1]);g.restore();for(const a of[-1,-.55,.55,1])F('#3f9a55',[[.02,-1],[a*.4,-1.25+Math.abs(a)*.1],[a*.72,-.85],[a*.35,-1.05]])},
 fern(p,r){for(const a of[-.8,-.4,0,.4,.8])F(a%.8?mix(p.d,'#2f8a3a',.5):p.l,[[-.08,0],[a*.8-.05,-.75+Math.abs(a)*.35],[a,-.85+Math.abs(a)*.5],[.08,0]])},
 bamboo(p,r){for(const x of[-.35,-.1,.15,.38]){const h=.9+hash(x*100|0,3)*.5;R('#8cc46a',x-.05,-h,.1,h);L([x-.05,-h*.5],[x+.05,-h*.5]);F('#4f9a4a',[[x,-h],[x+.32,-h-.05],[x+.05,-h+.14]])}},
 cactus(p){R('#4f9a5a',-.12,-1,.24,1);R('#4f9a5a',-.45,-.75,.16,.35);R('#4f9a5a',-.45,-.5,.35,.14);R('#4f9a5a',.28,-.85,.16,.4);R('#4f9a5a',.1,-.58,.34,.14)},
 pyramid(p,r){const h=1+r*.3;F(p.l,[[-.95,0],[0,-h],[.95,0]]);F(p.d,[[0,-h],[.95,0],[.25,0]],0);for(let i=1;i<5;i++)L([-.95+i*.19,-h*i/5],[.25-.05*i,-h*i/5]);L([-.95,0],[0,-h],[.95,0])},
 house(p,r){box(p,-.45,.9,.55,p.h);roof(r>.5?p.k:p.kd,-.45,.9,-.55,.42);R(INK,-.08,-.3,.17,.3,0);R(p.k,-.34,-.4,.16,.16,0)},
 cottage(p,r){box(p,-.5,1,.45,'#f4ead2');roof('#b07a3c',-.5,1,-.45,.55);L([-.25,-.45],[-.25,0]);L([.2,-.45],[.2,0]);R('#6b4630',.32,-.98,.14,.3)},
 villa(p,r){box(p,-.6,1.2,.45,'#fff6ea');for(let i=0;i<4;i++)R(p.d,-.5+i*.28,-.36,.1,.36,0);O(p.k,0,-.45,.32,.28);R('#fff6ea',-.6,-.46,1.2,.1)},
 block(p,r){const h=.7+r*.4;box(p,-.6,.6,h);wins(p.e,-.6,.6,h,2,4);box(p,0,.55,h*.7,p.c,p.e);wins(p.k,0,.55,h*.7,2,3)},
 tower(p,r){const h=1.25+r*.9;box(p,-.32,.6,h);wins(r>.5?p.k:p.e,-.32,.6,h,3,8);R(p.d,-.2,-h-.14,.36,.14);L([0,-h-.14],[0,-h-.5]);box(p,.2,.36,h*.5,p.c,p.e)},
 neon(p,r){const h=1.4+r*.8;F(p.e,[[-.3,0],[-.3,-h],[.1,-h-.25],[.32,-h+.1],[.32,0]]);for(let i=1;i<7;i++)R(i%2?p.k:'#6ff0ff',-.22,-h*i/7,.44,.06,0);R(p.k,.32,-h*.75,.2,.5)},
 factory(p,r){box(p,-.7,1.3,.45);for(let i=0;i<3;i++)F(p.k,[[-.7+i*.43,-.45],[-.7+i*.43,-.72],[-.27+i*.43,-.45]]);R(p.d,.3,-1.25,.2,.8);O('#e9e4ea',.5,-1.42,.24,.15);O('#e9e4ea',.78,-1.58,.17,.11);wins(INK,-.7,1.3,.4,5,1,.3)},
 furnace(p,r){F(p.d,[[-.6,0],[-.35,-1.1],[.35,-1.1],[.6,0]]);F(p.k,[[-.3,0],[-.2,-.45],[0,-.6],[.2,-.45],[.3,0]]);F('#ffd84a',[[-.3,-1.1],[-.15,-1.6],[0,-1.3],[.15,-1.7],[.3,-1.1]])},
 ruin(p,r){F(p.l,[[-.6,0],[-.6,-.9-r*.3],[-.4,-.7],[-.25,-1],[-.1,-.5],[.15,-.62],[.2,-.3],[.55,-.4],[.6,0]]);F(p.d,[[-.1,-.5],[.15,-.62],[.2,-.3],[.55,-.4],[.6,0],[0,0]],0);R(INK,-.48,-.55,.14,.2,0);R(INK,-.48,-.27,.14,.2,0)},
 spike(p,r){for(const[x,h]of[[-.4,.8],[.42,.7],[0,1.5+r*.4]]){F(p.d,[[x-.24,0],[x+.03,-h],[x+.24,0]]);F(p.e,[[x+.03,-h],[x+.24,0],[x+.04,0]],0)}O(p.k,.02,-.7,.08,.08)},
 web(p,r){box(p,-.42,.36,1.1);box(p,.16,.36,.9);g.save();g.strokeStyle='#fff';g.lineWidth*=.9;for(let i=0;i<5;i++)L([-.06,-1.05+i*.2],[.05,-.9+i*.19],[.16,-.9+i*.2]);L([-.42,-1.1],[-.8,0]);L([.52,-.9],[.85,0]);L([-.55,-.7],[.16,-.2]);g.restore()},
 crystal(p,r){for(const[x,h,w]of[[-.38,.75,.17],[.36,.85,.18],[0,1.35+r*.3,.24]]){F(p.k,[[x-w,0],[x-w,-h*.7],[x,-h],[x+w,-h*.72],[x+w,0]]);F(p.kd,[[x,-h],[x+w,-h*.72],[x+w,0],[x+.03,0]],0)}},
 shroom(p,r){R('#fff3e6',-.12,-.75,.24,.75);g.beginPath();g.ellipse(0,-.72,.62,.55,0,Math.PI,0);g.closePath();g.fillStyle=r>.5?p.k:p.d;g.fill();g.stroke();for(const[x,y]of[[-.3,-.9],[.05,-1.06],[.32,-.86]])O('#fff',x,y,.09,.07,0)},
 pagoda(p,r){for(let i=0;i<3;i++){const w=.42-i*.09,y=-i*.46;R('#fff1dc',-w,y-.34,w*2,.34);F(p.k,[[-w-.28,y-.28],[-w,y-.48],[w,y-.48],[w+.28,y-.28]])}L([0,-1.4],[0,-1.75])},
 stones(p){for(const x of[-.55,-.05,.45])R('#c9c4cc',x-.1,-.7,.2,.7);R('#dedae0',-.68,-.86,.75,.17)},
 toy(p,r){R('#ff5a5a',-.5,-.42,.42,.42);R('#ffd84a',-.02,-.42,.42,.42);R(p.k,-.27,-.84,.42,.42);O('#fff',.62,-.2,.2,.2)},
 pylon(p,r){F(p.d,[[-.22,0],[-.08,-1.4],[.08,-1.4],[.22,0]]);R(p.l,-.5,-1.1,1,.1);R(p.l,-.38,-.8,.76,.1);O(p.k,0,-1.48,.13,.13)},
 fence(p){for(let i=0;i<5;i++)R(p.e,-.8+i*.38,-.6,.08,.6);L([-.8,-.45],[.8,-.45]);L([-.8,-.22],[.8,-.22]);R(p.k,.55,-.95,.3,.25)},
 trench(p){F(p.e,[[-.9,0],[-.6,-.25],[-.1,-.1],[.4,-.3],[.9,-.05],[.5,.08],[0,.12]]);for(const x of[-.6,0,.55]){L([x-.12,-.5],[x+.12,-.2]);L([x+.12,-.5],[x-.12,-.2])}},
 hall(p,r){box(p,-.7,1.4,.45);F(p.k,[[-.85,-.42],[-.5,-.95],[.5,-.95],[.85,-.42]]);F(p.kd,[[.2,-.95],[.5,-.95],[.85,-.42],[.35,-.42]],0);R(INK,-.12,-.32,.24,.32,0)},
 field(p,r){F(p.l,[[-.9,-.05],[-.5,-.45],[.9,-.35],[.6,.08]]);for(let i=1;i<5;i++)L([-.9+i*.3,-.05+i*.025],[-.5+i*.28,-.45+i*.02])},
 hangar(p){g.beginPath();g.ellipse(0,0,.8,.75,0,Math.PI,0);g.closePath();g.fillStyle=p.l;g.fill();g.stroke();g.beginPath();g.ellipse(0,0,.5,.5,0,Math.PI,0);g.closePath();g.fillStyle=p.e;g.fill();R(p.k,-.12,-.75,.24,.14)},
 bones(p){for(let i=0;i<4;i++){g.beginPath();g.ellipse(-.45+i*.3,0,.1,.6-Math.abs(i-1.5)*.12,0,Math.PI,0);g.save();g.lineWidth*=2.4;g.stroke();g.strokeStyle='#fff7e8';g.lineWidth*=.55;g.stroke();g.restore()}},
 crater(p,r){O(p.d,0,-.12,.85,.34);O(p.e,.03,-.08,.58,.2);F(p.l,[[-.85,-.12],[-.5,-.42],[0,-.5],[.5,-.42],[.4,-.36],[-.3,-.36]])},
 pond(p){O('#3fb4e8',0,-.12,.85,.3);O('#a9e6ff',-.2,-.18,.3,.07,0);R(p.k,.4,-.5,.06,.4)},
 volcano(p,r){F('#6a4a4a',[[-1,0],[-.3,-1.05],[.3,-1.05],[1,0]]);F('#4a3038',[[.05,-1.05],[.3,-1.05],[1,0],[.25,0]],0);F(p.k,[[-.3,-1.05],[.3,-1.05],[.16,-.7],[.2,-.35],[0,-.6],[-.12,-.3],[-.14,-.75]]);O('#d9d0d4',.1,-1.35,.3,.18);O('#e9e4ea',.36,-1.6,.22,.14)},
 grave(p,r){for(const[x,y]of[[-.5,0],[.1,-.1],[.55,.05]]){g.beginPath();g.moveTo(x-.16,y);g.lineTo(x-.16,y-.4);g.arc(x,y-.4,.16,Math.PI,0);g.lineTo(x+.16,y);g.closePath();g.fillStyle='#d5d6cf';g.fill();g.stroke()}},
 deadtree(p){g.save();g.lineWidth*=2.6;L([0,0],[.02,-.6],[-.3,-1.1]);L([.02,-.6],[.32,-1]);g.lineWidth*=.55;L([-.18,-.9],[-.5,-.92]);L([.2,-.82],[.5,-.8]);g.restore()},
 machine(p,r){box(p,-.6,1.2,.6);O(p.k,0,-.6,.34,.34);O(p.e,0,-.6,.17,.17);for(const x of[-.5,.5])L([x,-.6],[x,-1.1]);O(p.k,-.5,-1.14,.08);O(p.k,.5,-1.14,.08)},
 hive(p,r){for(let i=0;i<4;i++)O(i%2?p.l:p.d,0,-.16-i*.3,.62-i*.13,.25);O(INK,0,-.2,.15,.13);O(p.k,.25,-.62,.08,.08)}
};
// Landmarks are bigger buildings composed from the same shapes.
const at=(x,y,s,fn)=>{g.save();g.translate(x,y);g.scale(s,s);g.lineWidth/=s;fn();g.restore()};
const turret=(p,x,h,w=.3,c=p.k)=>{box(p,x-w/2,w,h);wins(INK,x-w/2,w,h,1,4);roof(c,x-w/2,w,-h,w*1.6)};
const many=(kind,arr)=>p=>arr.forEach(([x,y,s,r=.5])=>at(x,y,s,()=>K[kind](p,r)));
const LM={
 citadel(p){F(p.e,[[-1.7,.1],[-1.1,-.5],[1.1,-.55],[1.75,.1]]);box(p,-1.15,2.3,.9,p.l,p.d);crenel(p.l,-1.15,2.3,.9,9);for(const[x,h]of[[-1.15,1.5],[1.15,1.5],[-.6,2],[.62,2.1]])turret(p,x,h,.38);turret(p,0,2.9,.62);R(INK,-.2,-.5,.4,.5);flag(p,0,-3.85,.4);O(p.k,0,-2.3,.15)},
 castle(p){F(p.d,[[-1.4,.08],[-.9,-.35],[.9,-.35],[1.4,.08]]);box(p,-.8,1.6,.8);crenel(p.l,-.8,1.6,.8,7);turret(p,-.85,1.5,.4);turret(p,.85,1.35,.4);turret(p,.1,1.9,.46);R(INK,-.4,-.4,.28,.4)},
 keep(p){box(p,-1,2,1.1);crenel(p.l,-1,2,1.1,7);box(p,-.55,1.1,1.8);crenel(p.l,-.55,1.1,1.8,4);wins(p.k,-.55,1.1,1.7,3,3);R(p.k,-.22,-.55,.44,.55);flag(p,-.9,-1.1,.7);flag(p,.8,-1.1,.7)},
 arena(p){O(p.d,0,-.45,1.35,.62);O('#e8d6a0',0,-.55,1,.4);for(let i=0;i<11;i++){const a=Math.PI*i/10;R(p.l,Math.cos(a)*1.25-.09,-.42+Math.sin(a)*.5-.35,.18,.45)}flag(p,-1.2,-.8,.7);flag(p,1.15,-.8,.7)},
 ziggurat(p){for(let i=0;i<5;i++){const w=1.4-i*.25;box(p,-w,w*2,.42+i*.42,i%2?p.l:p.c,p.d)}for(let i=4;i>=0;i--){const w=1.4-i*.25;R(i%2?p.l:p.c,-w,-.42*(i+1),w*2,.42);R(p.d,w*.3,-.42*(i+1),w*.7,.42,0)}F(p.k,[[-.2,0],[-.1,-2.1],[.1,-2.1],[.2,0]]);F('#ffd84a',[[-.25,-2.1],[0,-2.8],[.25,-2.1]])},
 pyramids(p){at(-.8,-.1,.9,()=>K.pyramid(p,.3));at(.85,0,1,()=>K.pyramid(p,.2));at(0,.15,1.5,()=>K.pyramid(p,.6));O(p.k,0,-2.1,.16);for(const x of[-1.4,1.55])at(x,.2,.6,()=>K.palm(p))},
 spires(p){for(const[x,h,w]of[[-1,1.3,.4],[1,1.5,.42],[-.5,2.2,.42],[.52,1.9,.4],[0,3,.5]]){F(p.l,[[x-w/2,0],[x-w/2,-h*.8],[x,-h],[x+w/2,-h*.72],[x+w/2,0]]);F(p.d,[[x,-h],[x+w/2,-h*.72],[x+w/2,0],[x+.03,0]],0);wins(p.k,x-w/2,w,h*.7,2,7)}R(p.e,-1.3,-.16,2.6,.16)},
 frontier(p){many('house',[[-1.1,0,.8,.7],[1,0,.8,.2]])(p);box(p,-.5,1,.8,p.h);R(p.kd,-.6,-1.05,1.2,.3);R(p.k,-.4,-.98,.8,.14,0);R(INK,-.12,-.4,.24,.4);R('#6b4630',1.5,-1.2,.5,.42);L([1.55,-.8],[1.5,0]);L([1.95,-.8],[2,0])},
 nest(p){many('web',[[-.9,0,1],[.9,0,1.1]])(p);box(p,-.35,.7,2);wins(p.k,-.35,.7,2,3,7);g.save();g.strokeStyle='#fff';for(let i=0;i<6;i++)L([-1.1+i*.1,-1.05-i*.1],[0,-2+i*.08],[1.1-i*.1,-.95-i*.1]);g.restore();O('#fff',0,-2.1,.34,.28)},
 dome(p){box(p,-1.1,2.2,.6,p.h);for(let i=0;i<7;i++)R(p.d,-1+i*.3,-.5,.12,.5,0);g.beginPath();g.ellipse(0,-.62,.72,.85,0,Math.PI,0);g.closePath();g.fillStyle=p.k;g.fill();g.stroke();g.beginPath();g.ellipse(.2,-.62,.5,.8,0,-Math.PI/2,0);g.lineTo(.2,-.62);g.fillStyle=p.kd;g.fill();flag(p,0,-1.47,.5);box(p,-1.5,.35,1);box(p,1.15,.35,1)},
 manor(p){box(p,-1.1,2.2,.7,p.h);wins(INK,-1.1,2.2,.7,8,2,.15);roof(p.k,-1.1,.8,-.7,.6);roof(p.k,.3,.8,-.7,.6);box(p,-.3,.6,1.05,p.h);roof(p.kd,-.3,.6,-1.05,.5);R('#8a4a3a',-.75,-1.5,.14,.4);at(-1.5,.05,.7,()=>K.oak(p));at(1.5,.05,.8,()=>K.oak(p))},
 sorcery(p){many('crystal',[[-1,0,1],[1,0,1.1]])(p);turret(p,0,2.1,.55);turret(p,-.5,1.4,.34);turret(p,.52,1.6,.34);for(const[x,y]of[[-.9,-2.2],[.95,-2.4],[0,-3.4]])O(p.k,x,y,.1)},
 pagodas(p){many('pagoda',[[-1,0,.8],[1.05,0,.9],[0,.1,1.6]])(p)},
 tripods(p){many('crater',[[0,.1,1.4]])(p);for(const[x,h]of[[-.8,1.4],[.85,1.6],[0,2.2]]){L([x,-h],[x-.4,0]);L([x,-h],[x+.4,0]);L([x,-h],[x,.08]);F(p.k,[[x-.35,-h],[x-.15,-h-.35],[x+.15,-h-.35],[x+.35,-h],[x,-h+.18]])}},
 halls(p){at(-1,-.05,1,()=>K.peak(p,.6));at(1.05,-.05,1,()=>K.peak(p,.4));at(0,.1,1.35,()=>K.hall(p,.5));flag(p,-.9,-1.2,.7);flag(p,.9,-1.2,.7)},
 skyline(p){many('tower',[[-1.2,0,.8,.3],[1.2,0,.85,.7],[-.65,0,1,.8],[.65,0,1.05,.2],[0,.1,1.35,.9]])(p)},
 treehouse(p){R('#8a5a3a',-.2,-1.2,.4,1.2);O('#5fbf5a',0,-1.6,1.05,.75);O('#86d67a',-.35,-1.8,.4,.28,0);at(0,-1.05,1,()=>K.house(p,.8));L([.3,-1.05],[.5,0]);L([.45,-1.05],[.65,0]);many('toy',[[-1.1,0,.7],[1.2,0,.7]])(p)},
 observatory(p){F('#7f8b90',[[-1.3,.1],[-.8,-.5],[.7,-.55],[1.3,.1]]);box(p,-.6,1.2,1.3,p.h);g.beginPath();g.arc(0,-1.3,.68,Math.PI,0);g.closePath();g.fillStyle=p.c;g.fill();g.stroke();F(INK,[[.05,-1.35],[.15,-1.95],[.35,-1.88],[.3,-1.35]]);F(p.k,[[.15,-1.7],[.75,-2.3],[.88,-2.15],[.3,-1.58]]);wins(p.k,-.6,1.2,1.2,3,2)},
 bunker(p){F(p.d,[[-1.5,0],[-1.1,-.75],[1.1,-.75],[1.5,0]]);R(INK,-.8,-.52,1.6,.14,0);box(p,-.35,.7,1.4);R(p.k,-.45,-1.6,.9,.22);at(-1.55,.08,.6,()=>K.fence(p));at(1.55,.08,.6,()=>K.fence(p));flag(p,.9,-.75,.7)},
 volcanoes(p){many('volcano',[[-1,0,.8],[1.05,0,.9],[0,.1,1.55]])(p);many('fern',[[-1.4,.1,.6],[1.5,.12,.6]])(p)},
 airfield(p){F('#8b8791',[[-1.7,.12],[-1.1,-.18],[1.7,-.18],[1.4,.12]]);for(let i=0;i<6;i++)R('#fff',-1.2+i*.45,-.06,.2,.05,0);at(-.7,-.18,.9,()=>K.hangar(p));box(p,.4,.35,1.4);R(p.k,.25,-1.75,.65,.36);R(INK,.32,-1.67,.5,.16,0);flag(p,.57,-1.75,.5)},
 palace(p){box(p,-1.3,2.6,.7,p.h);wins(p.d,-1.3,2.6,.7,9,1,.2);for(const x of[-1.1,1.1])turret(p,x,1.5,.4);box(p,-.5,1,1.3,p.h);O(p.k,0,-1.45,.48,.5);R(p.h,-.5,-1.42,1,.16);flag(p,0,-1.9,.5)},
 wreck(p){many('bones',[[-.9,.1,1.2]])(p);g.save();g.rotate(-.2);box(p,-.1,1.5,.5,p.k,p.kd);R('#a9d8e8',.1,-.42,.4,.2);O(INK,.25,.05,.2);O(INK,1.05,.05,.2);g.restore();at(-.1,-.4,.9,()=>K.ruin(p,.5))},
 harbor(p){many('villa',[[-1,0,.9],[.9,-.05,1]])(p);box(p,-.2,.45,1.9,'#fff6ea');R(p.k,-.2,-1.1,.45,.3);R(p.k,-.2,-.5,.45,.3);R('#ffd84a',-.17,-2.2,.38,.3);roof(p.k,-.2,.45,-2.2,.35)},
 hellgate(p){many('volcano',[[-1.2,0,.8],[1.2,0,.8]])(p);F(p.e,[[-.8,0],[-.7,-1.6],[-.35,-2.2],[.35,-2.2],[.7,-1.6],[.8,0]]);F(p.k,[[-.45,0],[-.42,-1.2],[0,-1.75],[.42,-1.2],[.45,0]]);F('#ffe14a',[[-.25,0],[-.15,-.8],[0,-1.2],[.15,-.8],[.25,0]],0)},
 necropolis(p){box(p,-.8,1.6,.8,'#cfd0c6');for(let i=0;i<5;i++)R(p.d,-.7+i*.32,-.7,.13,.7,0);roof('#a9ab9e',-.8,1.6,-.8,.6);many('deadtree',[[-1.3,.1,1.1],[1.35,.1,1.2]])(p);many('grave',[[-.7,.35,.7],[.7,.35,.7]])(p)},
 machinecore(p){many('pylon',[[-1.2,0,1],[1.2,0,1]])(p);F(p.d,[[-.95,0],[-.7,-1.2],[.7,-1.2],[.95,0]]);O(p.l,0,-1.3,.75);O(p.e,0,-1.3,.5);O(p.k,0,-1.3,.26);for(let i=0;i<8;i++){const a=i*Math.PI/4;L([Math.cos(a)*.75,-1.3+Math.sin(a)*.75],[Math.cos(a)*1,-1.3+Math.sin(a)])}},
 hives(p){many('hive',[[-1,0,1],[1,0,1.1],[0,.1,1.9]])(p)}
};
const prop=(ctx,q,fine)=>{g=ctx;g.save();g.translate(q.x,q.y);g.fillStyle='rgba(27,20,32,.2)';g.beginPath();g.ellipse(q.s*.25,0,q.s*(q.lm?1.9:1),q.s*(q.lm?.5:.24),0,0,7);g.fill();g.scale(q.s,q.s);g.lineWidth=(q.lm?.045:.075);g.lineJoin='round';g.strokeStyle=INK;(q.lm?LM[q.lm]:K[q.k])(q.d.pal,q.r);g.restore()};

// ---- tiles: the whole planet is drawn into cached squares, sharper at each zoom step
const TS=512,LV=[.25,.5,1,2,4],tiles=new Map();
const dots=(col,step,r)=>{const c=document.createElement('canvas');c.width=c.height=step*4;const x=c.getContext('2d');x.scale(4,4);x.fillStyle=col;for(const[a,b]of[[0,0],[step,0],[0,step],[step,step],[step/2,step/2]]){x.beginPath();x.arc(a,b,r,0,7);x.fill()}return c};
const dotSea=dots('rgba(255,255,255,.16)',18,3.2),dotInk=dots('rgba(27,20,32,.34)',10,2.3);
const pat=(ctx,c)=>{const p=ctx.createPattern(c,'repeat');p.setTransform(new DOMMatrix().scale(.25));return p};
const SEA='#168a96';
function ground(ctx,x0,y0,x1,y1,z){
  ctx.fillStyle=SEA;ctx.fillRect(x0,y0,x1-x0,y1-y0);
  ctx.fillStyle=pat(ctx,dotSea);ctx.fillRect(x0,y0,x1-x0,y1-y0);ctx.lineJoin='round';
  for(const[w,c]of[[190,'#1f9aa3'],[120,'#36adb0'],[62,'#63c6c0'],[26,'#d6f3e4']]){ctx.lineWidth=w;ctx.strokeStyle=c;ctx.stroke(LAND)}
  ctx.save();ctx.translate(16,24);ctx.fillStyle='rgba(27,20,32,.35)';ctx.fill(LAND);ctx.restore();
  ctx.fillStyle=INK;ctx.fill(LAND);
  for(const d of DOMAINS){if(d.wall)continue;const b=d.bb;if(b[2]<x0||b[0]>x1||b[3]<y0||b[1]>y1)continue;const p=d.pal;
    ctx.save();ctx.clip(d.path);ctx.fillStyle=p.c;ctx.fillRect(b[0],b[1],b[2]-b[0],b[3]-b[1]);
    const st=70,ax=Math.max(x0,b[0])-80,ay=Math.max(y0,b[1])-80,bx=Math.min(x1,b[2])+80,by=Math.min(y1,b[3])+80;
    for(let j=Math.floor(ay/st);j<=by/st;j++)for(let i=Math.floor(ax/st);i<=bx/st;i++){const h=hash(i,j,11);if(h<.35)continue;ctx.fillStyle=h>.68?p.l:p.d;ctx.globalAlpha=.24+.2*hash(i,j,12);ctx.beginPath();ctx.ellipse((i+hash(i,j,13))*st,(j+hash(i,j,14))*st,28+h*36,13+h*17,(hash(i,j,15)-.5)*.6,0,7);ctx.fill()}
    ctx.globalAlpha=1;
    if(z>=2){const s2=z>2?15:26;ctx.lineCap='round';for(let j=Math.floor(ay/s2);j<=by/s2;j++)for(let i=Math.floor(ax/s2);i<=bx/s2;i++){const h=hash(i,j,21);if(h<.45)continue;const x=(i+hash(i,j,22))*s2,y=(j+hash(i,j,23))*s2;ctx.strokeStyle=h>.75?p.d:p.l;ctx.lineWidth=1;ctx.beginPath();if(h>.9){ctx.fillStyle=p.h;ctx.ellipse(x,y,2,1.3,0,0,7);ctx.fill();ctx.stroke()}else{ctx.moveTo(x-2,y);ctx.lineTo(x-3,y-4);ctx.moveTo(x,y);ctx.lineTo(x,y-5);ctx.moveTo(x+2,y);ctx.lineTo(x+3,y-4);ctx.stroke()}}}
    ctx.lineWidth=74;ctx.strokeStyle=pat(ctx,dotInk);ctx.stroke(d.path);ctx.lineWidth=20;ctx.strokeStyle=p.d;ctx.globalAlpha=.45;ctx.stroke(d.path);ctx.restore()}
  ctx.save();ctx.clip(LAND);ctx.lineCap='round';for(const r of RIVERS){ctx.lineWidth=17;ctx.strokeStyle=INK;ctx.stroke(r);ctx.lineWidth=11;ctx.strokeStyle='#3fb4d8';ctx.stroke(r);ctx.lineWidth=2.5;ctx.strokeStyle='#c9f1fa';ctx.setLineDash([26,34]);ctx.stroke(r);ctx.setLineDash([])}ctx.restore();
  ctx.save();ctx.setLineDash([3,11]);ctx.lineCap='round';ctx.lineWidth=4.5;ctx.strokeStyle='rgba(255,250,235,.85)';for(const p of PLACES){if(p.d.wall)continue;ctx.beginPath();ctx.moveTo(p.d.sx,p.d.sy+44);ctx.quadraticCurveTo((p.x+p.d.sx)/2+20,(p.y+p.d.sy)/2+30,p.x,p.y);ctx.stroke()}ctx.restore();
  // domain borders: ink seam with stitches
  for(const d of DOMAINS){if(d.wall)continue;const b=d.bb;if(b[2]<x0||b[0]>x1||b[3]<y0||b[1]>y1)continue;ctx.lineWidth=8;ctx.strokeStyle=INK;ctx.stroke(d.path);ctx.lineWidth=2.4;ctx.setLineDash([12,9]);ctx.strokeStyle='#fff7e0';ctx.stroke(d.path);ctx.setLineDash([])}
}
function wall(ctx,x0,x1,y0,y1){if(y1<2350||y0>2680)return;const S=BY.shield.pal;
  ctx.lineJoin='round';ctx.strokeStyle=INK;
  for(let i=0;i<WALL.length-4;i+=4){const[x,y]=WALL[i],[u,v]=WALL[i+4];if(u<x0-80||x>x1+80||u-x>60)continue;const T=54,k=i/4;
    ctx.fillStyle='rgba(27,20,32,.4)';ctx.beginPath();ctx.moveTo(x,y+26);ctx.lineTo(u,v+26);ctx.lineTo(u,v+52);ctx.lineTo(x,y+52);ctx.fill();
    ctx.fillStyle=k%2?S.c:mix(S.c,'#ffffff',.14);ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(x,y+28);ctx.lineTo(x,y-T);ctx.lineTo(u,v-T);ctx.lineTo(u,v+28);ctx.closePath();ctx.fill();ctx.stroke();
    ctx.lineWidth=1.6;for(let r=1;r<4;r++){const q=-T+r*20;ctx.beginPath();ctx.moveTo(x,y+q);ctx.lineTo(u,v+q);const m=(r+k)%2?.3:.7;ctx.moveTo(x+(u-x)*m,y+(v-y)*m+q);ctx.lineTo(x+(u-x)*m,y+(v-y)*m+q-20);ctx.stroke()}
    ctx.fillStyle=S.l;ctx.lineWidth=3;ctx.fillRect(x+4,y-T-14,15,15);ctx.strokeRect(x+4,y-T-14,15,15);ctx.fillRect(x+24,y-T-14,14,15);ctx.strokeRect(x+24,y-T-14,14,15);
    if(k%9===4){ctx.fillStyle=S.d;ctx.fillRect(x-4,y-T-46,46,T+78);ctx.strokeRect(x-4,y-T-46,46,T+78);ctx.fillStyle=S.k;ctx.beginPath();ctx.moveTo(x-10,y-T-46);ctx.lineTo(x+19,y-T-84);ctx.lineTo(x+48,y-T-46);ctx.closePath();ctx.fill();ctx.stroke();ctx.fillStyle='#ffe14a';ctx.fillRect(x+13,y-T-30,12,18);ctx.strokeRect(x+13,y-T-30,12,18)}}
}
function paintWorld(ctx,x0,y0,x1,y1,z){
  ground(ctx,x0,y0,x1,y1,z);let walled=false;
  for(const q of PROPS){if(!walled&&q.y>2540){wall(ctx,x0,x1,y0,y1);walled=true}const m=q.lm?250:70;if(q.y+30<y0||q.y-m>y1||q.x+m<x0||q.x-m>x1)continue;prop(ctx,q)}
}
function makeTile(z,i,j){const c=document.createElement('canvas');c.width=c.height=TS;const x=c.getContext('2d'),s=LV[z],w=TS/s;x.setTransform(s,0,0,s,-i*TS,-j*TS);paintWorld(x,i*w,j*w,(i+1)*w,(j+1)*w,z);return c}
const tile=(z,i,j)=>tiles.get(z+'/'+i+'/'+j);
