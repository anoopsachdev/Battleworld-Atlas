// World generation: seeded, so the planet is identical on every visit.
const W=4860,H=3320,CELL=10,GW=W/CELL,GH=H/CELL;
const hash=(a,b,c=0)=>{let h=(a*374761393+b*668265263+c*2147483647)|0;h=Math.imul(h^(h>>>13),1274126177);h^=h>>>16;return (h>>>0)/4294967296};
function noise(x,y,s=0){const i=Math.floor(x),j=Math.floor(y),u=x-i,v=y-j,f=t=>t*t*(3-2*t),a=f(u),b=f(v);
  return (hash(i,j,s)*(1-a)+hash(i+1,j,s)*a)*(1-b)+(hash(i,j+1,s)*(1-a)+hash(i+1,j+1,s)*a)*b}
const fbm=(x,y,s=0)=>noise(x,y,s)*.55+noise(x*2.1,y*2.1,s+7)*.3+noise(x*4.3,y*4.3,s+13)*.15;
const wallY=x=>2510+Math.sin(x/330)*34+Math.sin(x/120)*10;
const BY={};DOMAINS.forEach((d,i)=>{BY[d.id]=d;d.i=i});
const own=new Int8Array(GW*GH).fill(-1);
(function build(){
  const main=DOMAINS.filter(d=>!d.isle&&!d.wall),isles=DOMAINS.filter(d=>d.isle);
  for(let j=0;j<GH;j++)for(let i=0;i<GW;i++){
    const x=i*CELL+5,y=j*CELL+5,n=fbm(x/260,y/260)-.5,m=fbm(x/90,y/90,31)-.5;let o=-1;
    for(const d of isles)if(Math.hypot(x-d.x,(y-d.y)*1.15)<d.isle*(1+n*.9+m*.35))o=d.i;
    if(o<0){
      const south=y>wallY(x);
      const e=south?Math.pow(Math.abs(x-2430)/1720,3)+Math.pow(Math.abs(y-2660)/440,3):Math.pow(Math.abs(x-2430)/2130,3.2)+Math.pow(Math.abs(y-1460)/1330,3.2);
      let land=e+n*1.1+m*.35<.93;
      if(Math.abs(y-wallY(x))<70&&x>880&&x<3960)land=true;
      if(land){
        const wx=x+(fbm(x/210,y/210,51)-.5)*250+(noise(x/45,y/45,3)-.5)*46,wy=y+(fbm(x/210,y/210,77)-.5)*250+(noise(x/45,y/45,4)-.5)*46;
        let b=1e9;for(const d of main){if(!!d.south!==south)continue;const q=Math.hypot(wx-d.x,wy-d.y)/d.w;if(q<b){b=q;o=d.i}}
      }
    }
    own[j*GW+i]=o;
  }
  // drop specks: keep only cells connected to each domain's biggest piece, or give them to a neighbour
  const seen=new Uint8Array(GW*GH),best={};const comps=[];
  for(let k=0;k<own.length;k++){if(seen[k])continue;const o=own[k],st=[k],c=[];seen[k]=1;
    while(st.length){const q=st.pop();c.push(q);const qi=q%GW;for(const r of[qi?q-1:-1,qi<GW-1?q+1:-1,q-GW,q+GW])if(r>=0&&r<own.length&&!seen[r]&&own[r]===o){seen[r]=1;st.push(r)}}
    comps.push([o,c]);if(o>=0&&(!best[o]||best[o].length<c.length))best[o]=c}
  for(const[o,c]of comps){if(c===best[o]||(o<0&&c.length>60))continue;
    if(o>=0&&c.length>40&&!c.some(k=>[1,-1,GW,-GW].some(t=>own[k+t]>=0&&own[k+t]!==o)))continue; // a real islet
    let to=-1;for(const k of c){for(const t of[1,-1,GW,-GW]){const z=own[k+t];if(z!==undefined&&z!==o&&z>=0)to=z}}for(const k of c)own[k]=to}
})();
const ownerAt=(x,y)=>x<0||y<0||x>=W||y>=H?-1:own[Math.floor(y/CELL)*GW+Math.floor(x/CELL)];
// Trace smooth outlines. Neighbours share edge midpoints, so borders match exactly.
function trace(test){
  const next=new Map(),at=(i,j)=>i>=0&&j>=0&&i<GW&&j<GH&&test(own[j*GW+i]),add=(a,b,c,d)=>{const k=a+b*1000;(next.get(k)||next.set(k,[]).get(k)).push([c,d])};
  for(let j=0;j<GH;j++)for(let i=0;i<GW;i++){if(!at(i,j))continue;
    if(!at(i,j-1))add(i,j,i+1,j);if(!at(i+1,j))add(i+1,j,i+1,j+1);if(!at(i,j+1))add(i+1,j+1,i,j+1);if(!at(i-1,j))add(i,j+1,i,j)}
  const p=new Path2D();let bb=[1e9,1e9,-1e9,-1e9];
  for(const[k,l]of next)while(l.length){
    let a=[k%1000,Math.floor(k/1000)],pts=[],cur=a;
    for(;;){const q=next.get(cur[0]+cur[1]*1000);if(!q||!q.length)break;const n=q.pop();pts.push([(cur[0]+n[0])*CELL/2,(cur[1]+n[1])*CELL/2]);cur=n}
    if(pts.length<4)continue;
    pts.forEach((q,i)=>{const r=pts[(i+1)%pts.length],mx=(q[0]+r[0])/2,my=(q[1]+r[1])/2;if(!i)p.moveTo(mx,my);else p.quadraticCurveTo(q[0],q[1],mx,my);
      bb=[Math.min(bb[0],q[0]),Math.min(bb[1],q[1]),Math.max(bb[2],q[0]),Math.max(bb[3],q[1])]});
    p.quadraticCurveTo(pts[0][0],pts[0][1],(pts[0][0]+pts[1][0])/2,(pts[0][1]+pts[1][1])/2);p.closePath()}
  return{p,bb};
}
const LAND=trace(o=>o>=0).p;
for(const d of DOMAINS){if(d.wall)continue;const t=trace(o=>o===d.i);d.path=t.p;d.bb=t.bb}
// The wall runs along the seam between north and south.
const WALL=[];for(let x=700;x<=4150;x+=10)if(ownerAt(x,wallY(x)-40)>=0||ownerAt(x,wallY(x)+40)>=0)WALL.push([x,wallY(x)]);
BY.shield.path=new Path2D();WALL.forEach(([x,y],i)=>BY.shield.path[i?'lineTo':'moveTo'](x,y-34));[...WALL].reverse().forEach(([x,y])=>BY.shield.path.lineTo(x,y+30));BY.shield.path.closePath();
BY.shield.bb=[WALL[0][0],2400,WALL.at(-1)[0],2600];
// Snap seats and places onto their own ground.
function snap(d,x,y,m=50){if(d.wall)return[x,y];const ok=(a,b)=>[[0,0],[m,0],[-m,0],[0,m],[0,-m]].every(t=>ownerAt(a+t[0],b+t[1])===d.i);
  for(let r=0;r<700;r+=14)for(let a=0;a<16;a++){const u=x+Math.cos(a*.3927)*r,v=y+Math.sin(a*.3927)*r;if(ok(u,v))return[u,v]}return m>12?snap(d,x,y,m-15):[x,y]}
