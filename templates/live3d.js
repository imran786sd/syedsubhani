/* Live animated mini-3D worlds for template previews.
   Canvas 2D pseudo-3D: perspective room, depth parallax, playful physics,
   cinematic camera path, morphing portal, particles and tap hotspots.
   Only visible canvases animate (IntersectionObserver + one shared rAF).
   Reduced-motion / save-data / weak devices get a rich static frame. */
(function(){
'use strict';
var REDUCED=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
var SAVE=!!(navigator.connection&&navigator.connection.saveData);
var WEAK=(navigator.hardwareConcurrency||8)<=4||(navigator.deviceMemory||8)<=4;
var STATIC=REDUCED||SAVE;
var FPS=WEAK?24:34, FRAME=1000/FPS;

/* ---- creative worlds: unexpected concept per sector ---- */
var WORLDS={
'salon':['Mirror Galaxy','Step in. Leave as the main character.','✂️💄🪞✨💇'],
'gym':['Gravity Playground','Where heavy things learn to fly.','🏋️💪🔥⚡🥤'],
'clinic':['Pulse Garden','Calm care, growing around you.','🩺💓🌿💊✨'],
'restaurant':['Steam Theatre','Every plate makes an entrance.','🍽️🍛🔥🌶️🥘'],
'kirana':['Orbit Bazaar','Your daily needs, in perfect orbit.','🛒🥛🍞🧺✨'],
'tuition':['Constellation Classroom','Small stars. Big marks.','📚✏️🌟🧮🎓'],
'budget-tracker':['Money Weather','See your rupees change seasons.','💰📊🌦️🎯💳'],
'rental':['Key Constellation','Every door, one glowing key.','🔑🏠✨📍🛋️'],
'cafe':['Cloud Roastery','Coffee brewed above the clouds.','☕☁️🥐✨🎵'],
'bakery':['Golden Oven Atelier','Warm bread, rising like sunrise.','🥐🍞🧁🔥✨'],
'pharmacy':['Healing Observatory','The right medicine, right on time.','💊🌿💚🩹✨'],
'dental-clinic':['Pearl Studio','Smiles polished like pearls.','🦷✨😁💎🪥'],
'physiotherapy':['Motion River','Movement that flows back to you.','🌊💪🦵✨🧘'],
'veterinary':['Paw Planet','A tiny planet run by happy pets.','🐶🐱🐾💚✨'],
'pet-grooming':['Bubble Spa Orbit','Bubbles, bows and wagging tails.','🫧🐩✂️🎀🐾'],
'hotel':['Moonlight Lobby','Check in to a softer night.','🏨🌙🛎️✨🥂'],
'lodge':['Lantern Courtyard','Rest where the lanterns glow.','🏮🛏️🌿✨☕'],
'travel-agency':['Paper-Plane Atlas','Fold a map. Fly anywhere.','✈️🗺️🧳🌍✨'],
'taxi-fleet':['Neon River Roads','The city flows. You glide.','🚕🌃⚡📍✨'],
'driving-school':['Confidence Circuit','First gear to full confidence.','🚗🛣️🎓✨🔑'],
'coaching-institute':['Rank Rocket Lab','Launch pads for top ranks.','🚀📚🎯🏆✨'],
'school':['Wonder Campus','Curiosity grows here daily.','🏫🎒🌈📚✨'],
'preschool':['Rainbow Playground','Learning begins with play.','🌈🧸🎨🔤✨'],
'library':['Whispering Stacks','Books that lean in and whisper.','📖🕯️🌙📚✨'],
'bookstore':['Chapter Maze','Get happily lost in stories.','📚🔖☕✨🗝️'],
'mobile-repair':['Circuit Clinic','Broken screens, reborn bright.','📱🔧⚡🔋✨'],
'electronics-repair':['Voltage Workshop','We speak fluent circuit.','🔌⚡🛠️📺✨'],
'computer-service':['Pixel Hospital','Sick laptops, speedy recovery.','💻🩺⚡🖱️✨'],
'cctv-service':['Guardian Grid','Eyes that never blink.','📷🛡️👁️🔐✨'],
'plumbing':['Aqua Labyrinth','Water, tamed beautifully.','🚿💧🔧🌊✨'],
'electrician':['Lightning Atelier','Power, crafted safely.','💡⚡🔌✨🛠️'],
'carpentry':['Timber Symphony','Wood that sings in shapes.','🪵🔨🪑✨📐'],
'painting-service':['Colour Monsoon','Walls refreshed like rain.','🎨🌈🖌️🏠✨'],
'interior-design':['Dream Room Machine','Walk through tomorrow, today.','🛋️✨🪴💡🎨'],
'construction':['Skyline Forge','We raise tomorrow, floor by floor.','🏗️🧱🏙️⚙️✨'],
'real-estate':['Doorway Atlas','Find the door that feels like home.','🏠🔑📍🌿✨'],
'lawyer':['Scales of Dawn','Clarity when it matters most.','⚖️📜✨🏛️🔏'],
'accounting':['Ledger Lighthouse','Numbers that guide you home.','🧾📊💡🧮✨'],
'insurance-agent':['Shield Garden','Protection that grows with family.','🛡️🌿👨‍👩‍👧✨💚'],
'loan-agent':['Bridge to Yes','Cross over to your plans.','🌉💰🔑✨📈'],
'photography':['Frozen Light Studio','Moments, caught mid-glow.','📷✨🌅🎞️💫'],
'wedding-planner':['Petal Palace','Your day, blooming in 3D.','💍🌸✨🥂🎉'],
'event-management':['Confetti Control Room','Chaos, choreographed.','🎉🎤✨🎈🥳'],
'catering':['Feast Conveyor','Hot, fresh, unforgettable.','🍽️🔥🥘✨🎂'],
'laundry':['Bubble Cloud Factory','Clothes come back cloud-soft.','👕🫧☁️✨🧺'],
'dry-cleaning':['Garment Observatory','Delicates handled like stars.','👔✨🧥🌙🫧'],
'tailoring-boutique':['Thread Constellation','Stitched to your story.','🧵👗✂️✨🪡'],
'jewellery-shop':['Gem Vault Galaxy','Light, cut into treasure.','💎✨👑💍🌟'],
'optical-shop':['Lens Observatory','See the world in focus.','👓🔭✨👁️🌈'],
'footwear-shop':['Cloudstep Arcade','Walk on engineered clouds.','👟☁️⚡🏃✨'],
'clothing-store':['Runway Orbit','New drops, zero gravity.','👗👕✨🛍️🌟'],
'furniture-shop':['Floating Living Room','Sofas that hover. Homes that land.','🛋️🪑🪴✨💡'],
'hardware-shop':['Toolbox Universe','Every bolt has a home.','🔩🔨🧰⚙️✨'],
'paint-shop':['Pigment Planet','A planet painted your colour.','🎨🪐🌈🖌️✨'],
'electrical-shop':['Current Bazaar','Bright ideas, stocked daily.','💡🔌⚡🧰✨'],
'farm-agriculture':['Emerald Seasons','Four seasons in one scroll.','🌾🚜🌱☀️💧'],
'dairy':['Morning Milk River','From dawn farm to your door.','🥛🐄🌅🧈✨'],
'poultry-farm':['Sunrise Coop','Fresh eggs at first light.','🥚🐔🌅🌾✨'],
'fishery':['Silver Tide Market','The catch, still sparkling.','🐟🌊🎣✨🧊'],
'nursery-garden':['Pocket Jungle','A jungle that fits your balcony.','🌿🪴🌸🦋✨'],
'florist':['Petal Weather','Forecast: flowers, everywhere.','🌸💐🦋✨🌷'],
'gift-shop':['Surprise Vault','Open happiness, gift-wrapped.','🎁🎀✨🥳💝'],
'toy-shop':['Wonder Toybox','Imagination, batteries included.','🧸🚀🎈✨🪀'],
'sports-shop':['Victory Arena','Gear up. Game on.','🏏⚽🏆👟✨'],
'cycle-shop':['Wind Tunnel Wheels','Ride the invisible wind.','🚲💨🌿⚡✨'],
'bike-service':['Throttle Lab','Your bike, tuned like music.','🏍️🔧⚡🏁✨'],
'car-service':['Pit-Stop Palace','In rough. Out roaring.','🚗🔧🏁✨🛞'],
'car-wash':['Rainbow Rain Tunnel','A monsoon of shine.','🚗🌈🫧💦✨'],
'garage-workshop':['Engine Cathedral','Where engines confess and heal.','⚙️🔧🚗🔥✨'],
'tyre-shop':['Grip Galaxy','Grip that holds the road.','🛞🌌⚡🏁✨'],
'petrol-pump':['Energy Oasis','Fuel up under neon skies.','⛽⚡🌃✨🚗'],
'gas-agency':['Blue Flame Kitchen','Safe flame, happy kitchens.','🔥🍳💙✨🏠'],
'water-supply':['Crystal Current','Pure water, on schedule.','💧🌊🧊✨🚰'],
'courier':['Parcel Rocket Network','Packages with wings.','📦🚀📍✨🗺️'],
'logistics':['Moving City Grid','A city that moves for you.','🚚📦🌃🗺️✨'],
'warehouse':['Infinite Shelf City','Shelves that stretch to horizon.','🏭📦🗄️✨🚜'],
'printing-press':['Ink Volcano','Ideas erupt in colour.','🖨️🌋🎨📄✨'],
'cyber-cafe':['Neon Terminal','Plug in. Level up.','💻🎮☕⚡✨'],
'makeup-artist':['Glow Laboratory','Glow, mixed like magic.','💄✨🪞🌸💫'],
'spa':['Stillwater Temple','Silence you can soak in.','🧖🌿🕯️💧✨'],
'yoga-studio':['Breath Observatory','Breathe in the sky.','🧘🌅🌿✨🕉️'],
'dance-academy':['Rhythm Observatory','Gravity optional. Groove mandatory.','💃🎵✨🪩🌟'],
'music-academy':['Melody Greenhouse','Notes grow into songs.','🎵🎹🌿🎸✨'],
'martial-arts':['Discipline Dojo','Strength with a quiet mind.','🥋💪🔥✨🎯'],
'swimming-pool':['Aqua Cathedral','Dive into blue light.','🏊💙🌊✨🫧'],
'hostel':['Backpacker Moonbase','Sleep, meet, explore, repeat.','🛏️🌙🎒✨☕'],
'pg-accommodation':['Cosy Orbit Homes','A room that feels like yours.','🛏️🏠✨🍲🔑'],
'marriage-hall':['Celebration Palace','A thousand lights, one yes.','💒✨🌸🥂🎉'],
'ngo-trust':['Kindness Constellation','Small acts. Bright sky.','💚🌟🤲🌿✨'],
'apartment-society':['Vertical Village','Neighbours, notices, harmony.','🏢🌿👋✨🔔'],
'parking':['Puzzle Parking Tower','Every car finds its square.','🅿️🚗🧩✨📍'],
'security-agency':['Silent Shield Grid','Calm streets. Watchful eyes.','🛡️👁️🔐✨🌃'],
'housekeeping':['Sparkle Squad HQ','Homes reset to shine.','🧹✨🏠🫧🌿'],
'pest-control':['Invisible Fortress','Pests out. Peace in.','🛡️🏠🌿✨🔐'],
'packers-movers':['Floating Home Journey','Your home, gently airborne.','📦🚚🏠✨🗺️'],
'sweet-shop':['Sugar Jewel Box','Sweets that sparkle back.','🍬🍮✨🎁💎'],
'juice-shop':['Citrus Waterfall','Freshness, poured in colour.','🧃🍊🌈💦✨'],
'cloud-kitchen':['Sky Kitchen','Cooked in clouds, delivered hot.','☁️🍳🔥🛵✨'],
'wholesale-grocery':['Abundance Warehouse','Bulk savings, beautifully stacked.','🧺📦🥫✨💰'],
'medical-lab':['Micro Universe','Tiny worlds, clear answers.','🔬🧬✨💉🌌']};
var CATWORLDS={
'Hero':['Launch Portal','A first screen with gravity.','🚀✨🌌💫🎯'],
'Landing':['Conversion Comet','Visitors in. Customers out.','☄️🎯✨💰🌟'],
'Pricing':['Crystal Price Towers','Three towers. One obvious choice.','💎🏰✨📊👑'],
'FAQ':['Answer Observatory','Questions orbit. Answers land.','❓🔭✨💬🌟'],
'Testimonials':['Applause Galaxy','Real voices, shining loud.','⭐💬✨👏🌌'],
'Features':['Superpower Arcade','Every feature, playable.','⚡🎮✨🔋🏆'],
'CTA':['Magnet Moment','The click they cannot resist.','🧲✨🚀💥🎯'],
'Footer':['Basecamp Footer','Every journey ends organised.','🏕️🧭✨🔗🌙'],
'Login':['Velvet Gate','A door that welcomes you back.','🔐✨🌙👋💫'],
'Dashboard':['Command Observatory','Your business, from orbit.','📊🛰️✨📈🎛️'],
'Ecommerce':['Floating Bazaar','Products with zero gravity.','🛍️👟🎧✨⌚'],
'Portfolio':['Gallery in Orbit','Work that pulls people closer.','🎨📸✨🌌🏆'],
'Blog':['Story Greenhouse','Ideas growing in public.','📝🌿✨☕📈'],
'Contact':['Open Door Studio','Say hello. We are listening.','👋💬✨📍☕'],
'Gallery':['Light Museum','Moments, framed in glow.','🖼️✨🌅📸💫'],
'Stats':['Number Constellation','Proof, written in stars.','🔢🌟📈✨🏆'],
'Team':['Crew Constellation','People behind the magic.','👥🌟✨💪🎯'],
'Newsletter':['Inbox Garden','One useful email, weekly.','✉️🌿✨☕📬'],
'Checkout':['Golden Checkout','Pay in seconds, smile longer.','💳✨🛍️🔐🎉'],
'Onboarding':['First Steps Rocket','From signup to liftoff.','🚀👣✨🎉🗺️']};
function concept(t){
 var w=(t.biz&&WORLDS[t.biz.slug])||CATWORLDS[t.cat]||CATWORLDS.Hero;
 return {name:w[0],tag:w[1],icons:Array.from(w[2])};
}
function seedRand(s){return function(){s|=0;s=s+0x6D2B79F5|0;var x=Math.imul(s^s>>>15,1|s);x=x+Math.imul(x^x>>>7,61|x)^x;return((x^x>>>14)>>>0)/4294967296}}
function hexA(hex,a){var n=parseInt(hex.slice(1),16);return 'rgba('+(n>>16&255)+','+(n>>8&255)+','+(n&255)+','+a+')'}
function rr(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()}
function fit(c,text,maxW){return text}function fitFont(c,text,maxW,weight,base,family){let fs=base;c.font=weight+' '+fs+'px '+(family||'Inter,system-ui,sans-serif');while(fs>8&&c.measureText(text).width>maxW){fs*=.92;c.font=weight+' '+fs+'px '+(family||'Inter,system-ui,sans-serif')}return fs}

var states=new WeakMap(),visible=new Set(),raf=0,last=0;
var io=('IntersectionObserver' in window)?new IntersectionObserver(function(es){
 es.forEach(function(e){var st=states.get(e.target);if(!st)return;
  st.on=e.isIntersecting;if(e.isIntersecting){visible.add(st);draw(st,performance.now())}else visible.delete(st);});
 kick();
},{rootMargin:'140px'}):null;

function makeState(cv,t,large){
 var con=concept(t),rnd=seedRand((t.id||7)*7919+13);
 var parts=[],n=WEAK?22:42;
 for(var i=0;i<n;i++)parts.push({x:rnd(),y:rnd(),z:.25+rnd()*.75,r:.8+rnd()*2.2,p:rnd()*6.28});
 var orbs=[];
 for(var j=0;j<7;j++)orbs.push({ax:.52+rnd()*.42,ay:.14+rnd()*.55,z:.35+rnd()*.65,x:0,y:0,vx:0,vy:0,p:rnd()*6.28,icon:con.icons[j%con.icons.length]});
 return {cv:cv,t:t,con:con,large:!!large,on:false,px:0,py:0,tx:0,ty:0,parts:parts,orbs:orbs,
  hot:[],burst:[],active:-1,activeAt:0,seed:rnd()*10};
}
function mount(cv,t,large){
 if(!cv||!t)return;
 var old=states.get(cv);if(old){visible.delete(old);if(io)io.unobserve(cv)}
 var st=makeState(cv,t,large);states.set(cv,st);
 cv.setAttribute('role','img');
 cv.setAttribute('aria-label',st.con.name+' — live animated 3D preview of '+t.title+'. '+st.con.tag);
 if(!cv.dataset.liveBound){cv.dataset.liveBound='1';
  cv.addEventListener('pointermove',function(e){var s=states.get(cv);if(!s)return;var r=cv.getBoundingClientRect();
   s.tx=((e.clientX-r.left)/r.width-.5)*2;s.ty=((e.clientY-r.top)/r.height-.5)*2;});
  cv.addEventListener('pointerleave',function(){var s=states.get(cv);if(s){s.tx=0;s.ty=0}});
  cv.addEventListener('click',function(e){var s=states.get(cv);if(!s)return;var r=cv.getBoundingClientRect();
   var x=e.clientX-r.left,y=e.clientY-r.top;
   for(var i=0;i<s.hot.length;i++){var h=s.hot[i];
    if(Math.hypot(x-h.x,y-h.y)<Math.max(26,h.r+12)){e.stopPropagation();e.preventDefault();
     s.active=i;s.activeAt=performance.now();burst(s,h.x,h.y);if(navigator.vibrate)navigator.vibrate(15);draw(s,performance.now());return;}}},true);
 }
 if(io)io.observe(cv);else{st.on=true;visible.add(st)}
 draw(st,performance.now());kick();
}
function burst(st,x,y){for(var i=0;i<30;i++){var a=i/30*6.283;st.burst.push({x:x,y:y,vx:Math.cos(a)*(1.4+Math.random()*3.6),vy:Math.sin(a)*(1.4+Math.random()*3.6)-.8,life:1.25})}}
function kick(){if(STATIC||raf||!visible.size)return;raf=requestAnimationFrame(loop)}
function loop(now){
 raf=0;
 if(document.hidden||!visible.size)return;
 if(now-last>=FRAME){last=now;visible.forEach(function(st){if(st.on)draw(st,now)})}
 raf=requestAnimationFrame(loop);
}
document.addEventListener('visibilitychange',function(){if(!document.hidden)kick()});

function draw(st,now){
 var cv=st.cv,t=st.t,con=st.con;
 var w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return;
 var dpr=Math.min(window.devicePixelRatio||1,st.large?1.75:1.5);
 if(WEAK)dpr=Math.min(dpr,1.25);
 var W=Math.round(w*dpr),H=Math.round(h*dpr);
 if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H}
 var c=cv.getContext('2d');c.setTransform(dpr,0,0,dpr,0,0);
 var time=STATIC?2.4:now/1000+st.seed;
 st.px+=(st.tx-st.px)*.06;st.py+=(st.ty-st.py)*.06;
 var px=st.px,py=st.py,c1=t.c1||'#7c3aed',c2=t.c2||'#06b6d4';
 var u=Math.min(w/640,h/400); /* design unit */
 /* colour world */
 var g=c.createLinearGradient(0,0,w,h);
 g.addColorStop(0,'#070714');g.addColorStop(.55,'#0b0b1e');g.addColorStop(1,'#05050c');
 c.fillStyle=g;c.fillRect(0,0,w,h);
 glow(c,w*.78+px*-14,h*.22+py*-10,w*.55,c1,.5);
 glow(c,w*.12+px*10,h*.92,w*.5,c2,.42);
 glow(c,w*.55,h*.55,w*.34,c2,.2);
 /* aurora ribbons */
 for(var rib=0;rib<3;rib++){
  c.beginPath();
  for(var x=0;x<=w;x+=14){
   var y=h*(.13+rib*.09)+Math.sin(x/w*5+time*.7+rib*1.7)*h*.035+py*6*(rib+1);
   x===0?c.moveTo(x,y):c.lineTo(x,y);
  }
  c.strokeStyle=hexA(rib%2?c2:c1,.20-rib*.045);c.lineWidth=(16-rib*4)*u+4;c.lineCap='round';c.stroke();
 }
 /* particles (depth) */
 st.parts.forEach(function(p){
  var tw=.45+.55*Math.abs(Math.sin(time*1.4+p.p));
  var x=((p.x+time*.006*p.z)%1)*w+px*-16*p.z;
  var y=p.y*h+Math.sin(time*.8+p.p)*5*p.z+py*-10*p.z;
  c.beginPath();c.arc(x,y,p.r*u*1.4,0,6.283);
  c.fillStyle='rgba(255,255,255,'+(.16+.5*tw*p.z)+')';c.fill();
 });
 /* perspective room / storefront */
 var vx=w*.66+px*-10,vy=h*.46+py*-7; /* vanishing point */
 var bw=w*.34,bh=h*.52,bx=vx-bw/2,by=vy-bh/2;
 /* side walls */
 poly(c,[[0,0],[bx,by],[bx,by+bh],[0,h]],'rgba(255,255,255,.045)');
 poly(c,[[w,0],[bx+bw,by],[bx+bw,by+bh],[w,h]],hexA(c1,.10));
 poly(c,[[0,0],[w,0],[bx+bw,by],[bx,by]],'rgba(255,255,255,.03)');
 /* back wall glass */
 var wg=c.createLinearGradient(bx,by,bx+bw,by+bh);
 wg.addColorStop(0,hexA(c1,.34));wg.addColorStop(1,hexA(c2,.22));
 rr(c,bx,by,bw,bh,18*u);c.fillStyle=wg;c.fill();
 c.strokeStyle='rgba(255,255,255,.35)';c.lineWidth=1.2;c.stroke();
 /* window mullions */
 c.strokeStyle='rgba(255,255,255,.16)';c.lineWidth=1;
 for(var m=1;m<4;m++){line(c,bx+bw*m/4,by+6,bx+bw*m/4,by+bh-6)}
 line(c,bx+6,by+bh*.42,bx+bw-6,by+bh*.42);
 /* floor grid rushing toward viewer */
 var horizon=by+bh;
 for(var f=0;f<9;f++){
  var p=((f/9)+(STATIC?0:(time*.14)%(1/9)))%1;
  var y=horizon+Math.pow(p,1.7)*(h-horizon);
  c.strokeStyle=hexA(c2,.08+p*.30);c.lineWidth=1+p*1.6;
  line(c,0,y,w,y);
 }
 for(var s=-6;s<=6;s++){
  c.strokeStyle=hexA(c1,.16);c.lineWidth=1;
  line(c,vx+s*bw*.09,horizon,vx+s*w*.16,h);
 }
 /* morphing portal + hero object */
 var cx=vx,cy=vy-h*.015,pr=Math.min(bw,bh)*.34*(1+Math.sin(time*1.6)*.035);
 blob(c,cx+px*-8,cy+py*-6,pr*1.22,time,c1,c2);
 ring(c,cx,cy,pr*1.08,time*.7,c1,.75,2.2*u);
 ring(c,cx,cy,pr*.88,-time*.95,c2,.65,1.6*u);
 var hg=c.createRadialGradient(cx-pr*.3,cy-pr*.35,pr*.1,cx,cy,pr);
 hg.addColorStop(0,'rgba(255,255,255,.92)');hg.addColorStop(.45,hexA(c1,.88));hg.addColorStop(1,hexA(c2,.92));
 c.beginPath();c.arc(cx,cy,pr,0,6.283);c.fillStyle=hg;c.fill();
 c.save();c.shadowColor='rgba(0,0,0,.35)';c.shadowBlur=18*u;c.shadowOffsetY=8*u;
 c.font=(pr*1.05)+'px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';
 c.textAlign='center';c.textBaseline='middle';
 c.fillText(con.icons[0],cx,cy+Math.sin(time*2)*pr*.05);c.restore();
 /* orbiting satellite */
 var oa=time*1.15,ox=cx+Math.cos(oa)*pr*1.45,oy=cy+Math.sin(oa)*pr*.52;
 c.beginPath();c.arc(ox,oy,pr*.20,0,6.283);c.fillStyle='rgba(10,10,24,.72)';c.fill();
 c.strokeStyle='rgba(255,255,255,.5)';c.stroke();
 c.font=(pr*.30)+'px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';
 c.fillText(con.icons[1%con.icons.length],ox,oy+1);
 /* cinematic camera path */
 var path=[[w*.06,h*.88],[w*.30,h*.72],[w*.50,h*.82],[w*.66,h*.62],[cx,cy+pr*1.25]];
 c.beginPath();c.moveTo(path[0][0],path[0][1]);
 c.bezierCurveTo(path[1][0],path[1][1],path[2][0],path[2][1],path[3][0],path[3][1]);
 c.quadraticCurveTo(path[3][0]+w*.05,path[3][1]-h*.08,path[4][0],path[4][1]);
 c.setLineDash([2,7]);c.lineDashOffset=STATIC?0:-time*26;
 c.strokeStyle='rgba(255,255,255,.55)';c.lineWidth=1.6;c.stroke();c.setLineDash([]);
 var cp=STATIC?.62:(time*.11)%1,pt=bez(path,cp);
 glow(c,pt[0],pt[1],34*u,'#ffffff',.8);
 c.beginPath();c.arc(pt[0],pt[1],4.5*u+1.5,0,6.283);c.fillStyle='#fff';c.fill();
 /* playful physics orbs */
 st.orbs.forEach(function(o,i){
  var anchorX=o.ax*w+px*-26*o.z,anchorY=o.ay*h+Math.sin(time*1.3+o.p)*10*o.z+py*-16*o.z;
  if(!o.x){o.x=anchorX;o.y=anchorY}
  o.vx+=(anchorX-o.x)*.045;o.vy+=(anchorY-o.y)*.045;
  o.vx*=.82;o.vy*=.82;o.x+=o.vx;o.y+=o.vy;
  var r=(13+o.z*17)*u*(st.large?1.15:1);
  var og=c.createRadialGradient(o.x-r*.35,o.y-r*.4,r*.15,o.x,o.y,r);
  og.addColorStop(0,'rgba(255,255,255,.34)');og.addColorStop(1,hexA(i%2?c2:c1,.30));
  c.beginPath();c.arc(o.x,o.y,r,0,6.283);c.fillStyle=og;c.fill();
  c.strokeStyle='rgba(255,255,255,.38)';c.lineWidth=1;c.stroke();
  c.font=(r*1.05)+'px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';
  c.fillText(o.icon,o.x,o.y+1);
 });
 /* typography (left, cinematic) */
 var tx=w*.055+px*7,ty=h*.16+py*5;
 c.textAlign='left';c.textBaseline='alphabetic';
 c.font='700 '+Math.max(9,11*u)+'px Inter,system-ui,sans-serif';
 c.fillStyle=hexA(c1,1);
 var eyebrow=(t.biz?t.biz.name.toUpperCase()+' · LIVE 3D WORLD':(t.cat+' · '+t.anim).toUpperCase());
 fitFont(c,spaced(eyebrow),w*.52,'700',Math.max(9,11*u));c.fillText(spaced(eyebrow),tx,ty);
 var words=con.name.split(' '),mid=Math.ceil(words.length/2);
 var l1=words.slice(0,mid).join(' '),l2=words.slice(mid).join(' ');
 var fs=Math.min(w*.105,h*.17)*(st.large?1.05:1);
 c.font='850 '+fs+'px Inter,system-ui,sans-serif';
 c.fillStyle='#fff';c.shadowColor='rgba(0,0,0,.45)';c.shadowBlur=16*u;c.shadowOffsetY=4*u;
 fitFont(c,l1,w*.48,'850',fs);c.fillText(l1,tx,ty+fs*1.08);c.font='850 '+fs+'px Inter,system-ui,sans-serif';
 if(l2){var tg=c.createLinearGradient(tx,0,tx+w*.42,0);tg.addColorStop(0,c1);tg.addColorStop(1,c2);
  c.fillStyle=tg;fitFont(c,l2,w*.48,'850',fs);c.fillText(l2,tx,ty+fs*2.08);c.font='850 '+fs+'px Inter,system-ui,sans-serif';}
 c.shadowBlur=0;c.shadowOffsetY=0;
 var tagFs=Math.max(12.5,16.5*u),tagLh=Math.max(16,22*u);
 c.font='600 '+tagFs+'px Inter,system-ui,sans-serif';
 var tagY=ty+fs*(l2?2.52:1.55),tagLines=wrapLines(c,con.tag,w*.42,h<260?2:3);
 var tagW=0;tagLines.forEach(function(l){tagW=Math.max(tagW,c.measureText(l).width)});
 rr(c,tx-9*u,tagY-tagFs-7*u,tagW+18*u,tagLines.length*tagLh+12*u,12*u);
 c.fillStyle='rgba(5,5,14,.55)';c.fill();
 c.strokeStyle='rgba(255,255,255,.18)';c.lineWidth=1;c.stroke();
 c.fillStyle='rgba(255,255,255,.94)';
 tagLines.forEach(function(l,i){c.fillText(l,tx,tagY+i*tagLh)});
 /* CTA pill */
 var ctaY=h*.80,ctaW=Math.min(w*.34,168*u+54),ctaH=Math.max(28,38*u);
 var cg=c.createLinearGradient(tx,0,tx+ctaW,0);cg.addColorStop(0,c1);cg.addColorStop(1,c2);
 rr(c,tx,ctaY,ctaW,ctaH,ctaH/2);c.fillStyle=cg;c.fill();
 c.font='800 '+Math.max(10.5,13.5*u)+'px Inter,system-ui,sans-serif';c.fillStyle='#fff';c.textAlign='center';
 c.fillText(t.biz?'Enter the world →':'Open template →',tx+ctaW/2,ctaY+ctaH*.66);
 c.textAlign='left';
 /* service / price glass cards + hotspots */
 var services=(t.biz&&t.biz.services)?t.biz.services.slice(0,3):
   [[t.cat+' design',t.free?0:100],[t.layout+' layout',null],[t.anim+' motion',null]];
 st.hot=[];
 services.forEach(function(sv,i){
  var cw=Math.min(w*.30,178*u+40),ch=Math.max(34,46*u);
  var x=w-cw-w*.035+px*-6*(i+1),y=h*.60+i*(ch+8*u)+Math.sin(time*1.5+i*1.4)*3*u;
  if(y+ch>h-8)return;
  var isAct=st.active===i,actAge=isAct?(now-st.activeAt)/1000:9;
  if(isAct){c.save();c.shadowColor=c1;c.shadowBlur=22*u;}
  rr(c,x,y,cw,ch,13*u);c.fillStyle=isAct?'rgba(20,16,44,.88)':'rgba(8,8,20,.62)';c.fill();
  if(isAct)c.restore();
  c.strokeStyle=isAct?'#fff':'rgba(255,255,255,.28)';c.lineWidth=isAct?2.6:1;c.stroke();
  var hx=x+ch*.5,hy=y+ch*.5,hr=ch*.30*(1+Math.sin(time*3+i)*.10);
  c.beginPath();c.arc(hx,hy,hr+5*u+Math.sin(time*3+i)*2,0,6.283);
  c.strokeStyle=hexA(c1,.55);c.lineWidth=1.4;c.stroke();
  c.beginPath();c.arc(hx,hy,hr,0,6.283);c.fillStyle=i%2?c2:c1;c.fill();
  c.font='800 '+Math.max(10,12*u)+'px Inter,system-ui,sans-serif';c.fillStyle='#fff';c.textAlign='center';
  c.fillText(isAct?'✓':String(i+1),hx,hy+4*u);c.textAlign='left';
  st.hot.push({x:hx,y:hy,r:hr,label:sv[0]});
  c.font='700 '+Math.max(10,12.5*u)+'px Inter,system-ui,sans-serif';c.fillStyle='#fff';
  fitFont(c,sv[0],cw-ch-8,'700',Math.max(10,12.5*u));c.fillText(sv[0],x+ch*.92,y+ch*.44);
  c.font='600 '+Math.max(9.5,11.5*u)+'px Inter,system-ui,sans-serif';c.fillStyle='rgba(255,255,255,.72)';
  c.fillText(sv[1]===null||sv[1]===undefined?'Tap hotspot':(sv[1]===0?'Free':'₹'+Number(sv[1]).toLocaleString('en-IN')),x+ch*.92,y+ch*.76);
  if(isAct&&actAge<1.8){
   var rp=actAge/1.8;
   c.beginPath();c.arc(hx,hy,hr+6+rp*46*u,0,6.283);
   c.strokeStyle='rgba(255,255,255,'+(0.9*(1-rp))+')';c.lineWidth=3;c.stroke();
   c.beginPath();c.arc(hx,hy,hr+6+rp*26*u,0,6.283);
   c.strokeStyle=hexA(c1,0.95*(1-rp));c.lineWidth=2.4;c.stroke();
   var msg='✓ '+sv[0]+(sv[1]?' · ₹'+Number(sv[1]).toLocaleString('en-IN'):'');
   c.font='800 '+Math.max(11,13*u)+'px Inter,system-ui,sans-serif';
   var mw=Math.min(c.measureText(msg).width+24*u,w-16);
   var mx=Math.max(8,Math.min(x+cw-mw,w-mw-8)),my=Math.max(8,y-40*u);
   rr(c,mx,my,mw,32*u+6,99);c.fillStyle='#fff';c.fill();
   c.fillStyle='#14102e';c.textAlign='center';
   fitFont(c,msg,mw-18,'800',Math.max(11,13*u));c.fillText(msg,mx+mw/2,my+(32*u+6)*.68);c.textAlign='left';
  }
 });
 /* light sweep */
 if(!STATIC){
  var sx=((time*.16)%1.6-.3)*w;
  var lg=c.createLinearGradient(sx-90*u,0,sx+90*u,0);
  lg.addColorStop(0,'rgba(255,255,255,0)');lg.addColorStop(.5,'rgba(255,255,255,.10)');lg.addColorStop(1,'rgba(255,255,255,0)');
  c.save();c.translate(w/2,h/2);c.rotate(-.32);c.fillStyle=lg;c.fillRect(-w,-h,w*2,h*2);c.restore();
 }
 /* bursts */
 st.burst=st.burst.filter(function(b){return b.life>0});
 st.burst.forEach(function(b){b.x+=b.vx;b.y+=b.vy;b.vy+=.05;b.life-=.03;
  c.beginPath();c.arc(b.x,b.y,3*b.life+1,0,6.283);c.fillStyle=hexA(c1,b.life);c.fill();});
 /* vignette + live chip */
 var vg=c.createRadialGradient(w/2,h/2,h*.35,w/2,h/2,w*.72);
 vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.42)');
 c.fillStyle=vg;c.fillRect(0,0,w,h);
 var chip=STATIC?'✦ 3D WORLD':'● LIVE 3D';
 c.font='800 '+Math.max(8.5,10*u)+'px Inter,system-ui,sans-serif';
 var chw=c.measureText(chip).width+22*u;
 rr(c,w-chw-12*u,12*u,chw,24*u+6,99);c.fillStyle='rgba(5,5,14,.62)';c.fill();
 c.strokeStyle='rgba(255,255,255,.30)';c.stroke();c.fillStyle='#fff';c.textAlign='center';
 c.fillText(chip,w-chw/2-12*u,12*u+(24*u+6)*.68);c.textAlign='left';
}
function glow(c,x,y,r,col,a){var g=c.createRadialGradient(x,y,0,x,y,r);
 g.addColorStop(0,hexA(col,a));g.addColorStop(1,hexA(col,0));c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2)}
