/* Animated mini-scenes per sector/app + reveal + count-up + preview */
(function(){
"use strict";
var RULES=[
[/salon|hair|beauty|makeup|spa|nail/,"✂️","anim-snip","#f472b6"],
[/gym|fitness|yoga|dance|martial|swimming|sport/,"🏋️","anim-bounce","#a78bfa"],
[/clinic|dental|physio|medical|lab|pharmacy|veterinary|doctor|health/,"💓","anim-pulse","#2dd4bf"],
[/restaurant|cafe|bakery|cloud kitchen|sweet|juice|catering|food/,"🍜","anim-steam","#fb923c"],
[/kirana|grocery|wholesale|shop|store|retail|gift|toy|clothing|footwear|jewellery|optical|furniture|hardware|florist/,"🛒","anim-roll","#34d399"],
[/tuition|school|coaching|education|library|preschool|music|driving/,"📚","anim-flip","#818cf8"],
[/budget|finance|loan|insurance|accounting|tax|calculator|money|emi|gst|salary/,"💰","anim-bounce","#fbbf24"],
[/hotel|hostel|pg |travel|tour|marriage hall|event|wedding|photography/,"✈️","anim-sway","#38bdf8"],
[/taxi|car|bike|garage|tyre|petrol|courier|logistic|warehouse|packers|parking/,"🚗","anim-roll","#f87171"],
[/repair|mobile|electronic|computer|cctv|plumb|electric|carpent|paint|interior|construction|real estate|rental|property/,"🛠️","anim-sway","#facc15"],
[/lawyer|legal|ngo|society|security|housekeeping|pest|laundry|tailor|printing|cyber/,"⚖️","anim-sway","#c084fc"],
[/farm|dairy|poultry|fish|agri/,"🌱","anim-sway","#4ade80"],
[/resume|job|document|pdf|invoice|tool/,"🧰","anim-flip","#60a5fa"],
[/deal|price|shopping|compare|offer/,"🏷️","anim-pulse","#ff6b57"]];
function sceneFor(text){
 text=(text||"").toLowerCase();
 for(var i=0;i<RULES.length;i++) if(RULES[i][0].test(text)) return RULES[i];
 return [null,"✨","anim-float","#ff6b57"];
}
function addMedia(card){
 if(card.querySelector(":scope > .scene-media"))return;
 var title=(card.querySelector("h1,h2,h3,h4")||{}).textContent||card.textContent.slice(0,80);
 var r=sceneFor(title+" "+card.textContent.slice(0,160));
 var m=document.createElement("div");m.className="scene-media";m.setAttribute("aria-hidden","true");
 m.style.setProperty("--scene-accent",r[3]);
 m.innerHTML='<span class="orb"></span><span class="orb"></span><span class="orb"></span><span class="scene-emoji '+r[2]+'">'+r[1]+'</span><span class="scene-bars"><i></i><i></i><i></i><i></i></span><span class="scene-tag">'+title.trim().slice(0,34)+'</span>';
 card.insertBefore(m,card.firstChild);
}
function decorate(root){
 (root||document).querySelectorAll(".hub-card,.premium-card,.project-card,.tool-card").forEach(addMedia);
 /* sector landing hero scene */
 var hero=document.querySelector(".hero");
 if(hero&&!hero.querySelector(".scene-media")&&/premium\//.test(location.pathname)){
   var wrap=document.createElement("div");wrap.className="card";wrap.style.maxWidth="760px";wrap.style.margin="22px auto 0";wrap.style.padding="20px";
   hero.appendChild(wrap);addMedia(wrap);
 }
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
  function step(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/1100),v=target*(1-Math.pow(1-p,3));
   el.textContent=prefix+(target%1?v.toFixed(1):Math.round(v).toLocaleString("en-IN"))+suffix;
   if(p<1)requestAnimationFrame(step);}
  if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  requestAnimationFrame(step);
 });
}
/* preview modal for gallery cards */
function preview(){
 var modal=document.createElement("div");modal.className="scene-modal";modal.setAttribute("role","dialog");modal.setAttribute("aria-modal","true");
 modal.innerHTML='<div class="scene-modal-box"><div class="scene-modal-body"></div><p style="margin-top:18px"><button class="btn scene-close">Close</button></p></div>';
 document.body.appendChild(modal);
 modal.addEventListener("click",function(e){if(e.target===modal||e.target.closest(".scene-close"))modal.classList.remove("open");});
 document.addEventListener("keydown",function(e){if(e.key==="Escape")modal.classList.remove("open");});
 document.querySelectorAll(".hub-card,.premium-card,.project-card").forEach(function(card){
  if(card.querySelector(".scene-preview-btn"))return;
  var b=document.createElement("button");b.type="button";b.className="scene-preview-btn";b.textContent="Preview";
  b.addEventListener("click",function(ev){ev.preventDefault();ev.stopPropagation();
   var clone=card.cloneNode(true);clone.querySelectorAll(".scene-preview-btn").forEach(function(x){x.remove();});
   modal.querySelector(".scene-modal-body").innerHTML="";modal.querySelector(".scene-modal-body").appendChild(clone);
   modal.classList.add("open");});
  card.appendChild(b);
 });
}
function init(){decorate();reveal();preview();countUp(document);
 /* dynamically rendered cards (hub search, tools, deals) */
 var mo=new MutationObserver(function(){decorate();reveal();});
 mo.observe(document.body,{childList:true,subtree:true});
 setTimeout(function(){mo.disconnect();},15000);
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();
