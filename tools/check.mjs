// Data check: node tools/check.mjs
import fs from 'node:fs';
const src=['domains','people','story','films','roles','banners','cast'].map(f=>fs.readFileSync(new URL('../js/data/'+f+'.js',import.meta.url),'utf8')).join('\n');
const art=fs.readFileSync(new URL('../js/art.js',import.meta.url),'utf8');
const d=new Function(src+';return{DOMAINS,PEOPLE,STORY,FILMS,FILM_PLACES,STATUS,CAST,FACE,KIN,REELS,SOURCES,BANNER,NERD,ROLE,AFTER,MEET,KNOWN,ALIAS,GROUPS,NEXT,UNPLACED}')();
const e=[],D=new Set(d.DOMAINS.map(x=>x.id)),P=new Set(d.PEOPLE.map(x=>x.id)),C=new Set(d.CAST.map(x=>x.id)),need=(c,m)=>c||e.push(m);
need(D.size===41,'expected 41 domains, got '+D.size);need(P.size===d.PEOPLE.length,'duplicate person');
for(const p of d.PEOPLE){need(D.has(p.at),p.id+': unknown domain');const o=d.ROLE[p.id];need(o?.length===4&&o[0]&&o[3],p.id+': no story');for(const q in o?.[2])need(P.has(q)&&q!==p.id,p.id+': unknown tie '+q);need(d.BANNER[p.id]?.length===5,p.id+': no banner')}
const looks=[...fs.readFileSync(new URL('../js/faces.js',import.meta.url),'utf8').matchAll(/^(\w+)\(\)\{/gm)].map(m=>m[1]);for(const k of looks)need(d.BANNER[k],'portrait without banner '+k);need(new Set(looks).size===looks.length,'duplicate portrait');
const drawn=[...fs.readFileSync(new URL('../js/faces.js',import.meta.url),'utf8').split('const DRAWN=')[1].matchAll(/^(\w+):\[\[/gm)].map(m=>m[1]);for(const k of looks)need(drawn.includes(k),'portrait without a source '+k);for(const k of drawn)need(looks.includes(k),'source without portrait '+k);
const sym=Object.entries(d.BANNER).map(([k,b])=>{need(P.has(k)||C.has(k),'banner without person '+k);need(looks.includes(k)||new RegExp('^'+b[0]+'\\(a,b\\)','m').test(art),k+': no portrait or symbol');return b[0]||k});
need(new Set(sym).size===sym.length,'two people share a symbol');
for(const s of d.STORY){need(!s.at||D.has(s.at),s.id+': place');need(art.includes('\n'+s.art+'(w,h)'),s.id+': scene');for(const q of s.who)need(P.has(q),s.id+': '+q)}
const srcs=(a,m)=>need(a?.length&&a.every(k=>d.SOURCES[k]),m+': missing source');
for(const f of d.FILMS)srcs(f.src,f.id);for(const f of d.FILM_PLACES){srcs(f.src,f.id);need(f.box||D.has(f.at),f.id);for(const q of f.see||[])need(D.has(q),f.id+': see '+q);for(const q of f.who)need(C.has(q)||d.FACE[q],f.id+': '+q);need(art.includes('\n'+f.art+'(w,h)'),f.id+': scene')}
for(const[k,l]of Object.entries(d.AFTER)){need(D.has(k)||P.has(k),'film note '+k);need(l.length===2||l.length===3&&C.has(l[2]),'film note shape '+k);srcs(l[1],'film note '+k)}
for(const q of[...d.KNOWN.map(k=>k[1]),...d.GROUPS.flatMap(g=>g[2]),...d.NEXT.map(n=>n[2])])need(P.has(q),'list: '+q);
for(const k in d.ALIAS)need(P.has(k)||C.has(k),'other name for '+k);
for(const k of d.KNOWN)need((!k[2]||d.BANNER[k[2]]&&k[3])&&(!k[4]||C.has(k[4])),'known face '+k[0]);
const placed=d.FILM_PLACES.flatMap(f=>f.who);need(new Set(placed).size===placed.length,'someone is in two film places');
for(const c of d.CAST){need(!P.has(c.id),c.id+': already has a comics card');need(d.STATUS[c.status]&&c.now,c.id+': status');srcs(c.src,c.id);need(placed.includes(c.id),c.id+': not on the map');for(const q of c.see)need(P.has(q)||D.has(q),c.id+': '+q)}
for(const k in d.FACE){need(P.has(k)&&d.STATUS[d.FACE[k][2]],k+': face');need(placed.includes(k),k+': not on the map')}
for(const p of d.KIN)need(p.length===2&&p[0]!==p[1]&&p.every(q=>placed.includes(q)),'film pair '+p);
for(const s of d.REELS){need(d.STORY[s.comic],s.id+': chapter');need(art.includes('\n'+s.art+'(w,h)'),s.id+': scene');for(const q of s.who)need(C.has(q)||d.FACE[q],s.id+': '+q)}
for(const[n,t,k]of d.UNPLACED){const[v,a]=k.split(':');need(t&&(v==='person'?P:D).has(a),'not placed: '+n)}
for(const[k,l]of Object.entries(d.MEET)){need(D.has(k),'who you meet '+k);for(const q in l)need(P.has(q)&&l[q],k+': meets unknown '+q);for(const p of d.PEOPLE)need(p.at!==k||l[p.id],k+': no line for '+p.id)}
for(const k in d.NERD)need(D.has(k),'nerd '+k);
console.log(e.length?e.join('\n'):`All good: ${D.size} domains, ${P.size} people, ${sym.length} unique banners, ${Object.keys(d.AFTER).length} film notes, ${placed.length} film faces, ${d.REELS.length} film scenes`);process.exit(e.length?1:0);
