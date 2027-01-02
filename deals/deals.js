(function(){
"use strict";
var mode=document.body.dataset.mode||"deals";
var base=mode==="compare"?"../":"./";
var FALLBACK={"products": [], "stores": [{"name": "Flipkart", "icon": "🛒", "affiliate": "https://fktr.in/tpxdwrx", "search": "https://www.flipkart.com/search?q={q}", "tags": "phone mobile electronics fashion home"}, {"name": "Amazon", "icon": "📦", "affiliate": "", "search": "https://www.amazon.in/s?k={q}", "tags": "phone mobile electronics home book"}, {"name": "Myntra", "icon": "👗", "affiliate": "https://myntr.it/9frMK4F", "search": "https://www.myntra.com/{q}", "tags": "fashion kurti saree jeans tshirt shoes"}, {"name": "Ajio", "icon": "🧥", "affiliate": "https://ajiio.in/rt96Jy8", "search": "https://www.ajio.com/search/?text={q}", "tags": "fashion shoes jeans"}, {"name": "JioMart", "icon": "🥦", "affiliate": "https://bitli.in/0FyDkgo", "search": "https://www.jiomart.com/search/{q}", "tags": "grocery atta dal food home"}, {"name": "Meesho", "icon": "🛍️", "affiliate": "", "search": "https://www.meesho.com/search?q={q}", "tags": "fashion kurti saree home budget"}, {"name": "Croma", "icon": "📺", "affiliate": "", "search": "https://www.croma.com/searchB?q={q}%3Arelevance&text={q}", "tags": "phone tv washing machine fridge laptop electronics"}, {"name": "Reliance Digital", "icon": "🔌", "affiliate": "", "search": "https://www.reliancedigital.in/search?q={q}", "tags": "phone tv washing machine fridge laptop electronics"}, {"name": "Vijay Sales", "icon": "🏬", "affiliate": "", "search": "https://www.vijaysales.com/search/{q}", "tags": "tv washing machine fridge ac electronics"}, {"name": "Tata CLiQ", "icon": "✨", "affiliate": "", "search": "https://www.tatacliq.com/search/?searchCategory=all&text={q}", "tags": "fashion electronics phone shoes"}], "popular": ["Nokia phone", "iPhone 15", "washing machine", "earbuds", "smartwatch", "running shoes", "kurti", "air fryer"], "suggestions": []};
var DATA=FALLBACK,state={q:"",cat:"All",store:"All",sort:mode==="compare"?"low":"trend",max:0};
var $=function(s){return document.querySelector(s)};
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function inr(n){return n==null?"Check live price":"₹"+Number(n).toLocaleString("en-IN")}
function offPct(p){var o=best(p),m=/(\d+)%/.exec(o.off||"");if(m)return +m[1];return o.mrp&&o.price?Math.round((1-o.price/o.mrp)*100):0}
function sortedOffers(p){return p.offers.slice().sort(function(a,b){return (a.price==null?1e18:a.price)-(b.price==null?1e18:b.price)})}
function relevance(p,q){if(!q)return 0;var name=p.name.toLowerCase(),hay=(name+" "+p.category+" "+p.keywords).toLowerCase(),qq=q.toLowerCase().trim();var sc=0;if(name.indexOf(qq)>-1)sc+=100;qq.split(/[^a-z0-9]+/).filter(Boolean).forEach(function(w){if(name.indexOf(w)>-1)sc+=20;else if(hay.indexOf(w)>-1)sc+=5});return sc}
function best(p){return p.offers.slice().sort(function(a,b){return (a.price==null?1e18:a.price)-(b.price==null?1e18:b.price)})[0]}
function shareText(p,o){return "🔥 Deal: "+p.name+(o.price!=null?" — "+inr(o.price)+" on "+o.store+" (checked "+o.checkedOn+")":"")+". See the deal & compare prices: https://syedsubhani.in/deals/?q="+encodeURIComponent(p.name)+" · Daily deals on Telegram: https://t.me/syeddeals"}
function hist(p){return (p.history||[]).filter(function(h){return h.price!=null})}
function cleanQ(q){q=q.trim();if(/^https?:\/\//i.test(q)){try{var u=new URL(q);q=decodeURIComponent(u.pathname).replace(/[-_/]+/g," ").replace(/\b(p|itm|dp|product|buy|online)\b/gi," ").replace(/\d{6,}/g," ").trim()}catch(e){}}return q}
function match(p,q){if(!q)return true;var hay=(p.name+" "+p.category+" "+p.keywords+" "+p.offers[0].store).toLowerCase();var syn={iphone:"phone",nokia:"phone",samsung:"phone",redmi:"phone",mobile:"phone",smartphone:"phone",watch:"smartwatch",sneakers:"shoes",tshirt:"t-shirt"};var words=q.toLowerCase().split(/[^a-z0-9]+/).filter(function(w){return w.length>2});if(!words.length)return true;return words.some(function(w){return hay.indexOf(w)>-1||(syn[w]&&hay.indexOf(syn[w])>-1)})}
function filtered(){var list=DATA.products.filter(function(p){var o=best(p);return match(p,state.q)&&(state.cat==="All"||p.category===state.cat)&&(state.store==="All"||o.store===state.store)&&(!state.max||(o.price!=null&&o.price<=state.max))});
 if(state.sort==="low")list.sort(function(a,b){return (best(a).price==null?1e18:best(a).price)-(best(b).price==null?1e18:best(b).price)});
 else if(state.sort==="high")list.sort(function(a,b){return (best(b).price||0)-(best(a).price||0)});
 else if(state.sort==="off")list.sort(function(a,b){return offPct(b)-offPct(a)});
 else list.sort(function(a,b){return offPct(b)-offPct(a)||((best(a).price==null?1e18:best(a).price)-(best(b).price==null?1e18:best(b).price))});
 if(state.q)list.sort(function(a,b){return relevance(b,state.q)-relevance(a,state.q)||((best(a).price==null?1e18:best(a).price)-(best(b).price==null?1e18:best(b).price))});
 return list}
function card(p,i){var o=best(p),h=hist(p),low=h.length?Math.min.apply(null,h.map(function(x){return x.price})):null;
 var badges="";if(offPct(p)>=40)badges+='<span class="badge">🔥 '+offPct(p)+'% OFF</span>';else if(offPct(p)>=70)badges+='<span class="badge">🔥 HOT</span>';else if(o.price!=null&&o.price<=600)badges+='<span class="badge budget">💜 BUDGET</span>';
 if(state.q&&i===0&&o.price!=null)badges+='<span class="badge best">★ BEST PRICE</span>';
 return '<article class="card"><a class="cardlink" target="_blank" rel="sponsored nofollow noopener" href="'+esc(o.url)+'"><div class="visual">'+badges+'<span aria-hidden="true">'+esc(p.icon)+'</span></div></a><div class="body">'
 +'<span class="pill '+esc(o.store)+'">'+esc(o.store)+'</span><div class="name"><a class="namelink" target="_blank" rel="sponsored nofollow noopener" href="'+esc(o.url)+'">'+esc(p.name)+'</a></div>'
 +'<div><span class="price">'+inr(o.price)+'</span> '+(o.mrp?'<span class="mrp">'+inr(o.mrp)+'</span> ':"")+'<span class="off">'+esc(o.off)+'</span></div>'
 +(p.offers.length>1?'<div class="offerlist">'+sortedOffers(p).map(function(x,j){return '<div class="orow'+(j===0&&x.price!=null?' first':'')+'"><span class="pill '+esc(x.store)+'">'+esc(x.store)+'</span><b>'+inr(x.price)+'</b>'+(j===0&&x.price!=null?'<span class="besttag">★ BEST</span>':"")+(x.rating?'<span class="rate">★ '+x.rating+'</span>':"")+'<span class="cond">'+esc(x.condition||"New")+'</span><a class="buybtn" target="_blank" rel="sponsored nofollow noopener" href="'+esc(x.url)+'">Buy →</a></div>'}).join("")+'</div>':"")
 +'<div class="low">'+(low!=null?'Lowest tracked: <b>'+inr(low)+'</b> · since '+esc(p.trackingSince||o.checkedOn):'Price tracking started '+esc(p.trackingSince||o.checkedOn))+'</div>'
 +'<div class="meta">Checked '+esc(o.checkedOn)+' · prices can change</div>'
 +'<div class="actions"><a class="deal" target="_blank" rel="sponsored nofollow noopener" href="'+esc(o.url)+'">Get Deal →</a><button class="hist" data-open="'+DATA.products.indexOf(p)+'">📈 History</button><a class="sharebtn" target="_blank" rel="noopener" aria-label="Share this deal on WhatsApp" href="https://wa.me/?text='+encodeURIComponent(shareText(p,o))+'">↗ Share deal</a></div></div></article>'}
function storeUrl(s,q){return s.search.replace(/\{q\}/g,encodeURIComponent(q))}
function storeCards(q){var words=q.toLowerCase();var scored=DATA.stores.map(function(s){var sc=(s.tags||"").split(" ").filter(function(t){return t&&words.indexOf(t)>-1}).length;return{s:s,sc:sc}}).sort(function(a,b){return b.sc-a.sc});
 var rel=scored.filter(function(x){return x.sc>0});var rest=scored.filter(function(x){return x.sc===0});
 if(!rel.length){rel=scored.slice(0,6);rest=scored.slice(6)}
 function cardHtml(x){var s=x.s,url=storeUrl(s,q);return '<article class="livecard"><div class="liveic">'+esc(s.icon)+'</div><b>'+esc(s.name)+'</b><span>“'+esc(q)+'” on '+esc(s.name)+'</span><span class="route">Tap to see today\'s prices & buy →</span><a class="deal stretch" data-aff="'+esc(url)+'" target="_blank" rel="noopener" href="'+esc(url)+'">See prices on '+esc(s.name)+' →</a></article>'}
 return '<div class="livegrid">'+rel.map(cardHtml).join("")+'</div>'
 +(rest.length?'<h3 class="sec" style="font-size:18px">More trusted platforms</h3><div class="livegrid">'+rest.map(cardHtml).join("")+'</div>':"")}
function upgradeAffiliate(){document.querySelectorAll("[data-aff]").forEach(function(a){fetch("https://syedsubhani-razorpay.subhanisyed440.workers.dev/affiliate?url="+encodeURIComponent(a.dataset.aff)).then(function(r){return r.json()}).then(function(d){if(d&&d.affiliate&&d.url){a.href=d.url;a.rel="sponsored nofollow noopener"}}).catch(function(){})})}
function storeSearch(q){return storeCards(q)}
function syncUrl(){try{var u=new URL(location.href);if(state.q)u.searchParams.set("q",state.q);else u.searchParams.delete("q");history.replaceState(null,"",u)}catch(e){}}
function render(){syncUrl();var list=DATA.products.length?filtered():[];
 var all=DATA.products.slice().sort(function(a,b){return offPct(b)-offPct(a)});
 var gridList=state.q?all.filter(function(p){return list.indexOf(p)<0}):(list.length?list:all);
 var tb=document.querySelector(".toolbar");if(tb&&tb.style)tb.style.display=(state.q&&!list.length)?"none":"";
 var dh=$("#deals");if(dh)dh.textContent=state.q?"🔥 More trending deals":"🔥 Trending deals";
 $("#count").textContent=state.q?(list.length+" tracked deal"+(list.length===1?"":"s")+" + 10 stores"):(gridList.length+" deals");
 $("#grid").innerHTML=gridList.length?gridList.map(card).join(""):'<div class="empty" style="grid-column:1/-1"><h3>Search above — 10 trusted stores are ready</h3><p>Type any product and tap a store to see today\'s prices and buy there.</p></div>';
 var res=$("#results");
 if(res){res.innerHTML=state.q?'<h2 class="sec">🔎 Results for “'+esc(state.q)+'”</h2><p class="sub">✅ Found on 10 trusted platforms below — tap any store to see today\'s prices for “'+esc(state.q)+'” and buy there.'+(list.length?' Tracked deals with verified prices are shown first (★ best price).':'')+' Prices are shown clearly on the store, never invented here.</p>'
   +(list.length?'<h3 class="sec" style="font-size:20px">⭐ Tracked deals — verified prices</h3><div class="grid">'+list.map(card).join("")+'</div>':"")
   +'<h3 class="sec" style="font-size:20px">🏬 Trusted platforms — select a store</h3>'+storeCards(state.q):"";if(state.q)upgradeAffiliate()}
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
 +'<h3>Compare stores — lowest first</h3>'+sortedOffers(p).map(function(x,j){return '<div class="offer"><span class="pill '+esc(x.store)+'">'+esc(x.store)+'</span><b style="color:#059669;font-size:20px">'+inr(x.price)+'</b><span class="off">'+esc(x.off)+'</span><a class="deal" target="_blank" rel="sponsored nofollow noopener" href="'+esc(x.url)+'">Get Deal →</a></div>'}).join("")
 +others.map(function(s){return '<div class="offer"><span class="pill '+esc(s.name)+'">'+esc(s.name)+'</span><span style="color:#64748b">Check live price</span><a class="deal" style="background:#0f172a" target="_blank" rel="noopener" href="'+esc(s.search.replace("{q}",encodeURIComponent(p.name)))+'">Search ↗</a></div>'}).join("")
 +'<h3>↗ Share this deal</h3><div class="alerts"><a target="_blank" rel="noopener" href="https://wa.me/?text='+encodeURIComponent(shareText(p,o))+'">Share on WhatsApp</a><a target="_blank" rel="noopener" href="https://t.me/share/url?url='+encodeURIComponent("https://syedsubhani.in/deals/?q="+encodeURIComponent(p.name))+'&text='+encodeURIComponent(shareText(p,o))+'">Share on Telegram</a><a target="_blank" rel="noopener" href="https://t.me/syeddeals">✈️ Join @syeddeals</a></div>'
 +'<h3>🔔 Price drop alert</h3><p style="color:#64748b">No fake signup — send yourself / us a ready message and we track it in the weekly refresh.</p><div class="alerts"><a target="_blank" rel="noopener" href="https://wa.me/?text='+alertText+'">WhatsApp alert</a><a class="mail" href="mailto:?subject='+encodeURIComponent("Price drop alert: "+p.name)+'&body='+alertText+'">Email alert</a></div>'
 +(similar.length?'<h3>Similar deals</h3><div class="similar">'+similar.map(function(x){return '<button class="sim" data-sim="'+DATA.products.indexOf(x)+'">'+esc(x.icon)+' '+esc(x.name)+'<br><b>'+inr(best(x).price)+'</b> · '+esc(best(x).off)+'</button>'}).join("")+'</div>':"");
 var dlg=$("#dlg");if(!dlg.open)dlg.showModal();
 $("#mx").onclick=function(){dlg.close()};
 document.querySelectorAll("[data-range]").forEach(function(b){b.onclick=function(){document.querySelectorAll("[data-range]").forEach(function(x){x.classList.toggle("on",x===b)});$("#chart").innerHTML=chart(p,b.dataset.range)}});
 document.querySelectorAll("[data-sim]").forEach(function(b){b.onclick=function(){openDetail(+b.dataset.sim);dlg.scrollTop=0}});}
function init(){fetch(base+"products.json?v=5").then(function(r){return r.json()}).then(function(d){DATA=d;
 var cats=["All"].concat(Array.from(new Set(d.products.map(function(p){return p.category}))));
 var icons={"All":"✨","Phones":"📱","Earbuds":"🎧","Smartwatch":"⌚","Shoes":"👟","Fashion":"👗","Home & Kitchen":"🍳","Groceries":"🥦"};
 $("#cats").innerHTML=cats.map(function(c){var n=c==="All"?d.products.length:d.products.filter(function(p){return p.category===c}).length;return '<button class="cat" data-cat="'+esc(c)+'"><span class="ic">'+(icons[c]||"🛍️")+'</span><b>'+esc(c)+'</b><span>'+n+' deals</span></button>'}).join("");
 document.querySelectorAll(".cat").forEach(function(c){c.onclick=function(){state.cat=c.dataset.cat;state.q="";$("#q").value="";render();$("#deals").scrollIntoView({behavior:"smooth"})}});
 $("#store").innerHTML='<option>All</option>'+d.stores.map(function(s){return '<option>'+esc(s.name)+'</option>'}).join("");
 $("#chips").innerHTML=d.popular.map(function(q){return '<button class="chip" data-q="'+esc(q)+'">'+esc(q)+'</button>'}).join("");
 $("#suggest").innerHTML=(d.suggestions||d.popular).map(function(q){return '<option value="'+esc(q)+'">'}).join("");document.querySelectorAll(".chip").forEach(function(c){c.onclick=function(){$("#q").value=c.dataset.q;state.q=c.dataset.q;render();requestAnimationFrame(function(){$("#results").scrollIntoView({behavior:"smooth",block:"start"})})}});
 var priced=d.products.filter(function(p){return best(p).price!=null});
 $("#stats").innerHTML='<div class="stat"><b>'+d.products.length+'</b><span>tracked deals</span></div><div class="stat"><b>'+Math.max.apply(null,d.products.map(offPct))+'% off</b><span>biggest discount</span></div><div class="stat"><b>'+inr(Math.min.apply(null,priced.map(function(p){return best(p).price})))+'</b><span>lowest price today</span></div><div class="stat"><b>'+d.stores.length+' stores</b><span>Flipkart · Myntra · Ajio · JioMart</span></div>';
 $("#stores").innerHTML=d.stores.map(function(s){return s.affiliate?'<a class="store" target="_blank" rel="sponsored nofollow noopener" href="'+esc(s.affiliate)+'"><b>'+esc(s.icon)+' '+esc(s.name)+' 💰</b><span>Affiliate store link — shop offers →</span></a>':'<a class="store" target="_blank" rel="noopener" href="'+esc(storeUrl(s,"deals"))+'"><b>'+esc(s.icon)+' '+esc(s.name)+'</b><span>Search live prices →</span></a>'}).join("");
 var q=new URLSearchParams(location.search).get("q");if(q){state.q=cleanQ(q);$("#q").value=state.q}
 render();
 }).catch(function(){DATA=FALLBACK;var q2=new URLSearchParams(location.search).get("q");if(q2){state.q=cleanQ(q2);$("#q").value=state.q}render()});
 $("#searchForm").onsubmit=function(e){e.preventDefault();state.q=cleanQ($("#q").value)||"deals";$("#q").value=state.q==="deals"?"":state.q;render();requestAnimationFrame(function(){$("#results").scrollIntoView({behavior:"smooth",block:"start"})})};
 $("#q").addEventListener("input",function(){state.q=cleanQ(this.value);render()});
 $("#store").onchange=function(){state.store=this.value;render()};
 $("#sort").onchange=function(){state.sort=this.value;render()};
 $("#max").onchange=function(){state.max=+this.value;render()};
 $("#dlg").addEventListener("click",function(e){if(e.target===this)this.close()});}
document.addEventListener("DOMContentLoaded",init);
})();
