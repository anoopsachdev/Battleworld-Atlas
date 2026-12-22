// Data check: node tools/check.mjs
import fs from 'node:fs';
const src=['domains','people','story','films','banners'].map(f=>fs.readFileSync(new URL('../js/data/'+f+'.js',import.meta.url),'utf8')).join('\n');
const art=fs.readFileSync(new URL('../js/art.js',import.meta.url),'utf8');
const d=new Function(src+';return{DOMAINS,PEOPLE,STORY,FILMS,FILM_PLACES,LINK,ROSTER,STATUS,SOURCES,BANNER,NERD}')();
const e=[],D=new Set(d.DOMAINS.map(x=>x.id)),P=new Set(d.PEOPLE.map(x=>x.id)),need=(c,m)=>c||e.push(m);
need(D.size===41,'expected 41 domains, got '+D.size);need(P.size===d.PEOPLE.length,'duplicate person');
for(const p of d.PEOPLE){need(D.has(p.at),p.id+': unknown domain');for(const q of[...p.ally,...p.foe])need(P.has(q),p.id+': unknown tie '+q);need(d.BANNER[p.id]?.length===5,p.id+': no banner')}
const sym=Object.entries(d.BANNER).map(([k,b])=>{need(P.has(k),'banner without person '+k);need(new RegExp('^'+b[0]+'\\(a,b\\)','m').test(art),k+': symbol not drawn');return b[0]});
need(new Set(sym).size===sym.length,'two people share a symbol');
for(const s of d.STORY){need(!s.at||D.has(s.at),s.id+': place');need(art.includes('\n'+s.art+'(w,h)'),s.id+': scene');for(const q of s.who)need(P.has(q),s.id+': '+q)}
const srcs=(a,m)=>need(a?.length&&a.every(k=>d.SOURCES[k]),m+': missing source');
for(const f of d.FILMS)srcs(f.src,f.id);for(const f of d.FILM_PLACES){srcs(f.src,f.id);need(D.has(f.at),f.id);need(art.includes('\n'+f.art+'(w,h)'),f.id+': scene')}
for(const[k,l]of Object.entries(d.LINK)){need(D.has(k)||P.has(k),'link '+k);need(l.length===4,'link shape '+k);srcs(l[3],'link '+k)}
for(const r of d.ROSTER)need(d.STATUS[r[2]],r[0]+': status');for(const k in d.NERD)need(D.has(k),'nerd '+k);
console.log(e.length?e.join('\n'):`All good: ${D.size} domains, ${P.size} people, ${sym.length} unique banners, ${Object.keys(d.LINK).length} comics-and-film notes`);process.exit(e.length?1:0);