function poly(c,pts,fill){c.beginPath();pts.forEach(function(p,i){i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1])});c.closePath();c.fillStyle=fill;c.fill()}
function line(c,x1,y1,x2,y2){c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke()}
function ring(c,x,y,r,rot,col,a,lw){c.save();c.translate(x,y);c.rotate(rot);c.scale(1,.42);
 c.beginPath();c.arc(0,0,r,0,6.283);c.strokeStyle=hexA(col,a);c.lineWidth=lw;c.setLineDash([r*.55,r*.22]);c.stroke();c.restore()}
function blob(c,x,y,r,time,c1,c2){
 c.beginPath();
 for(var i=0;i<=28;i++){var a=i/28*6.283;
  var rad=r*(1+.16*Math.sin(a*3+time*1.8)+.09*Math.cos(a*5-time*1.3));
  var px=x+Math.cos(a)*rad,py=y+Math.sin(a)*rad*.92;
  i?c.lineTo(px,py):c.moveTo(px,py);}
 c.closePath();
 var g=c.createLinearGradient(x-r,y-r,x+r,y+r);g.addColorStop(0,hexA(c1,.5));g.addColorStop(1,hexA(c2,.5));
 c.fillStyle=g;c.fill();c.strokeStyle='rgba(255,255,255,.35)';c.lineWidth=1.2;c.stroke();
}
function bez(p,t){var a=p[0],b=p[1],d=p[2],e=p[3],m=1-t;
 return [m*m*m*a[0]+3*m*m*t*b[0]+3*m*t*t*d[0]+t*t*t*e[0],
         m*m*m*a[1]+3*m*m*t*b[1]+3*m*t*t*d[1]+t*t*t*e[1]]}
