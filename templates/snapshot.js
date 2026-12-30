/* Rich deterministic snapshot renderer: a screenshot-like SVG of the
   website each template prompt builds. No external images. Cached per id. */
(function(){
"use strict";
const cache=new Map();
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function rng(seed){let a=seed*2654435761>>>0;return()=>{a=(a*1664525+1013904223)>>>0;return a/4294967296}}
const HEADS={Hero:[["Build something","people remember"],["Your product,","beautifully first"],["Launch louder.","Look sharper."]],
Landing:[["Everything you need,","one page"],["Turn visitors into","customers"],["The simple way","to grow"]],
Pricing:[["Simple pricing,","serious value"],["Pick your plan,","start today"],["Start free.","Scale fast."]],
FAQ:[["Questions,","answered"],["Everything","explained"],["Help centre,","zero waiting"]],
Testimonials:[["Loved by","real teams"],["What customers","say"],["Proof, not","promises"]],
Features:[["Powerful","by default"],["Built for","busy teams"],["More done,","less effort"]],
CTA:[["Ready when","you are"],["Start today,","free"],["Join 10,000+","builders"]],
Footer:[["Stay in","the loop"],["Explore","more"],["Company,","connected"]],
Login:[["Welcome","back"],["Sign in to","continue"],["Your workspace","awaits"]],
Dashboard:[["Business","overview"],["Today at","a glance"],["Revenue command","centre"]],
Ecommerce:[["New season","drop"],["Shop the","bestsellers"],["Fresh picks","for you"]],
Portfolio:[["Selected","work"],["Design that","ships"],["Case studies","that convert"]],
Blog:[["Stories &","guides"],["From the","journal"],["Learn something","new"]],
Contact:[["Talk","to us"],["Get in","touch"],["We reply","fast"]],
Gallery:[["Visual","gallery"],["Moments","in frame"],["Look","closer"]],
Stats:[["Numbers that","matter"],["Growth,","measured"],["Results in","public"]],
Team:[["Meet","the team"],["People","behind it"],["Small team,","big output"]],
Newsletter:[["One useful email","a week"],["Join the","newsletter"],["Insights,","no spam"]],
Checkout:[["Checkout,","securely"],["Almost","yours"],["Pay in","seconds"]],
Onboarding:[["Get set up","in minutes"],["Welcome","aboard"],["Three steps","to live"]]};
function pal(t){
 if(t.style==="Minimal")return{bg:"#f6f6f3",panel:"#ffffff",panel2:"#efefea",ink:"#161616",sub:"#66665f",line:"#e2e2da",btn:"#161616",btnInk:"#ffffff",dark:false};
 if(t.style==="Glass")return{bg:"#101828",panel:"rgba(255,255,255,.13)",panel2:"rgba(255,255,255,.08)",ink:"#ffffff",sub:"#c7d2e0",line:"rgba(255,255,255,.28)",btn:"#ffffff",btnInk:"#101828",dark:true};
 if(t.style==="Neon")return{bg:"#050510",panel:"#0d0d22",panel2:"#12122e",ink:"#ffffff",sub:"#a5b4fc",line:t.c1,btn:t.c1,btnInk:"#ffffff",dark:true};
 if(t.style==="Studio")return{bg:"#111111",panel:"#1c1c1c",panel2:"#242424",ink:"#f5f5f5",sub:"#a3a3a3",line:"#333333",btn:"#ffffff",btnInk:"#111111",dark:true};
 return{bg:"#0b0b14",panel:"#171724",panel2:"#1f1f30",ink:"#ffffff",sub:"#b8b8c8",line:"#ffffff2a",btn:"#ffffff",btnInk:"#111111",dark:true};
}
function txt(x,y,s,size,fill,weight,anchor,ls){
 return `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" font-weight="${weight||600}" text-anchor="${anchor||"start"}" ${ls?`letter-spacing="${ls}"`:""} font-family="Inter,system-ui,sans-serif">${esc(s)}</text>`;
}
function rr(x,y,w,h,r,fill,stroke,op){
 return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" ${stroke?`stroke="${stroke}" stroke-width="1"`:""} ${op?`opacity="${op}"`:""}/>`;
}
function pill(x,y,w,label,p,fill,ink){
 return rr(x,y,w,34,17,fill||p.btn)+txt(x+w/2,y+22,label,13,ink||p.btnInk,800,"middle");
}
function headline(t,x,y,p,align,size){
 const h=(HEADS[t.cat]||HEADS.Hero)[t.id%3];
 const a=align==="middle"?"middle":"start";
 return txt(x,y,h[0],size||40,p.ink,850,a,"-1")+txt(x,y+(size||40)*1.04,h[1],size||40,t.c1,850,a,"-1");
}
function visual(t,x,y,w,h,p,r){
 const icons={Hero:"🚀",Landing:"🌐",Dashboard:"📊",Ecommerce:"🛍️",Portfolio:"🎨",Login:"🔐",Gallery:"🖼️",Team:"👥",Blog:"📰",Contact:"💬"};
 let shapes="";
 for(let i=0;i<7;i++){const cx=x+20+r()*(w-40),cy=y+18+r()*(h-36),rad=8+r()*30;
  shapes+=`<circle cx="${cx.toFixed(0)}" cy="${cy.toFixed(0)}" r="${rad.toFixed(0)}" fill="#ffffff" opacity="${(.08+r()*.16).toFixed(2)}"/>`;}
 const tilt=t.anim==="Tilt"?` transform="rotate(-3 ${x+w/2} ${y+h/2})"`:"";
 return `<g${tilt}>${rr(x,y,w,h,20,"url(#g)")}${shapes}
 <circle cx="${x+w/2}" cy="${y+h/2-8}" r="${Math.min(w,h)*.27}" fill="#ffffff" opacity=".92"/>
 ${txt(x+w/2,y+h/2+16,icons[t.cat]||"✨",52,"#111",700,"middle")}
 ${rr(x+18,y+h-46,w-36,30,15,"rgba(0,0,0,.45)")}${txt(x+w/2,y+h-26,t.style+" · "+t.anim+" motion",12,"#fff",800,"middle")}
 </g>`;
}
function bars(x,y,w,h,t,r){
 let s="",n=7,bw=w/n;
 for(let i=0;i<n;i++){const bh=h*(.35+r()*.6);
  s+=rr(x+i*bw+4,y+h-bh,bw-8,bh,5,i%2?t.c2:t.c1);}
 return s;
}
function card(x,y,w,h,p){return rr(x,y,w,h,16,p.panel,p.line)}
function body(t,x,y,w,p,r){
 const cx=x+w/2, center=(t.layout==="Centered");
 const ax=center?cx:x, anchor=center?"middle":"start";
 const H=(yy,size)=>headline(t,ax,yy,p,anchor,size);
 const sub=(yy,s)=>txt(ax,yy,s,15,p.sub,500,anchor);
 switch(t.cat){
 case "Pricing":{const base=299+(t.id%5)*100;
  let s=H(y+34,34)+sub(y+112,"Monthly · Yearly −20% · Cancel anytime");
  [["Starter","₹0","3 projects","Community"],["Pro","₹"+base,"Unlimited","Priority support"],["Team","₹"+(base*2),"10 seats","Admin controls"]].forEach((c,i)=>{
   const cw=(w-24)/3,xx=x+i*(cw+12),hot=i===1;
   s+=rr(xx,y+132,cw,178,18,hot?p.panel2:p.panel,hot?t.c1:p.line);
   if(hot)s+=rr(xx+cw/2-42,y+120,84,24,12,t.c1)+txt(xx+cw/2,y+136,"POPULAR",10,"#fff",900,"middle");
   s+=txt(xx+18,y+168,c[0],16,p.ink,800)+txt(xx+18,y+208,c[1],32,p.ink,900)+txt(xx+18,y+228,"per month",12,p.sub,600)
     +txt(xx+18,y+256,"✓ "+c[2],13,p.sub,600)+txt(xx+18,y+278,"✓ "+c[3],13,p.sub,600)
     +pill(xx+18,y+292,cw-36,"Choose plan",p,hot?t.c1:p.btn,hot?"#fff":p.btnInk);});
  return s;}
 case "Dashboard":{let s=H(y+32,32);
  [["₹"+(12480+t.id*37).toLocaleString("en-IN"),"Revenue","+18%"],["38","Bookings","Today"],["92%","On track","This week"]].forEach((c,i)=>{
   const cw=(w-24)/3,xx=x+i*(cw+12);
   s+=card(xx,y+96,cw,86,p)+txt(xx+16,y+132,c[0],25,p.ink,900)+txt(xx+16,y+156,c[1],13,p.sub,700)+txt(xx+cw-14,y+132,c[2],12,"#4ade80",800,"end");});
  s+=card(x,y+196,w,118,p)+txt(x+16,y+224,"Weekly revenue",14,p.ink,800)+bars(x+16,y+232,w-32,66,t,r);
  return s;}
 case "Ecommerce":{let s=H(y+34,34)+sub(y+112,"Free delivery over ₹999 · Easy returns");
  [["👟","Running shoes","₹1,499","−40%"],["🎧","Wireless audio","₹2,999","−25%"],["⌚","Smart watch","₹3,499","−30%"]].forEach((c,i)=>{
   const cw=(w-24)/3,xx=x+i*(cw+12);
   s+=card(xx,y+132,cw,180,p)+rr(xx+12,y+144,cw-24,82,14,i%2?t.c2:t.c1)+txt(xx+cw/2,y+200,c[0],44,"#fff",700,"middle")
     +txt(xx+14,y+252,c[1],14,p.ink,800)+txt(xx+14,y+276,c[2],16,p.ink,900)+txt(xx+cw-14,y+276,c[3],13,"#4ade80",900,"end")
     +pill(xx+14,y+286,cw-28,"Add to cart",p);});
  return s;}
 case "FAQ":{let s=H(y+34,34);
  [["How do I get started?","Pick a template, edit the text, publish in minutes."],["Can I use it commercially?",""],["Do I get updates?",""],["Is support included?",""]].forEach((c,i)=>{
   const yy=y+104+i*58;
   s+=card(x,yy,w,i===0?74:48,p)+txt(x+18,yy+30,c[0],16,p.ink,800)
     +(c[1]?txt(x+18,yy+54,c[1],13,p.sub,500):"")
     +`<circle cx="${x+w-28}" cy="${yy+24}" r="14" fill="${t.c1}"/>`+txt(x+w-28,yy+29,i===0?"−":"+",16,"#fff",900,"middle");});
  return s;}
 case "Testimonials":{let s=H(y+34,34);
  [["Priya","Salon owner","Bookings doubled in a month."],["Arjun","Gym founder","Clean, fast, zero fuss."],["Meera","Creator","My page finally looks pro."]].forEach((c,i)=>{
   const cw=(w-24)/3,xx=x+i*(cw+12);
   s+=card(xx,y+104,cw,190,p)+txt(xx+16,y+140,"★★★★★",16,"#fbbf24",900)
     +txt(xx+16,y+176,"“"+c[2].split(" ").slice(0,3).join(" "),15,p.ink,700)
     +txt(xx+16,y+198,c[2].split(" ").slice(3).join(" ")+"”",15,p.ink,700)
     +`<circle cx="${xx+32}" cy="${y+248}" r="17" fill="url(#g)"/>`+txt(xx+32,y+254,c[0][0],15,"#fff",900,"middle")
     +txt(xx+58,y+244,c[0],14,p.ink,800)+txt(xx+58,y+263,c[1],12,p.sub,600);});
  return s;}
 case "Features":{let s=H(y+34,34);
  [["⚡","Fast","Loads instantly"],["🔒","Secure","Sign-in first"],["📱","Mobile","Perfect on phones"],["🎨","Themes","8 colour styles"],["📊","Reports","CSV exports"],["💬","WhatsApp","One-tap chat"]].forEach((c,i)=>{
   const cw=(w-24)/3,xx=x+(i%3)*(cw+12),yy=y+104+Math.floor(i/3)*112;
   s+=card(xx,yy,cw,98,p)+txt(xx+16,yy+38,c[0],24,p.ink,700)+txt(xx+16,yy+66,c[1],16,p.ink,850)+txt(xx+16,yy+86,c[2],12,p.sub,600);});
  return s;}
 case "Login":{const fw=Math.min(360,w),fx=cx-fw/2;
  return txt(cx,y+40,"Welcome back",36,p.ink,850,"middle")+txt(cx,y+68,"Sign in to your workspace",15,p.sub,500,"middle")
   +card(fx,y+92,fw,228,p)
   +txt(fx+22,y+126,"Email",12,p.sub,800)+rr(fx+22,y+136,fw-44,44,12,p.panel2,p.line)+txt(fx+38,y+164,"you@email.com",14,p.sub,500)
   +txt(fx+22,y+208,"Password",12,p.sub,800)+rr(fx+22,y+218,fw-44,44,12,p.panel2,p.line)+txt(fx+38,y+246,"••••••••••",14,p.sub,500)
   +pill(fx+22,y+276,fw-44,"Sign in →",p)
   +txt(cx,y+352,"Continue with Google · Forgot password?",13,p.sub,600,"middle");}
 case "Checkout":{const lw=w*.54,rw=w-lw-16;
  let s=H(y+32,32)+card(x,y+92,lw,222,p)+txt(x+18,y+126,"Your cart",17,p.ink,850);
  [["Template Pro","₹100"],["Dashboard","₹499"]].forEach((c,i)=>{const yy=y+146+i*64;
   s+=rr(x+18,yy,lw-36,52,13,p.panel2,p.line)+txt(x+42,yy+33,"🛍️",20,p.ink,700,"middle")+txt(x+66,yy+33,c[0],14,p.ink,800)+txt(x+lw-34,yy+33,c[1],14,p.ink,900,"end");});
  s+=txt(x+18,y+292,"Total",16,p.ink,850)+txt(x+lw-18,y+292,"₹599",18,p.ink,900,"end");
  const rx=x+lw+16;
  s+=card(rx,y+92,rw,222,p)+txt(rx+18,y+126,"Payment",17,p.ink,850)
   +rr(rx+18,y+142,rw-36,46,12,p.panel2,p.line)+txt(rx+34,y+171,"💳  Card / UPI",14,p.sub,600)
   +rr(rx+18,y+200,rw-36,46,12,p.panel2,p.line)+txt(rx+34,y+229,"Name on card",14,p.sub,600)
   +pill(rx+18,y+262,rw-36,"Pay securely →",p);
  return s;}
 case "Onboarding":{let s=H(y+34,34);
  for(let i=0;i<3;i++)s+=rr(x+i*((w-16)/3+8),y+104,(w-16)/3,8,4,i<2?t.c1:p.line);
  [["✓","Create account","Done"],["✓","Pick your style","Done"],["3","Publish your page","Next"]].forEach((c,i)=>{
   const yy=y+136+i*66;
   s+=card(x,yy,w,54,p)+`<circle cx="${x+34}" cy="${yy+27}" r="17" fill="url(#g)"/>`+txt(x+34,yy+33,c[0],14,"#fff",900,"middle")
     +txt(x+64,yy+33,c[1],16,p.ink,800)+txt(x+w-20,yy+33,c[2],13,t.c1,900,"end");});
  return s;}
 case "Portfolio":case "Gallery":{let s=H(y+34,34);
  ["🏙️","🎨","📸","🚗","🌿","✨"].forEach((e,i)=>{
   const cw=(w-24)/3,xx=x+(i%3)*(cw+12),yy=y+104+Math.floor(i/3)*116,hh=i%2?102:88;
   s+=rr(xx,yy,cw,hh,16,`hsl(${(t.id*37+i*52)%360} 72% 42%)`)+txt(xx+cw/2,yy+hh/2+16,e,40,"#fff",700,"middle")
     +txt(xx+12,yy+hh-12,["Brand","Web","Photo","Auto","Nature","Studio"][i],11,"#fff",850);});
  return s;}
 case "Blog":{let s=H(y+34,34);
  [["📈","Growth guide","5 min read"],["🎨","Design tips","3 min read"],["🔎","SEO basics","7 min read"]].forEach((c,i)=>{
   const cw=(w-24)/3,xx=x+i*(cw+12);
   s+=card(xx,y+104,cw,206,p)+rr(xx+12,y+116,cw-24,92,14,i%2?t.c2:t.c1)+txt(xx+cw/2,y+176,c[0],42,"#fff",700,"middle")
     +txt(xx+16,y+244,c[1],17,p.ink,850)+txt(xx+16,y+270,c[2],13,p.sub,600)+txt(xx+16,y+296,"Read story →",13,t.c1,900);});
  return s;}
 case "Contact":{const lw=w*.42;
  let s=headline(t,x,y+40,p,"start",36)
   +txt(x,y+140,"📍  India",15,p.sub,600)+txt(x,y+172,"✉  hello@example.com",15,p.sub,600)+txt(x,y+204,"💬  WhatsApp replies",15,p.sub,600)
   +pill(x,y+232,170,"Chat now",p);
  const fx=x+lw+18,fw=w-lw-18;
  s+=card(fx,y+86,fw,232,p)+rr(fx+18,y+106,fw-36,44,12,p.panel2,p.line)+txt(fx+34,y+134,"Your name",14,p.sub,500)
   +rr(fx+18,y+162,fw-36,72,12,p.panel2,p.line)+txt(fx+34,y+192,"Your message…",14,p.sub,500)
   +pill(fx+18,y+248,fw-36,"Send message →",p);
  return s;}
 case "Stats":{let s=H(y+34,34);
  [["122+","Free tools"],["100","Dashboards"],["500","Templates"]].forEach((c,i)=>{
   const cw=(w-24)/3,xx=x+i*(cw+12);
   s+=card(xx,y+104,cw,96,p)+txt(xx+cw/2,y+152,c[0],36,p.ink,900,"middle")+txt(xx+cw/2,y+180,c[1],13,p.sub,700,"middle");});
  return s+card(x,y+216,w,104,p)+bars(x+18,y+232,w-36,72,t,r);}
 case "Team":{let s=H(y+34,34);
  [["Syed","Team Lead"],["Priya","Designer"],["Arjun","Developer"]].forEach((c,i)=>{
   const cw=(w-24)/3,xx=x+i*(cw+12);
   s+=card(xx,y+104,cw,206,p)+`<circle cx="${xx+cw/2}" cy="${y+176}" r="42" fill="url(#g)"/>`
     +txt(xx+cw/2,y+190,c[0][0],34,"#fff",900,"middle")
     +txt(xx+cw/2,y+252,c[0],18,p.ink,850,"middle")+txt(xx+cw/2,y+278,c[1],13,p.sub,600,"middle");});
  return s;}
 case "Footer":{let s=H(y+34,34);
  [["Product","Templates","Dashboards","Tools"],["Company","About","Contact","Privacy"],["Follow","Instagram","YouTube","Telegram"]].forEach((c,i)=>{
   const cw=(w-24)/3,xx=x+i*(cw+12);
   s+=txt(xx,y+122,c[0],16,p.ink,850)+c.slice(1).map((l,j)=>txt(xx,y+154+j*30,l,14,p.sub,600)).join("");});
  return s+card(x,y+252,w,62,p)+txt(x+18,y+290,"✦ Your Brand",16,p.ink,850)+txt(x+w-18,y+290,"© 2026 · Back to top ↑",13,p.sub,700,"end");}
 case "CTA":case "Newsletter":{const fw=Math.min(520,w),fx=cx-fw/2;
  return txt(cx,y+52,t.cat==="CTA"?"✦ LIMITED LAUNCH":"✉ WEEKLY",12,t.c1,900,"middle","2")
   +headline(t,cx,y+112,p,"middle",44)
   +txt(cx,y+196,t.cat==="CTA"?"No card needed. Set up in minutes.":"Tools, templates and growth ideas.",16,p.sub,500,"middle")
   +rr(fx,y+224,fw,58,29,p.panel,p.line)+txt(fx+24,y+260,"you@email.com",15,p.sub,500)
   +pill(fx+fw-150,y+236,136,t.cat==="CTA"?"Start →":"Subscribe",p)
   +txt(cx,y+322,"Join 10,000+ builders · Unsubscribe anytime",13,p.sub,600,"middle");}
 case "Landing":{let s=card(x,y,w,52,p)+txt(x+18,y+34,"✦ Brand",16,p.ink,900)
   +txt(cx,y+34,"Features    Pricing    FAQ",13,p.sub,700,"middle")+pill(x+w-128,y+9,110,"Start free",p)
   +headline(t,cx,y+132,p,"middle",42)
   +txt(cx,y+222,"Loved by small businesses across India.",16,p.sub,500,"middle")
   +pill(cx-168,y+248,156,"Get started →",p)+pill(cx+12,y+248,156,"Watch demo",p,p.panel2,p.ink)
   +txt(cx,y+344,"Salon ✦ Gym ✦ Clinic ✦ Kirana ✦ Tuition ✦ Restaurant",14,p.sub,800,"middle");
  return s;}
 default:{ /* Hero */
  if(t.layout==="Split"||t.layout==="Sidebar"){
   return txt(x,y+44,"✦ "+t.style.toUpperCase()+" · "+t.anim.toUpperCase(),12,t.c1,900,"start","2")
    +headline(t,x,y+104,p,"start",44)
    +txt(x,y+198,"Bold, clean and built to",16,p.sub,500)+txt(x,y+222,"convert on every screen.",16,p.sub,500)
    +pill(x,y+252,164,"Get started →",p)+pill(x+178,y+252,132,"See demo",p,p.panel2,p.ink)
    +txt(x,y+344,"★★★★★  Loved by 10,000+ builders",13,p.sub,700);
  }
  return txt(cx,y+48,"✦ "+t.style.toUpperCase()+" · "+t.anim.toUpperCase(),12,t.c1,900,"middle","2")
   +headline(t,cx,y+112,p,"middle",46)
   +txt(cx,y+202,"Bold, clean and built to convert — responsive everywhere.",16,p.sub,500,"middle")
   +pill(cx-168,y+232,156,"Get started →",p)+pill(cx+12,y+232,156,"See demo",p,p.panel2,p.ink)
   +txt(cx,y+330,"★★★★★  Loved by 10,000+ builders",13,p.sub,700,"middle");
 }}
}
function houseSnapshot(t,p){
 const stars=Array.from({length:46},(_,i)=>{const r=rng(t.id*97+i);return `<circle cx="${(r()*800).toFixed(0)}" cy="${(40+r()*190).toFixed(0)}" r="${(1+r()*1.8).toFixed(1)}" fill="#fff" opacity="${(.35+r()*.6).toFixed(2)}"/>`}).join("");
 const win=(x,y,w,h,label)=>rr(x,y,w,h,8,"#ffd98a","#ffffff55")+`<line x1="${x+w/2}" y1="${y}" x2="${x+w/2}" y2="${y+h-18}" stroke="#8a5a2b" stroke-width="3"/>`+rr(x+5,y+h-19,w-10,15,7,"rgba(91,52,24,.88)")+txt(x+w/2,y+h-7,label,10,"#fff",800,"middle");
 return `<rect width="800" height="500" fill="#141433"/>${stars}
 <circle cx="742" cy="112" r="27" fill="#f7ead0"/><circle cx="731" cy="104" r="24" fill="#141433" opacity=".25"/>
 <path d="M0 430 Q200 390 400 425 T800 420 V500 H0Z" fill="#1d3a2a"/>
 <path d="M385 500 L408 392 L438 392 L478 500Z" fill="#d9c7a7"/>
 ${[70,120,640,710].map((x,i)=>`<path d="M${x} 430 L${x+26} ${330+i*8} L${x+52} 430Z" fill="#24513a"/><rect x="${x+22}" y="426" width="8" height="26" fill="#5b3a22"/>`).join("")}
 <rect x="235" y="235" width="330" height="185" rx="10" fill="#f3e4cf"/>
 <path d="M205 245 L400 128 L595 245Z" fill="#8a3b2e"/>
 <rect x="382" y="318" width="58" height="102" rx="8" fill="#6b341f"/><circle cx="428" cy="372" r="5" fill="#ffd98a"/>
 ${win(262,272,74,64,"Living")}${win(464,272,74,64,"Study")}${win(262,356,74,48,"Kitchen")}${win(464,356,74,48,"Bedroom")}
 <circle cx="400" cy="205" r="24" fill="#ffd98a" stroke="#8a3b2e" stroke-width="6"/>
 <path d="M92 468 C240 420 330 452 400 400 S590 330 690 372" fill="none" stroke="#ffb86b" stroke-width="4" stroke-dasharray="2 12" stroke-linecap="round"/>
 ${[["Street",92,468],["Living",250,438],["Study",470,382],["Bedroom",690,372]].map(c=>`<circle cx="${c[1]}" cy="${c[2]}" r="13" fill="#ffb86b"/>`+rr(c[1]-34,c[2]-42,68,20,10,"rgba(10,10,28,.82)")+txt(c[1],c[2]-28,c[0],11,"#fff",900,"middle")).join("")}
 ${rr(28,28,330,86,18,"rgba(10,10,28,.78)","#ffffff33")}
 ${txt(48,62,"Nestpath — 3D home tour",22,"#fff",900)}${txt(48,90,"Scroll to walk room by room",14,"#d8d8ee",600)}
 ${rr(596,28,176,34,17,t.c1)}${txt(684,50,"PREMIUM ₹100",12,"#fff",900,"middle")}
 ${rr(522,448,250,34,17,"rgba(0,0,0,.55)")}${txt(538,470,"Scroll-driven WebGL walkthrough",12,"#fff",800)}`;
}
function businessSnapshot(t,p){
 const b=t.biz,svc=b.services;
 const float=(x,y,emoji,size,dur,delay)=>`<g><animateTransform attributeName="transform" type="translate" values="0 0;0 -14;0 0" dur="${dur}s" begin="${delay}s" repeatCount="indefinite"/>${txt(x,y,emoji,size,"#fff",700,"middle")}</g>`;
 const zones=svc.slice(0,4).map((s,i)=>{
  const x=44+i*186;
  return rr(x,300,168,118,16,i%2?p.panel2:p.panel,p.line)
   +float(x+84,352,b.emoji,40,2.6+i*.4,i*.35)
   +txt(x+84,392,s[0].slice(0,22),12,p.ink,800,"middle")
   +txt(x+84,410,s[1]>0?"₹"+Number(s[1]).toLocaleString("en-IN"):"Free / ask",11,t.c1,900,"middle");
 }).join("");
 return `<rect width="800" height="500" fill="#100d24"/>
 <circle cx="120" cy="70" r="180" fill="${t.c1}" opacity=".35"/><circle cx="720" cy="450" r="200" fill="${t.c2}" opacity=".3"/>
 ${rr(150,86,500,196,20,p.panel,p.line)}
 <path d="M130 96 L400 30 L670 96Z" fill="url(#g)"/>
 ${rr(196,116,408,52,26,"rgba(0,0,0,.55)")}${txt(400,150,b.emoji+"  "+b.name.toUpperCase(),24,"#fff",900,"middle")}
 ${[0,1,2].map(i=>rr(196+i*150,190,118,72,12,"#ffd98a","#ffffff55")+float(255+i*150,240,b.emoji,34,3+i*.5,i*.4)).join("")}
 ${rr(372,196,56,86,8,"#3b2416")}<circle cx="418" cy="242" r="4" fill="#ffd98a"/>
 <path d="M70 452 C220 400 300 448 400 372 S620 300 730 356" fill="none" stroke="${t.c1}" stroke-width="5" stroke-dasharray="3 14" stroke-linecap="round"><animate attributeName="stroke-dashoffset" values="0;-68" dur="2.4s" repeatCount="indefinite"/></path>
 ${[["Street",70,452],["Enter",250,420],["Explore",470,352],["Book",730,356]].map((c,i)=>`<circle cx="${c[1]}" cy="${c[2]}" r="14" fill="${t.c1}"><animate attributeName="r" values="12;16;12" dur="2s" begin="${i*.4}s" repeatCount="indefinite"/></circle>`+rr(c[1]-36,c[2]-44,72,20,10,"rgba(10,10,28,.85)")+txt(c[1],c[2]-30,c[0],11,"#fff",900,"middle")).join("")}
 ${zones}
 ${rr(28,28,300,64,16,"rgba(10,10,28,.8)","#ffffff33")}${txt(46,56,b.name+" in 3D",20,"#fff",900)}${txt(46,78,"Scroll = walk inside",13,"#d8d8ee",600)}
 ${rr(596,28,176,34,17,t.free?"#14532d":t.c1)}${txt(684,50,t.free?"FREE SAMPLE":"PREMIUM ₹100",12,"#fff",900,"middle")}
 ${rr(250,448,300,34,17,"rgba(0,0,0,.6)")}${txt(400,470,"▶ Animated 3D camera journey",12,"#fff",800,"middle")}`;
}
function snapshotSVG(t){
 const key=t.id+"|"+t.slug;
 if(cache.has(key))return cache.get(key);
 const p=pal(t),r=rng(t.id*131+7);
 let svg;
 if(t.cat==="Business 3D"){
  svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500" role="img" aria-label="${esc(t.title)} animated snapshot"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${t.c1}"/><stop offset="1" stop-color="${t.c2}"/></linearGradient></defs>${businessSnapshot(t,p)}</svg>`;
 }else if(t.slug==="scroll-3d-house-walkthrough"){
  svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500" role="img" aria-label="${esc(t.title)} snapshot">${houseSnapshot(t,p)}</svg>`;
 }else{
  const gridBg=t.layout==="Grid"?`<defs><pattern id="gp" width="34" height="34" patternUnits="userSpaceOnUse"><path d="M34 0H0V34" fill="none" stroke="${p.line}" stroke-width="1"/></pattern></defs><rect x="18" y="18" width="764" height="464" rx="24" fill="url(#gp)"/>`:"";
  let x=54,w=692,extra="";
  if(t.layout==="Sidebar"){
   x=176;w=570;
   extra=rr(38,86,112,356,18,p.panel,p.line)+`<circle cx="94" cy="124" r="20" fill="url(#g)"/>`+txt(94,131,"✦",18,"#fff",900,"middle")
    +["Home","Pages","Stats","Shop","Settings"].map((l,i)=>rr(54,164+i*50,80,36,11,i===0?t.c1:p.panel2)+txt(94,187+i*50,l,11,i===0?"#fff":p.sub,800,"middle")).join("");
  }else if(t.layout==="Stacked"){x=150;w=500;}
  else if(t.layout==="Split"&&["Hero","Landing","CTA","Newsletter","Contact"].includes(t.cat)){
   w=400;extra=visual(t,486,104,260,300,p,r);
  }
  const aurora=t.style==="Aurora"||t.style==="Glass"
   ?`<circle cx="120" cy="60" r="190" fill="${t.c1}" opacity=".38"/><circle cx="720" cy="460" r="210" fill="${t.c2}" opacity=".34"/>`:"";
  const neon=t.style==="Neon"?`<rect x="20" y="20" width="760" height="460" rx="24" fill="none" stroke="${t.c1}" stroke-width="3" opacity=".8"/>`:"";
  const animMark=t.anim==="Marquee"
   ?rr(38,448,724,30,15,p.panel,p.line)+txt(400,468,"✦ "+t.cat+" ✦ "+t.style+" ✦ "+t.layout+" ✦ "+t.anim+" motion ✦ Responsive ✦",12,p.sub,800,"middle")
   :rr(38,448,196,30,15,"rgba(0,0,0,.5)")+txt(54,468,"▶ "+t.anim+" animation",12,"#fff",800);
  svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500" role="img" aria-label="${esc(t.title)} website snapshot">
  <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${t.c1}"/><stop offset="1" stop-color="${t.c2}"/></linearGradient>
  <clipPath id="clip"><rect x="18" y="18" width="764" height="464" rx="24"/></clipPath></defs>
  <rect width="800" height="500" fill="${p.bg}"/>
  <g clip-path="url(#clip)">${aurora}${gridBg}
  ${rr(18,18,764,464,24,"none",p.line)}
  <rect x="18" y="18" width="764" height="48" fill="${p.panel}"/>
  <circle cx="48" cy="42" r="7" fill="#f87171"/><circle cx="72" cy="42" r="7" fill="#fbbf24"/><circle cx="96" cy="42" r="7" fill="#34d399"/>
  ${rr(124,28,300,28,14,p.panel2,p.line)}${txt(142,47,"🔒 yoursite.com/"+t.slug.slice(0,26),11,p.sub,700)}
  ${txt(548,47,"Home   Work   Pricing",12,p.sub,700)}
  ${rr(668,27,96,30,15,t.free?"#14532d":t.c1)}${txt(716,47,t.free?"FREE":"PREMIUM ₹100",11,"#fff",900,"middle")}
  ${extra}${body(t,x,86,w,p,r)}${animMark}
  </g></svg>`;
 }
 cache.set(key,svg);
 return svg;
}
window.templateSnapshotSVG=snapshotSVG;
window.templateSnapshotURI=function(t){
 return "data:image/svg+xml;charset=utf-8,"+encodeURIComponent(snapshotSVG(t));
};
})();