const PLACES=[];
for(const d of DOMAINS){[d.sx,d.sy]=snap(d,d.x,d.y,80);d.places.forEach(([name,dx,dy,note,sp],i)=>{const[x,y]=snap(d,d.sx+dx,d.sy+dy,28);PLACES.push({id:d.id+'-'+i,name,note,sp,d,x,y})})}
// Rivers
const RIVERS=[[[2860,760],[2990,1200],[3080,1500],[3060,1760],[3130,2060],[3010,2330]],[[3600,420],[3560,600],[3680,780],[3520,980],[3500,1300],[3470,1560],[3500,1800],[3480,2150],[3620,2330]],[[1500,650],[1530,880],[1420,1120],[1270,1300],[1260,1560],[960,1960],[700,2050]],[[2160,720],[2060,1010],[2120,1230],[2160,1500],[2210,1760],[2230,2050],[2200,2300],[2230,2440]],[[3880,960],[3960,1200],[3930,1480],[3900,1800],[4300,1950],[4560,2000]]].map(pts=>{const p=new Path2D();p.moveTo(...pts[0]);for(let i=1;i<pts.length-1;i++)p.quadraticCurveTo(...pts[i],(pts[i][0]+pts[i+1][0])/2,(pts[i][1]+pts[i+1][1])/2);p.lineTo(...pts.at(-1));p.pts=pts;return p});
// Scenery: jittered grid, clustered by noise so forests and towns form patches.
const PROPS=[];
function nearSeat(x,y,d){return Math.hypot((x-d.sx),(y-d.sy+30)*1.25)<128||PLACES.some(p=>p.d===d&&Math.hypot(x-p.x,y-p.y)<34)}
for(let j=0;j<H/42;j++)for(let i=0;i<W/46;i++){
  const x=(i+.5+(hash(i,j,1)-.5)*.8+(j%2)*.5)*46,y=(j+.5+(hash(i,j,2)-.5)*.8)*42,o=ownerAt(x,y);if(o<0)continue;const d=DOMAINS[o];
  if([[-24,0],[24,0],[0,-26],[0,16]].some(t=>ownerAt(x+t[0],y+t[1])!==o)||Math.abs(y-wallY(x))<75&&x>800&&x<4050&&!d.isle||nearSeat(x,y,d))continue;
  const n=Math.min(.999,Math.max(0,(noise(x/150,y/150,o+90)-.12)*1.3));if(hash(i,j,5)<.13)continue;
  PROPS.push({k:d.g[Math.floor(n*d.g.length)],x,y,s:20+hash(i,j,3)*11,d,r:hash(i,j,4)});
}
for(const d of DOMAINS)if(d.lm)PROPS.push({lm:d.lm,x:d.sx,y:d.sy+40,s:62,d,r:.5});
PROPS.sort((a,b)=>a.y-b.y);