function spaced(s){return s.split('').join(' ')}
function wrapLines(c,text,maxW,maxLines){
 var words=text.split(' '),line='',lines=[];
 words.forEach(function(wd){var test=line?line+' '+wd:wd;
  if(c.measureText(test).width>maxW&&line){lines.push(line);line=wd}else line=test;});
 if(line)lines.push(line);
 if(lines.length>maxLines){lines=lines.slice(0,maxLines-1).concat(lines.slice(maxLines-1).join(' '))}
 return lines;
}
function wrap(c,text,x,y,maxW,lh,maxLines){
 var words=text.split(' '),line='',lines=[];
 words.forEach(function(wd){var test=line?line+' '+wd:wd;
  if(c.measureText(test).width>maxW&&line){lines.push(line);line=wd}else line=test;});
 if(line)lines.push(line);
 lines.slice(0,maxLines).forEach(function(l,i){c.fillText(l,x,y+i*lh)});
}
function refresh(root){
 (root||document).querySelectorAll('canvas[data-live3d]').forEach(function(cv){
  var id=+cv.getAttribute('data-live3d');
  var t=(window.TEMPLATES||[]).find(function(x){return x.id===id});
  if(t)mount(cv,t,cv.hasAttribute('data-live3d-large'));
 });
}
function mountTeaser(cv,t){mount(cv,t,true)}
/* injected styles */
var style=document.createElement('style');
style.textContent=
'.scene{isolation:isolate}'+
'.scene canvas.live3d{position:absolute;inset:0;width:100%;height:100%;display:block;z-index:2;touch-action:pan-y}'+
'.scene .snap{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}'+
'.card{transform-style:preserve-3d;will-change:transform}'+
'.card:hover{transform:translateY(-7px) rotateX(1.6deg);box-shadow:0 26px 60px rgba(0,0,0,.55),0 0 0 1px rgba(255,255,255,.10)}'+
'.live3d-hint{position:absolute;left:12px;bottom:12px;z-index:3;max-width:min(52%,340px);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;background:rgba(5,5,14,.72);border:1px solid rgba(255,255,255,.28);color:#fff;border-radius:999px;padding:6px 11px;font:700 11px Inter,system-ui,sans-serif;backdrop-filter:blur(8px);pointer-events:none}'+
'@media(prefers-reduced-motion:reduce){.card:hover{transform:none}}';
document.head.appendChild(style);
window.Live3D={mount:mount,refresh:refresh,concept:concept,mountTeaser:mountTeaser,static:STATIC};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){refresh(document)});
else refresh(document);
})();
