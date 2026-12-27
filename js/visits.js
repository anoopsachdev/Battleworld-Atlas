// Anonymous visit counts (Umami). No cookies, no names. It starts after the map is ready, and only on the live site.
// This ID only says which site is counted. It isn't a password. Empty it to switch counting off.
const VISITS_ID='8585dec7-39de-44cd-b083-35d4140209cf';
if(VISITS_ID&&location.hostname==='battleworld-map.vercel.app')(()=>{
const queue=[],once=new Set(),$=i=>document.getElementById(i);
const note=(name,data,key=name)=>{if(once.has(key))return;once.add(key);window.umami?umami.track(name,data):queue.push([name,data])};
// Turn /#doomstadt into /place/doomstadt, so the page list reads like a list of cards
const page=h=>!h?'/map':DOMAINS.some(d=>d.id===h)?'/place/'+h:h.startsWith('who-')?'/character/'+h.slice(4):h.startsWith('story-')?'/story/'+(STORY.findIndex(s=>'story-'+s.id===h)+1)+'-'+h.slice(6):h.startsWith('film-')||h.startsWith('f-')?'/film/'+h.replace(/^f(ilm)?-/,''):'/'+h;
window.visitPage=(type,p)=>{try{const u=new URL(p.url,location.origin);p.url=page(decodeURIComponent(u.hash.slice(1)))+u.search}catch{}return p};
// 1. The first thing someone taps
const label=e=>{const t=e.target,b=t.closest('button,a');if(t.closest('#hint'))return'';if(t.id==='map')return'the map';if(t.id==='mini')return'minimap';if(t.id==='q')return'search box';if(!b||b.id==='close')return b?'closed the card':'';const where=b.closest('#body,#turn')?location.hash.slice(1)||'card':b.closest('nav')?'menu':b.closest('#lens')?'map view':'';return(where?where+': ':'')+((b.querySelector('b')||b).textContent.trim()||b.getAttribute('aria-label')||'').slice(0,40)};
const first=e=>{const l=label(e);if(l){note('first tap',{on:l});removeEventListener('click',first,true)}};
addEventListener('click',first,true);
// 2. Did they read Start here and each chapter to the end?
$('body').addEventListener('scroll',()=>{const b=$('body'),h=location.hash.slice(1);if((h==='start'||h.startsWith('story-'))&&b.scrollTop+b.clientHeight>b.scrollHeight-80)note('read to the end',{card:page(h).slice(1)},'read '+h)},{passive:true});
// 3. Did they explore the map? 4. MCU notes. 5. Map views. 6. The feedback form
const moved=()=>note('explored the map');$('map').addEventListener('wheel',moved,{passive:true});$('map').addEventListener('pointermove',e=>{if(e.buttons)moved()},{passive:true});$('in').addEventListener('click',moved);
addEventListener('click',e=>{const t=e.target;if(t.closest('[data-film="1"]'))note('turned on MCU notes');const l=t.closest('[data-l]');if(l)note('map view',{view:l.textContent},'view '+l.dataset.l);if(t.closest('#tip [data-form]'))note('opened feedback form');
 // 7. Search: which result they picked
 const r=t.closest('[data-h]');if(r)note('search',{picked:(r.querySelector('b')||r).textContent},'pick '+r.dataset.h)},true);
// 8. Search: what they looked for and didn't find, so it can be added. Skips anything that looks personal
let wait;$('q').addEventListener('input',()=>{clearTimeout(wait);wait=setTimeout(()=>{const q=$('q').value.trim().toLowerCase();if(q.length>2&&q.length<31&&!/@|\d{5}|https?:/.test(q)&&!$('hits').hidden&&!$('hits').querySelector('[data-h]'))note('search found nothing',{typed:q},'none '+q)},1500)});
const load=()=>{const s=document.createElement('script');s.async=true;s.dataset.optional='';s.dataset.websiteId=VISITS_ID;s.dataset.beforeSend='visitPage';s.dataset.domains=location.hostname;s.src='https://cloud.umami.is/script.js';s.onload=()=>queue.splice(0).forEach(q=>window.umami?.track(...q));document.head.appendChild(s)};
const soon=()=>setTimeout(()=>window.requestIdleCallback?requestIdleCallback(load,{timeout:3000}):load(),1500);
document.readyState==='complete'?soon():addEventListener('load',soon);
})();
