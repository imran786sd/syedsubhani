(function(){
"use strict";
var mode=document.body.dataset.mode||"deals";
var base=mode==="compare"?"../":"./";
var DATA=null,state={q:"",cat:"All",store:"All",sort:mode==="compare"?"low":"trend",max:0};
var $=function(s){return document.querySelector(s)};
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function inr(n){return n==null?"Check live price":"₹"+Number(n).toLocaleString("en-IN")}
function offPct(p){var m=/(\d+)%/.exec(p.offers[0].off||"");return m?+m[1]:0}
function best(p){return p.offers.slice().sort(function(a,b){return (a.price==null?1e18:a.price)-(b.price==null?1e18:b.price)})[0]}
function hist(p){return (p.history||[]).filter(function(h){return h.price!=null})}
function cleanQ(q){q=q.trim();if(/^https?:\/\//i.test(q)){try{var u=new URL(q);q=decodeURIComponent(u.pathname).replace(/[-_/]+/g," ").replace(/\b(p|itm|dp|product|buy|online)\b/gi," ").replace(/\d{6,}/g," ").trim()}catch(e){}}return q}
function match(p,q){if(!q)return true;var hay=(p.name+" "+p.category+" "+p.keywords+" "+p.offers[0].store).toLowerCase();return q.toLowerCase().split(/\s+/).filter(Boolean).every(function(w){return hay.indexOf(w)>-1})}
function filtered(){var list=DATA.products.filter(function(p){var o=best(p);return match(p,state.q)&&(state.cat==="All"||p.category===state.cat)&&(state.store==="All"||o.store===state.store)&&(!state.max||(o.price!=null&&o.price<=state.max))});
 if(state.sort==="low")list.sort(function(a,b){return (best(a).price==null?1e18:best(a).price)-(best(b).price==null?1e18:best(b).price)});
 else if(state.sort==="high")list.sort(function(a,b){return (best(b).price||0)-(best(a).price||0)});
 else if(state.sort==="off")list.sort(function(a,b){return offPct(b)-offPct(a)});
 else list.sort(function(a,b){return offPct(b)-offPct(a)||((best(a).price==null?1e18:best(a).price)-(best(b).price==null?1e18:best(b).price))});
 return list}
function card(p,i){var o=best(p),h=hist(p),low=h.length?Math.min.apply(null,h.map(function(x){return x.price})):null;
 var badges="";if(offPct(p)>=70)badges+='<span class="badge">🔥 HOT</span>';else if(o.price!=null&&o.price<=600)badges+='<span class="badge budget">💜 BUDGET</span>';
 if(state.q&&i===0&&o.price!=null)badges+='<span class="badge best">★ BEST PRICE</span>';
 return '<article class="card"><div class="visual">'+badges+'<span aria-hidden="true">'+esc(p.icon)+'</span></div><div class="body">'
 +'<span class="pill '+esc(o.store)+'">'+esc(o.store)+'</span><div class="name">'+esc(p.name)+'</div>'
 +'<div><span class="price">'+inr(o.price)+'</span> '+(o.mrp?'<span class="mrp">'+inr(o.mrp)+'</span> ':"")+'<span class="off">'+esc(o.off)+'</span></div>'
 +'<div class="low">'+(low!=null?'Lowest tracked: <b>'+inr(low)+'</b> · since '+esc(p.trackingSince||o.checkedOn):'Price tracking started '+esc(p.trackingSince||o.checkedOn))+'</div>'
 +'<div class="meta">Checked '+esc(o.checkedOn)+' · prices can change</div>'
 +'<div class="actions"><a class="deal" target="_blank" rel="sponsored nofollow noopener" href="'+esc(o.url)+'">Get Deal →</a><button class="hist" data-open="'+DATA.products.indexOf(p)+'">📈 History</button></div></div></article>'}
function storeUrl(s,q){return s.search.replace(/\{q\}/g,encodeURIComponent(q))}
function storeCards(q){var words=q.toLowerCase();var ranked=DATA.stores.slice().sort(function(a,b){function sc(s){return (s.tags||"").split(" ").filter(function(t){return words.indexOf(t)>-1}).length}return sc(b)-sc(a)});
 return '<div class="livegrid">'+ranked.map(function(s){var url=storeUrl(s,q);return '<article class="livecard"><div class="liveic">'+esc(s.icon)+'</div><b>'+esc(s.name)+'</b><span>Live results for “'+esc(q)+'”</span><span class="route">'+(s.affiliate?'💰 Curated deals earn commission · this search link is plain until Cuelinks':'Plain search link · commission after Cuelinks/Associates signup')+'</span><a class="deal" data-aff="'+esc(url)+'" target="_blank" rel="noopener" href="'+esc(url)+'">See prices on '+esc(s.name)+' →</a>'+(s.affiliate?'<a class="affsmall" target="_blank" rel="sponsored nofollow noopener" href="'+esc(s.affiliate)+'">💰 Shop '+esc(s.name)+' via affiliate link</a>':"")+'</article>'}).join("")+'</div>'}
function upgradeAffiliate(){document.querySelectorAll("[data-aff]").forEach(function(a){fetch("https://syedsubhani-razorpay.subhanisyed440.workers.dev/affiliate?url="+encodeURIComponent(a.dataset.aff)).then(function(r){return r.json()}).then(function(d){if(d&&d.affiliate&&d.url){a.href=d.url;a.rel="sponsored nofollow noopener"}}).catch(function(){})})}
function storeSearch(q){return storeCards(q)}
function render(){var list=filtered();$("#count").textContent=list.length+" deal"+(list.length===1?"":"s");
 $("#grid").innerHTML=list.length?list.map(card).join(""):'<div class="empty" style="grid-column:1/-1"><h3>No tracked price for “'+esc(state.q)+'” yet</h3><p>Live store results below — tap a store to see today\'s real prices and buy there.</p></div>';
 var res=$("#results");if(res){res.innerHTML=state.q?'<h2 class="sec">🔎 Results for “'+esc(state.q)+'”</h2><p class="sub">'+(list.length?list.length+' tracked deal(s) with verified prices first (★ best price), then live results from 10 stores.':'No tracked price yet — live results from 10 stores below. Prices are shown on the store, never invented here.')+'</p><h3 class="sec" style="font-size:20px">🏬 Live prices on stores</h3>'+storeCards(state.q):"";if(state.q)upgradeAffiliate()}
 document.querySelectorAll("[data-open]").forEach(function(b){b.onclick=function(){openDetail(+b.dataset.open)}});
 document.querySelectorAll(".cat").forEach(function(c){c.classList.toggle("on",c.dataset.cat===state.cat)});}
function chart(p,range){var h=hist(p);if(!h.length)return '<p>No price recorded yet — tracking started '+esc(p.trackingSince)+'. First verified price will appear here.</p>';
 var days={"1W":7,"1M":30,"6M":183}[range];var pts=h;
 if(days){var last=new Date(h[h.length-1].date);pts=h.filter(function(x){return (last-new Date(x.date))/864e5<=days});if(!pts.length)pts=[h[h.length-1]]}
 var vals=pts.map(function(x){return x.price}),min=Math.min.apply(null,vals),max=Math.max.apply(null,vals),pad=Math.max(10,(max-min)*.25);
 var W=760,H=220,L=56,R=16,T=18,B=34;
 function X(i){return pts.length===1?(L+W-R)/2:L+i*(W-L-R)/(pts.length-1)}
 function Y(v){return T+(max+pad-v)/((max-min)+2*pad)*(H-T-B)}
 var line=pts.map(function(x,i){return X(i)+","+Y(x.price)}).join(" ");
 var dots=pts.map(function(x,i){return '<circle cx="'+X(i)+'" cy="'+Y(x.price)+'" r="6" fill="#059669" stroke="#fff" stroke-width="2"><title>'+esc(x.date)+": "+inr(x.price)+'</title></circle><text x="'+X(i)+'" y="'+(Y(x.price)-13)+'" text-anchor="middle" font-weight="800" fill="#065f46">'+inr(x.price)+'</text><text x="'+X(i)+'" y="'+(H-10)+'" text-anchor="middle" font-size="12" fill="#64748b">'+esc(x.date)+'</text>'}).join("");
 return '<svg viewBox="0 0 '+W+' '+H+'" width="100%" role="img" aria-label="Price history chart">'
 +[0,.5,1].map(function(f){var y=T+f*(H-T-B);return '<line x1="'+L+'" x2="'+(W-R)+'" y1="'+y+'" y2="'+y+'" stroke="#e2e8f0"/>' }).join("")
 +(pts.length>1?'<polyline points="'+line+'" fill="none" stroke="#059669" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>':"")+dots+'</svg>'
 +(pts.length===1?'<p style="color:#64748b;margin:6px 0 0">Tracking started '+esc(p.trackingSince)+' — this is our first verified price. The graph grows every week as we record new prices. No past prices are invented.</p>':"")}
function openDetail(idx){var p=DATA.products[idx],o=best(p),h=hist(p),vals=h.map(function(x){return x.price});
 var low=vals.length?Math.min.apply(null,vals):null,high=vals.length?Math.max.apply(null,vals):null,avg=vals.length?Math.round(vals.reduce(function(a,b){return a+b},0)/vals.length):null;
 var pct=offPct(p),verdict=pct>=60?["buy","✅ Good time to buy — "+pct+"% off is a strong discount. Still confirm size/colour and final price on "+o.store+" before paying."]:pct>=40?["buy","👍 Decent deal — "+pct+"% off. Buy if you need it now; waiting may or may not beat this."]:["wait","⏳ Consider waiting / comparing — discount is modest. Check other stores below before buying."];
 var similar=DATA.products.filter(function(x){return x!==p&&x.category===p.category}).slice(0,4);
 var others=DATA.stores.filter(function(s){return !p.offers.some(function(x){return x.store===s.name})});
 var alertText=encodeURIComponent("Price drop alert please: "+p.name+" — currently "+inr(o.price)+" on "+o.store+". Deal: https://syedsubhani.in/deals/");
 $("#modal").innerHTML='<div class="mhead"><div class="mvis">'+esc(p.icon)+'</div><div><span class="pill '+esc(o.store)+'">'+esc(o.store)+'</span><h2 style="margin:8px 0 4px">'+esc(p.name)+'</h2><div><span class="price">'+inr(o.price)+'</span> '+(o.mrp?'<span class="mrp">'+inr(o.mrp)+'</span> ':"")+'<span class="off">'+esc(o.off)+'</span></div><div class="meta">Checked '+esc(o.checkedOn)+' · tracking since '+esc(p.trackingSince||o.checkedOn)+'</div></div><button class="x" id="mx" aria-label="Close">×</button></div>'
 +'<div class="statgrid"><div class="sg"><b>'+inr(low)+'</b><span>LOWEST TRACKED</span></div><div class="sg"><b>'+inr(avg)+'</b><span>AVERAGE</span></div><div class="sg"><b>'+inr(high)+'</b><span>HIGHEST TRACKED</span></div><div class="sg"><b>'+(pct?pct+"%":"—")+'</b><span>DISCOUNT NOW</span></div></div>'
 +'<h3>📈 Price history</h3><div class="range">'+["All","6M","1M","1W"].map(function(r){return '<button data-range="'+r+'" class="'+(r==="All"?"on":"")+'">'+r+'</button>'}).join("")+'</div><div class="chart" id="chart">'+chart(p,"All")+'</div>'
 +'<div class="verdict '+verdict[0]+'">'+verdict[1]+'</div>'
 +'<h3>Compare stores</h3>'+p.offers.map(function(x){return '<div class="offer"><span class="pill '+esc(x.store)+'">'+esc(x.store)+'</span><b style="color:#059669;font-size:20px">'+inr(x.price)+'</b><span class="off">'+esc(x.off)+'</span><a class="deal" target="_blank" rel="sponsored nofollow noopener" href="'+esc(x.url)+'">Get Deal →</a></div>'}).join("")
 +others.map(function(s){return '<div class="offer"><span class="pill '+esc(s.name)+'">'+esc(s.name)+'</span><span style="color:#64748b">Check live price</span><a class="deal" style="background:#0f172a" target="_blank" rel="noopener" href="'+esc(s.search.replace("{q}",encodeURIComponent(p.name)))+'">Search ↗</a></div>'}).join("")
 +'<h3>🔔 Price drop alert</h3><p style="color:#64748b">No fake signup — send yourself / us a ready message and we track it in the weekly refresh.</p><div class="alerts"><a target="_blank" rel="noopener" href="https://wa.me/?text='+alertText+'">WhatsApp alert</a><a class="mail" href="mailto:?subject='+encodeURIComponent("Price drop alert: "+p.name)+'&body='+alertText+'">Email alert</a></div>'
 +(similar.length?'<h3>Similar deals</h3><div class="similar">'+similar.map(function(x){return '<button class="sim" data-sim="'+DATA.products.indexOf(x)+'">'+esc(x.icon)+' '+esc(x.name)+'<br><b>'+inr(best(x).price)+'</b> · '+esc(best(x).off)+'</button>'}).join("")+'</div>':"");
 var dlg=$("#dlg");if(!dlg.open)dlg.showModal();
 $("#mx").onclick=function(){dlg.close()};
 document.querySelectorAll("[data-range]").forEach(function(b){b.onclick=function(){document.querySelectorAll("[data-range]").forEach(function(x){x.classList.toggle("on",x===b)});$("#chart").innerHTML=chart(p,b.dataset.range)}});
 document.querySelectorAll("[data-sim]").forEach(function(b){b.onclick=function(){openDetail(+b.dataset.sim);dlg.scrollTop=0}});}
function init(){fetch(base+"products.json?v=3").then(function(r){return r.json()}).then(function(d){DATA=d;
 var cats=["All"].concat(Array.from(new Set(d.products.map(function(p){return p.category}))));
 var icons={"All":"✨","Phones":"📱","Earbuds":"🎧","Smartwatch":"⌚","Shoes":"👟","Fashion":"👗","Home & Kitchen":"🍳","Groceries":"🥦"};
 $("#cats").innerHTML=cats.map(function(c){var n=c==="All"?d.products.length:d.products.filter(function(p){return p.category===c}).length;return '<button class="cat" data-cat="'+esc(c)+'"><span class="ic">'+(icons[c]||"🛍️")+'</span><b>'+esc(c)+'</b><span>'+n+' deals</span></button>'}).join("");
 document.querySelectorAll(".cat").forEach(function(c){c.onclick=function(){state.cat=c.dataset.cat;render();$("#deals").scrollIntoView({behavior:"smooth"})}});
 $("#store").innerHTML='<option>All</option>'+d.stores.map(function(s){return '<option>'+esc(s.name)+'</option>'}).join("");
 $("#chips").innerHTML=d.popular.map(function(q){return '<button class="chip" data-q="'+esc(q)+'">'+esc(q)+'</button>'}).join("");
 $("#suggest").innerHTML=(d.suggestions||d.popular).map(function(q){return '<option value="'+esc(q)+'">'}).join("");document.querySelectorAll(".chip").forEach(function(c){c.onclick=function(){$("#q").value=c.dataset.q;state.q=c.dataset.q;render();$("#deals").scrollIntoView({behavior:"smooth"})}});
 var priced=d.products.filter(function(p){return best(p).price!=null});
 $("#stats").innerHTML='<div class="stat"><b>'+d.products.length+'</b><span>tracked deals</span></div><div class="stat"><b>'+Math.max.apply(null,d.products.map(offPct))+'% off</b><span>biggest discount</span></div><div class="stat"><b>'+inr(Math.min.apply(null,priced.map(function(p){return best(p).price})))+'</b><span>lowest price today</span></div><div class="stat"><b>'+d.stores.length+' stores</b><span>Flipkart · Myntra · Ajio · JioMart</span></div>';
 $("#stores").innerHTML=d.stores.map(function(s){return s.affiliate?'<a class="store" target="_blank" rel="sponsored nofollow noopener" href="'+esc(s.affiliate)+'"><b>'+esc(s.icon)+' '+esc(s.name)+' 💰</b><span>Affiliate store link — shop offers →</span></a>':'<a class="store" target="_blank" rel="noopener" href="'+esc(storeUrl(s,"deals"))+'"><b>'+esc(s.icon)+' '+esc(s.name)+'</b><span>Search live prices →</span></a>'}).join("");
 var q=new URLSearchParams(location.search).get("q");if(q){state.q=cleanQ(q);$("#q").value=state.q}
 render();
 }).catch(function(){$("#grid").innerHTML='<div class="empty">Deals could not load. Please refresh.</div>'});
 $("#searchForm").onsubmit=function(e){e.preventDefault();state.q=cleanQ($("#q").value);$("#q").value=state.q;render();$("#deals").scrollIntoView({behavior:"smooth"})};
 $("#q").addEventListener("input",function(){state.q=cleanQ(this.value);if(DATA)render()});
 $("#store").onchange=function(){state.store=this.value;render()};
 $("#sort").onchange=function(){state.sort=this.value;render()};
 $("#max").onchange=function(){state.max=+this.value;render()};
 $("#dlg").addEventListener("click",function(e){if(e.target===this)this.close()});}
document.addEventListener("DOMContentLoaded",init);
})();
