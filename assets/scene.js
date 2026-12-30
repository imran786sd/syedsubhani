/* Animated layout-accurate mini UI renders + hamburger nav + reveal + preview */
(function(){
"use strict";
var RULES=[
[/salon|hair|beauty|makeup|spa|nail/,"✂️","#f472b6","Appointments"],
[/gym|fitness|yoga|dance|martial|swimming|sport/,"🏋️","#a78bfa","Members"],
[/clinic|dental|physio|medical|lab|pharmacy|veterinary|doctor|health/,"💓","#2dd4bf","Patients"],
[/restaurant|cafe|bakery|cloud kitchen|sweet|juice|catering|food/,"🍜","#fb923c","Orders"],
[/kirana|grocery|wholesale|shop|store|retail|gift|toy|clothing|footwear|jewellery|optical|furniture|hardware|florist/,"🛒","#34d399","Sales"],
[/tuition|school|coaching|education|library|preschool|music|driving/,"📚","#818cf8","Students"],
[/budget|finance|loan|insurance|accounting|tax|money|emi|gst|salary/,"💰","#fbbf24","Balance"],
[/hotel|hostel|travel|tour|marriage hall|event|wedding|photography/,"✈️","#38bdf8","Bookings"],
[/taxi|car|bike|garage|tyre|petrol|courier|logistic|warehouse|packers|parking/,"🚗","#f87171","Trips"],
[/repair|mobile|electronic|computer|cctv|plumb|electric|carpent|paint|interior|construction|real estate|rental|property/,"🛠️","#facc15","Jobs"],
[/lawyer|legal|ngo|society|security|housekeeping|pest|laundry|tailor|printing|cyber/,"⚖️","#c084fc","Cases"],
[/farm|dairy|poultry|fish|agri/,"🌱","#4ade80","Harvest"],
[/resume|job|document|pdf|invoice/,"🧰","#60a5fa","Documents"],
[/deal|price|shopping|compare|offer/,"🏷️","#ff6b57","Deals"]];
function esc(s){return String(s||"").replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function ruleFor(text){text=(text||"").toLowerCase();for(var i=0;i<RULES.length;i++)if(RULES[i][0].test(text))return RULES[i];return[null,"✨","#ff6b57","Overview"]}
function top(t){return '<div class="m-top"><i></i><i></i><i></i><b>'+esc(t)+'</b></div>'}
function bars(n){var h=[42,68,52,86,62,96,74];var s="";for(var i=0;i<(n||7);i++)s+='<i style="height:'+h[i%7]+'%;animation-delay:-'+(i*.18)+'s"></i>';return s}
function dashboard(title,r){
 return top(title)+'<div class="m-flex"><div class="m-side"><i class="on"></i><i></i><i></i><i></i><i></i></div><div class="m-main">'
 +'<div class="m-kpis"><div class="m-kpi"><b>₹12,480</b><span>Today</span></div><div class="m-kpi"><b>38</b><span>'+r[3]+'</span></div><div class="m-kpi"><b>92%</b><span>On track</span></div></div>'
 +'<div class="m-chart">'+bars(7)+'</div>'
 +'<div class="m-row"><span class="m-av">'+r[1]+'</span><span><b>Next '+r[3].toLowerCase().replace(/s$/,"")+'</b><small>10:30 AM · Confirmed</small></span><span class="m-pill">Paid</span></div>'
 +'</div></div>';
}
function miniFor(title,href){
 var t=(title+" "+(href||"")).toLowerCase(),r=ruleFor(t);
 if(/sunburst/.test(t))return top("Sunburst Editor")+'<svg viewBox="0 0 200 130"><g transform="translate(100,65)"><circle r="58" fill="none" stroke="#7c3aed" stroke-width="20" stroke-dasharray="120 245"/><circle r="58" fill="none" stroke="#ec4899" stroke-width="20" stroke-dasharray="90 275" stroke-dashoffset="-125"/><circle r="58" fill="none" stroke="#06b6d4" stroke-width="20" stroke-dasharray="70 295" stroke-dashoffset="-220"/><circle r="34" fill="none" stroke="#f59e0b" stroke-width="16" stroke-dasharray="80 134"/><circle r="34" fill="none" stroke="#22c55e" stroke-width="16" stroke-dasharray="60 154" stroke-dashoffset="-85"/><circle r="15" fill="#fff"/></g></svg>';
 if(/donut|pie/.test(t))return top("Pie & Donut Editor")+'<svg viewBox="0 0 200 130"><g transform="translate(72,65)"><circle r="46" fill="none" stroke="#059669" stroke-width="26" stroke-dasharray="150 139"/><circle r="46" fill="none" stroke="#0ea5e9" stroke-width="26" stroke-dasharray="80 209" stroke-dashoffset="-155"/><circle r="46" fill="none" stroke="#f59e0b" stroke-width="26" stroke-dasharray="45 244" stroke-dashoffset="-240"/></g><g font-size="11" fill="#fff"><circle cx="140" cy="38" r="5" fill="#059669"/><text x="150" y="42">Sales</text><circle cx="140" cy="62" r="5" fill="#0ea5e9"/><text x="150" y="66">Visits</text><circle cx="140" cy="86" r="5" fill="#f59e0b"/><text x="150" y="90">Leads</text></g></svg>';
 if(/pyramid|funnel/.test(t))return top("Pyramid & Funnel")+'<svg viewBox="0 0 200 130"><polygon points="100,8 128,38 72,38" fill="#f43f5e"/><polygon points="68,43 132,43 142,73 58,73" fill="#f97316"/><polygon points="54,78 146,78 158,112 42,112" fill="#f59e0b"/><g fill="#fff" font-size="11" font-weight="700" text-anchor="middle"><text x="100" y="30">100</text><text x="100" y="62">64</text><text x="100" y="98">38</text></g></svg>';
 if(/gauge/.test(t))return top("Gauge Editor")+'<svg viewBox="0 0 200 130"><path d="M30 105 A75 75 0 0 1 170 105" fill="none" stroke="#334155" stroke-width="18" stroke-linecap="round"/><path d="M30 105 A75 75 0 0 1 140 48" fill="none" stroke="#22c55e" stroke-width="18" stroke-linecap="round"/><line x1="100" y1="105" x2="138" y2="58" stroke="#fff" stroke-width="5" stroke-linecap="round"/><circle cx="100" cy="105" r="9" fill="#fff"/><text x="100" y="128" fill="#fff" font-size="15" font-weight="800" text-anchor="middle">78%</text></svg>';
 if(/histogram|bar chart/.test(t))return top(title)+'<div class="m-chart" style="height:calc(100% - 22px)">'+bars(9)+'</div>';
 if(/sankey/.test(t))return top("Sankey Editor")+'<svg viewBox="0 0 200 130"><path d="M25 25 C90 25 110 45 175 45 L175 68 C110 68 90 48 25 48Z" fill="#6366f1" opacity=".85"/><path d="M25 58 C90 58 110 82 175 82 L175 104 C110 104 90 81 25 81Z" fill="#06b6d4" opacity=".8"/><rect x="15" y="18" width="12" height="70" rx="4" fill="#fff"/><rect x="173" y="38" width="12" height="74" rx="4" fill="#fff"/></svg>';
 if(/scatter/.test(t))return top("Scatter Editor")+'<svg viewBox="0 0 200 130"><g stroke="#ffffff22"><path d="M25 10V115H185"/></g><path d="M30 105 L175 25" stroke="#f59e0b" stroke-width="3" stroke-dasharray="6 5"/><g fill="#38bdf8"><circle cx="45" cy="92" r="6"/><circle cx="70" cy="78" r="6"/><circle cx="92" cy="70" r="6"/><circle cx="118" cy="52" r="6"/><circle cx="145" cy="42" r="6"/><circle cx="168" cy="28" r="6"/></g></svg>';
 if(/treemap/.test(t))return top("Treemap Editor")+'<svg viewBox="0 0 200 130"><rect x="8" y="8" width="104" height="72" rx="8" fill="#6366f1"/><rect x="118" y="8" width="74" height="44" rx="8" fill="#06b6d4"/><rect x="118" y="58" width="74" height="64" rx="8" fill="#ec4899"/><rect x="8" y="86" width="52" height="36" rx="8" fill="#22c55e"/><rect x="66" y="86" width="46" height="36" rx="8" fill="#f59e0b"/></svg>';
 if(/bingo/.test(t)){var n=[7,21,34,52,68,12,28,"★",61,74,4,19,41,57,83];return top("Bingo Ticket · B I N G O")+'<div class="m-bingo">'+n.map(function(x,i){return '<i class="'+(i%3==0?"on":"")+'">'+x+'</i>'}).join("")+'</div>'}
 if(/uno|cards/.test(t))return top("UNO Card Game")+'<div class="m-cards"><div class="m-play" style="background:#dc2626;transform:rotate(-9deg)">7</div><div class="m-play" style="background:#2563eb">↺</div><div class="m-play" style="background:#16a34a;transform:rotate(9deg)">+2</div><div class="m-play" style="background:#111;border:2px solid #fff">UNO</div></div>';
 if(/resume/.test(t))return top("Resume Builder")+'<div class="m-flex"><div class="m-doc" style="flex:1.2"><b>Syed Subhani</b><div class="ln a"></div><div class="ln"></div><div class="ln" style="width:82%"></div><div class="ln" style="width:64%"></div><span class="m-btn" style="background:#6366f1;color:#fff">Download PDF</span></div><div class="m-main"><div class="m-tile">50<small>templates</small></div><div class="m-tile">ATS<small>ready</small></div><div class="m-tile">DOCX<small>export</small></div></div></div>';
 if(/calculator|emi|gst|sip|tax|salary|percentage|discount|tip|unit|converter|age|bmi|bmr|fd|ppf|rd|hra|gratuity|nps|cagr|expense|retirement|macros|water|weight|heart|body|ideal|countdown|date/.test(t))
   return top(title)+'<div class="m-display">₹ 24,860</div><div class="m-calc">'+["7","8","9","÷","4","5","6","×","1","2","3","−","0",".","%","="].map(function(k){return '<i class="'+(k==="="?"eq":"")+'">'+k+'</i>'}).join("")+'</div>';
 if(/qr/.test(t))return top("QR Generator")+'<div class="m-flex"><svg viewBox="0 0 100 100" style="flex:0 0 104px;height:104px"><rect width="100" height="100" fill="#fff"/><g fill="#111"><rect x="8" y="8" width="26" height="26"/><rect x="66" y="8" width="26" height="26"/><rect x="8" y="66" width="26" height="26"/><rect x="15" y="15" width="12" height="12" fill="#fff"/><rect x="73" y="15" width="12" height="12" fill="#fff"/><rect x="15" y="73" width="12" height="12" fill="#fff"/><path d="M46 12h10v10H46zM46 34h22v10H46zM56 56h12v12H56zM78 56h14v14H78zM44 78h14v14H44zM70 82h22v10H70z"/></g></svg><div class="m-main"><div class="m-input">syedsubhani.in</div><span class="m-btn">Download QR</span><div class="m-row"><b>Scan ready</b><span class="m-pill">PNG</span></div></div></div>';
 if(/password|word counter|case|json|color|image|compress|pdf|merge|tool/.test(t))
   return top(title)+'<div class="m-flex"><div class="m-side"><i class="on"></i><i></i><i></i><i></i></div><div class="m-main"><div class="m-input">Type or paste here…</div><div class="m-grid c3"><div class="m-tile">128<small>words</small></div><div class="m-tile">A+</div><div class="m-tile">✓<small>done</small></div></div><span class="m-btn">Run tool →</span></div></div>';
 if(/price search|compare|deal|shopping/.test(t))
   return top("Price Search")+'<div class="m-input" style="border-radius:999px">⌕ &nbsp;iPhone 15</div><div style="height:8px"></div>'
   +[["Flipkart","₹59,900"],["Amazon","₹61,499"],["Croma","₹62,990"]].map(function(x,i){return '<div class="m-row" style="margin-bottom:7px"><span class="m-av">🛍️</span><b>'+x[0]+'</b><span class="m-pill">'+x[1]+(i==0?" ★":"")+'</span></div>'}).join("");
 if(/template/.test(t))return top("500 Templates")+'<div class="m-grid c3">'+["Hero","Pricing","FAQ","Login","Shop","Blog"].map(function(x,i){return '<div class="m-tile" style="background:linear-gradient(135deg,hsl('+(i*55)+' 80% 45%),#141414);padding:16px 4px">'+x+'</div>'}).join("")+'</div>';
 if(/health|habit|frequency/.test(t))return top(title)+'<div class="m-flex"><svg viewBox="0 0 110 110" style="flex:0 0 108px;height:108px"><circle cx="55" cy="55" r="44" fill="none" stroke="#ffffff22" stroke-width="12"/><circle cx="55" cy="55" r="44" fill="none" stroke="#34d399" stroke-width="12" stroke-linecap="round" stroke-dasharray="220 277" transform="rotate(-90 55 55)"/><text x="55" y="61" fill="#fff" font-size="18" font-weight="800" text-anchor="middle">80%</text></svg><div class="m-main"><div class="m-row"><b>💧 Water</b><span class="m-pill">6/8</span></div><div class="m-row"><b>🚶 Steps</b><span class="m-pill">8,240</span></div><div class="m-row"><b>😴 Sleep</b><span class="m-pill">7.5h</span></div></div></div>';
 return dashboard(title,r);
}
function addMedia(card){
 var preview=card.querySelector(":scope > .card-preview");
 var titleEl=card.querySelector("h1,h2,h3,h4,.card-title");
 var title=(titleEl?titleEl.textContent:"").trim()||card.textContent.trim().slice(0,60);
 var href=card.getAttribute&&card.getAttribute("href")||"";
 var r=ruleFor(title+" "+href+" "+card.textContent.slice(0,140));
 if(preview){
   if(preview.dataset.mini)return;preview.dataset.mini=1;
   preview.style.setProperty("--scene-accent",r[2]);
   preview.innerHTML='<div class="mini">'+miniFor(title,href)+'</div>';
   return;
 }
 if(card.querySelector(":scope > .scene-media"))return;
 var m=document.createElement("div");m.className="scene-media";m.setAttribute("aria-hidden","true");
 m.style.setProperty("--scene-accent",r[2]);
 m.innerHTML='<div class="mini">'+miniFor(title,href)+'</div>';
 card.insertBefore(m,card.firstChild);
}
function decorate(root){
 (root||document).querySelectorAll(".hub-card,.premium-card,.project-card,.tool-card").forEach(addMedia);
 var hero=document.querySelector(".hero");
 if(hero&&!hero.querySelector(".scene-media")&&/premium\//.test(location.pathname)){
   var wrap=document.createElement("div");wrap.className="card";wrap.style.maxWidth="760px";wrap.style.margin="22px auto 0";wrap.style.padding="20px";
   var h=document.querySelector("h1");wrap.innerHTML="<h3>"+esc(h?h.textContent:"Dashboard")+"</h3>";
   hero.appendChild(wrap);addMedia(wrap);
 }
}
/* hamburger drawer for every nav */
function navs(){
 document.querySelectorAll("nav").forEach(function(nav){
  if(nav.dataset.sceneNav)return;nav.dataset.sceneNav=1;
  var links=nav.querySelector(".nav-links,.links,.menu");
  if(!links){
    links=document.createElement("div");links.className="scene-nav-links";
    Array.prototype.slice.call(nav.children).forEach(function(ch){
      if(ch.tagName==="A"||ch.classList.contains("dropdown"))links.appendChild(ch);
    });
    if(!links.children.length)return;
    nav.appendChild(links);
  }else links.classList.add("scene-nav-links");
  var b=document.createElement("button");b.type="button";b.className="scene-burger";
  b.setAttribute("aria-label","Open menu");b.setAttribute("aria-expanded","false");b.innerHTML="<span></span>";
  nav.appendChild(b);
  b.addEventListener("click",function(e){e.stopPropagation();
    var open=nav.classList.toggle("scene-open");
    b.setAttribute("aria-expanded",open);b.setAttribute("aria-label",open?"Close menu":"Open menu");});
  links.addEventListener("click",function(e){
    if(e.target.closest("a")){nav.classList.remove("scene-open");b.setAttribute("aria-expanded","false");}
  });
  document.addEventListener("click",function(e){if(!nav.contains(e.target))nav.classList.remove("scene-open");});
  document.addEventListener("keydown",function(e){if(e.key==="Escape")nav.classList.remove("scene-open");});
 });
}
function hints(){
 document.querySelectorAll(".projects-scroll").forEach(function(el){
  if(el.querySelector(".scroll-hint"))return;
  var h=document.createElement("div");h.className="scroll-hint";h.textContent="Scroll for more ↓";
  el.appendChild(h);
  el.addEventListener("scroll",function(){h.style.opacity=el.scrollTop>40?"0":"1";},{passive:true});
 });
}
var io=("IntersectionObserver"in window)?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("scene-in");io.unobserve(e.target);countUp(e.target);}})},{threshold:.08}):null;
function reveal(root){
 (root||document).querySelectorAll(".card,.hub-card,.premium-card,.project-card,.tool-card,.deal-card,.store,.offer,details,section").forEach(function(el,i){
  if(el.classList.contains("scene-reveal"))return;
  el.classList.add("scene-reveal");el.style.transitionDelay=((i%6)*70)+"ms";
  if(io)io.observe(el);else el.classList.add("scene-in");
 });
}
function countUp(scope){
 scope.querySelectorAll(".stat b,.stat strong,.kpi b,.stats b,[data-count]").forEach(function(el){
  if(el.dataset.sceneCounted)return;el.dataset.sceneCounted=1;
  var raw=el.textContent.trim(),m=raw.match(/([\d,]+(?:\.\d+)?)/);if(!m)return;
  var target=parseFloat(m[1].replace(/,/g,""));if(!isFinite(target)||target===0)return;
  var prefix=raw.slice(0,m.index),suffix=raw.slice(m.index+m[1].length),t0=null;
  if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  function step(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/1100),v=target*(1-Math.pow(1-p,3));
   el.textContent=prefix+(target%1?v.toFixed(1):Math.round(v).toLocaleString("en-IN"))+suffix;
   if(p<1)requestAnimationFrame(step);}
  requestAnimationFrame(step);
 });
}
function preview(){
 if(document.querySelector(".scene-modal"))return;
 var modal=document.createElement("div");modal.className="scene-modal";modal.setAttribute("role","dialog");modal.setAttribute("aria-modal","true");
 modal.innerHTML='<div class="scene-modal-box"><button class="scene-close-x" aria-label="Close">✕</button><div class="scene-modal-body"></div></div>';
 document.body.appendChild(modal);
 modal.addEventListener("click",function(e){if(e.target===modal||e.target.closest(".scene-close-x"))modal.classList.remove("open");});
 document.addEventListener("keydown",function(e){if(e.key==="Escape")modal.classList.remove("open");});
 document.querySelectorAll(".hub-card,.premium-card,.project-card").forEach(function(card){
  if(card.querySelector(".scene-preview-btn"))return;
  var b=document.createElement("button");b.type="button";b.className="scene-preview-btn";b.textContent="Preview";
  b.addEventListener("click",function(ev){ev.preventDefault();ev.stopPropagation();
   var clone=card.cloneNode(true);clone.querySelectorAll(".scene-preview-btn").forEach(function(x){x.remove();});
   clone.style.margin="0";clone.classList.add("scene-in");
   modal.querySelector(".scene-modal-body").innerHTML="";modal.querySelector(".scene-modal-body").appendChild(clone);
   modal.classList.add("open");});
  card.appendChild(b);
 });
}
function init(){navs();decorate();reveal();preview();hints();countUp(document);
 var mo=new MutationObserver(function(){navs();decorate();reveal();hints();});
 mo.observe(document.body,{childList:true,subtree:true});
 setTimeout(function(){mo.disconnect();document.querySelectorAll(".scene-reveal:not(.scene-in)").forEach(function(el){el.classList.add("scene-in");});},2500);
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();
