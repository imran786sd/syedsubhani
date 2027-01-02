const fs=require('fs'),path=require('path');
const root=path.join(__dirname,'..'),dir=__dirname;
const data=JSON.parse(fs.readFileSync(path.join(dir,'data.json'),'utf8'));
const queue=JSON.parse(fs.readFileSync(path.join(dir,'queue.json'),'utf8'));
const seen=new Set(data.map(x=>x.q.toLowerCase())),slugs=new Set(data.map(x=>x.slug));
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const slugify=(cat,q)=>cat.toLowerCase()+'-'+q.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,80);
let added=[];
for(const item of queue){if(added.length>=10)break;if(seen.has(item.q.toLowerCase()))continue;let slug=slugify(item.cat,item.q);if(slugs.has(slug))continue;
 const rec={...item,slug};data.push(rec);seen.add(item.q.toLowerCase());slugs.add(slug);added.push(rec);
 const steps=item.a.split('|').map(s=>`<li>${esc(s.trim())}</li>`).join('');
 const schema=JSON.stringify({"@context":"https://schema.org","@type":"QAPage",mainEntity:{"@type":"Question",name:item.q,acceptedAnswer:{"@type":"Answer",text:item.a.replace(/ \| /g,'. ')}}});
 const page=`<!doctype html><html lang=en><head><meta charset=utf-8><meta name=viewport content='width=device-width,initial-scale=1'><title>${esc(item.q)} | Tech Help</title><meta name=description content='${esc(item.a.slice(0,150))}'><link rel=canonical href='https://syedsubhani.in/tech-help/q/${slug}/'><script type='application/ld+json'>${schema}</script><style>body{font-family:system-ui;margin:0;background:#070707;color:#f5f5f5}a{color:#8ab4ff}.wrap{max-width:900px;margin:auto;padding:24px}.card{background:#161616;border:1px solid #2a2a2a;border-radius:18px;padding:20px}li{margin:10px 0;line-height:1.55}</style></head><body><main class=wrap><a href='../../'>← Tech Help Q&A</a><article class=card><p>${esc(item.cat)} · ✓ Solved</p><h1>${esc(item.q)}</h1><h2>Resolution steps</h2><ol>${steps}</ol></article></main></body></html>`;
 const d=path.join(dir,'q',slug);fs.mkdirSync(d,{recursive:true});fs.writeFileSync(path.join(d,'index.html'),page);}
if(!added.length){console.log('Queue exhausted');process.exit(0)}
fs.writeFileSync(path.join(dir,'data.json'),JSON.stringify(data));
let sm=fs.readFileSync(path.join(root,'sitemap.xml'),'utf8');
const add=added.filter(x=>!sm.includes('/tech-help/q/'+x.slug+'/')).map(x=>`<url><loc>https://syedsubhani.in/tech-help/q/${x.slug}/</loc></url>`).join('');
fs.writeFileSync(path.join(root,'sitemap.xml'),sm.replace('</urlset>',add+'</urlset>'));
fs.writeFileSync(path.join(dir,'state.json'),JSON.stringify({total:data.length,lastRun:new Date().toISOString(),added:added.map(x=>x.slug)},null,2));
console.log('Added',added.length,'total',data.length);
