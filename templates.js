
// templates.js — 50 original resume templates (single source of truth)
// Designs are original CSS created for syedsubhani.in. No third-party assets.
const TEMPLATE_DEFS = [
 {
  "id": "classic",
  "name": "Classic Navy",
  "category": "Professional",
  "layout": "rule",
  "c1": "#1e3a8a",
  "c2": "#3b82f6",
  "font": "serif",
  "atsFriendly": true,
  "bestFor": [
   "Corporate",
   "Finance",
   "Law"
  ],
  "description": "Timeless navy serif with crisp rules \u2014 boardroom-ready."
 },
 {
  "id": "corporate",
  "name": "Corporate",
  "category": "Professional",
  "layout": "timeline",
  "c1": "#1e40af",
  "c2": "#60a5fa",
  "font": "sans",
  "atsFriendly": true,
  "bestFor": [
   "Business",
   "Operations"
  ],
  "description": "Structured blue timeline recruiters scan in seconds."
 },
 {
  "id": "executive",
  "name": "Executive",
  "category": "Professional",
  "layout": "sidebarL",
  "c1": "#111827",
  "c2": "#b45309",
  "font": "serif",
  "atsFriendly": true,
  "bestFor": [
   "C-level",
   "Directors"
  ],
  "description": "Dark sidebar with gold accents for senior leadership."
 },
 {
  "id": "boardroom",
  "name": "Boardroom",
  "category": "Professional",
  "layout": "split",
  "c1": "#0f2a43",
  "c2": "#c9a227",
  "font": "serif",
  "atsFriendly": true,
  "bestFor": [
   "Executives",
   "Consultants"
  ],
  "description": "Deep navy and gold split header, quietly powerful."
 },
 {
  "id": "navy-pro",
  "name": "Navy Pro",
  "category": "Professional",
  "layout": "band",
  "c1": "#172554",
  "c2": "#2563eb",
  "font": "sans",
  "atsFriendly": true,
  "bestFor": [
   "Managers",
   "Analysts"
  ],
  "description": "Bold navy band with clean white body."
 },
 {
  "id": "slate-pro",
  "name": "Slate Pro",
  "category": "Professional",
  "layout": "rule",
  "c1": "#334155",
  "c2": "#0ea5e9",
  "font": "sans",
  "atsFriendly": true,
  "bestFor": [
   "General",
   "Admin"
  ],
  "description": "Cool slate with a sky accent line."
 },
 {
  "id": "ivory",
  "name": "Ivory",
  "category": "Professional",
  "layout": "centered",
  "c1": "#7c5c2e",
  "c2": "#d6b25e",
  "font": "serif",
  "atsFriendly": true,
  "bestFor": [
   "Law",
   "Finance",
   "HR"
  ],
  "description": "Warm ivory elegance with centered serif type."
 },
 {
  "id": "charcoal",
  "name": "Charcoal",
  "category": "Professional",
  "layout": "sidebarR",
  "c1": "#1f2937",
  "c2": "#9ca3af",
  "font": "sans",
  "atsFriendly": false,
  "bestFor": [
   "Consultants",
   "Sales"
  ],
  "description": "Charcoal rail, monochrome and confident."
 },
 {
  "id": "burgundy",
  "name": "Burgundy",
  "category": "Professional",
  "layout": "band",
  "c1": "#5b1220",
  "c2": "#b91c3f",
  "font": "serif",
  "atsFriendly": true,
  "bestFor": [
   "Legal",
   "Academia"
  ],
  "description": "Rich burgundy band with classic serif."
 },
 {
  "id": "forest-pro",
  "name": "Forest Pro",
  "category": "Professional",
  "layout": "timeline",
  "c1": "#14532d",
  "c2": "#22c55e",
  "font": "sans",
  "atsFriendly": true,
  "bestFor": [
   "Operations",
   "Non-profit"
  ],
  "description": "Deep green timeline, grounded and fresh."
 },
 {
  "id": "royal",
  "name": "Royal",
  "category": "Professional",
  "layout": "centered",
  "c1": "#3b0764",
  "c2": "#9333ea",
  "font": "serif",
  "atsFriendly": true,
  "bestFor": [
   "Leadership",
   "PR"
  ],
  "description": "Regal purple centered layout."
 },
 {
  "id": "graphite",
  "name": "Graphite",
  "category": "Professional",
  "layout": "cards",
  "c1": "#27272a",
  "c2": "#f59e0b",
  "font": "sans",
  "atsFriendly": false,
  "bestFor": [
   "Product",
   "Operations"
  ],
  "description": "Graphite cards with amber highlights."
 },
 {
  "id": "pearl",
  "name": "Pearl",
  "category": "Professional",
  "layout": "minimal",
  "c1": "#57534e",
  "c2": "#a8a29e",
  "font": "serif",
  "atsFriendly": true,
  "bestFor": [
   "HR",
   "Education"
  ],
  "description": "Soft pearl minimalism, lots of air."
 },
 {
  "id": "summit",
  "name": "Summit",
  "category": "Professional",
  "layout": "split",
  "c1": "#0c4a6e",
  "c2": "#38bdf8",
  "font": "sans",
  "atsFriendly": true,
  "bestFor": [
   "Engineering Managers"
  ],
  "description": "Alpine blue split header."
 },
 {
  "id": "meridian",
  "name": "Meridian",
  "category": "Professional",
  "layout": "sidebarL",
  "c1": "#134e4a",
  "c2": "#2dd4bf",
  "font": "sans",
  "atsFriendly": false,
  "bestFor": [
   "Healthcare Admin",
   "Ops"
  ],
  "description": "Teal sidebar with bright accent."
 },
 {
  "id": "sterling",
  "name": "Sterling",
  "category": "Professional",
  "layout": "rule",
  "c1": "#44403c",
  "c2": "#b45309",
  "font": "serif",
  "atsFriendly": true,
  "bestFor": [
   "Banking",
   "Insurance"
  ],
  "description": "Sterling gray and bronze rules."
 },
 {
  "id": "modern",
  "name": "Modern Aurora",
  "category": "Modern",
  "layout": "band",
  "c1": "#6366f1",
  "c2": "#a855f7",
  "font": "sans",
  "atsFriendly": false,
  "bestFor": [
   "Designers",
   "Marketers"
  ],
  "description": "Violet gradient band, rounded and bright."
 },
 {
  "id": "ocean",
  "name": "Ocean",
  "category": "Modern",
  "layout": "sidebarR",
  "c1": "#0284c7",
  "c2": "#22d3ee",
  "font": "sans",
  "atsFriendly": false,
  "bestFor": [
   "Healthcare",
   "Support"
  ],
  "description": "Calm ocean sidebar."
 },
 {
  "id": "two-column",
  "name": "Two-Column",
  "category": "Modern",
  "layout": "sidebarL",
  "c1": "#059669",
  "c2": "#34d399",
  "font": "sans",
  "atsFriendly": false,
  "bestFor": [
   "General",
   "Consultants"
  ],
  "description": "Emerald two-column classic."
 },
 {
  "id": "aurora",
  "name": "Aurora",
  "category": "Modern",
  "layout": "dark",
  "c1": "#312e81",
  "c2": "#22d3ee",
  "font": "sans",
  "atsFriendly": false,
  "bestFor": [
   "Product",
   "Design"
  ],
  "description": "Northern-lights dark header glow."
 },
 {
  "id": "pulse",
  "name": "Pulse",
  "category": "Modern",
  "layout": "cards",
  "c1": "#e11d48",
  "c2": "#fb923c",
  "font": "sans",
  "atsFriendly": false,
  "bestFor": [
   "Marketing",
   "Media"
  ],
  "description": "Energetic rose-orange cards."
 },
 {
  "id": "nova",
  "name": "Nova",
  "category": "Modern",
  "layout": "split",
  "c1": "#7c3aed",
  "c2": "#ec4899",
  "font": "sans",
  "atsFriendly": false,
  "bestFor": [
   "Startups",
   "Product"
  ],
  "description": "Violet-pink split, startup energy."
 },
 {
  "id": "orbit",
  "name": "Orbit",
  "category": "Modern",
  "layout": "timeline",
  "c1": "#0369a1",
  "c2": "#818cf8",
  "font": "sans",
  "atsFriendly": true,
  "bestFor": [
   "Analysts",
   "PMs"
  ],
  "description": "Orbital blue timeline."
 },
 {
  "id": "vertex",
  "name": "Vertex",
  "category": "Modern",
  "layout": "editorial",
  "c1": "#0f766e",
  "c2": "#a3e635",
  "font": "sans",
  "atsFriendly": false,
  "bestFor": [
   "Designers",
   "Architects"
  ],
  "description": "Sharp editorial angles in teal-lime."
 },
 {
  "id": "creative",
  "name": "Creative Pop",
  "category": "Creative",
  "layout": "band",
  "c1": "#f43f5e",
  "c2": "#f97316",
  "font": "display",
  "atsFriendly": false,
  "bestFor": [
   "Artists",
   "Marketers"
  ],
  "description": "Sunset gradient statement header."
 },
 {
  "id": "artist",
  "name": "Artist",
  "category": "Creative",
  "layout": "editorial",
  "c1": "#dc2626",
  "c2": "#111827",
  "font": "display",
  "atsFriendly": false,
  "bestFor": [
   "Artists",
   "Musicians"
  ],
  "description": "Gallery-style red and black editorial."
 },
 {
  "id": "fashion",
  "name": "Fashion",
  "category": "Creative",
  "layout": "centered",
  "c1": "#111827",
  "c2": "#d4d4d8",
  "font": "serif",
  "atsFriendly": false,
  "bestFor": [
   "Fashion",
   "Editorial"
  ],
  "description": "High-contrast magazine masthead."
 },
 {
  "id": "vintage",
  "name": "Vintage Rose",
  "category": "Creative",
  "layout": "timeline",
  "c1": "#9d174d",
  "c2": "#f9a8d4",
  "font": "serif",
  "atsFriendly": false,
  "bestFor": [
   "Writers",
   "Creatives"
  ],
  "description": "Soft rose vintage serif timeline."
 },
 {
  "id": "nature",
  "name": "Nature",
  "category": "Creative",
  "layout": "timeline",
  "c1": "#166534",
  "c2": "#84cc16",
  "font": "serif",
  "atsFriendly": true,
  "bestFor": [
   "Wellness",
   "Environment"
  ],
  "description": "Earthy greens with serif warmth."
 },
 {
  "id": "freelancer",
  "name": "Freelancer",
  "category": "Creative",
  "layout": "cards",
  "c1": "#7c3aed",
  "c2": "#38bdf8",
  "font": "sans",
  "atsFriendly": false,
  "bestFor": [
   "Freelancers",
   "Contractors"
  ],
  "description": "Project-card layout that sells your work."
 },
 {
  "id": "sunset",
  "name": "Sunset",
  "category": "Creative",
  "layout": "dark",
  "c1": "#7c2d12",
  "c2": "#fb7185",
  "font": "display",
  "atsFriendly": false,
  "bestFor": [
   "Creators",
   "Media"
  ],
  "description": "Warm dusk gradient, bold type."
 },
 {
  "id": "bloom",
  "name": "Bloom",
  "category": "Creative",
  "layout": "cards",
  "c1": "#be185d",
  "c2": "#fbbf24",
  "font": "display",
  "atsFriendly": false,
  "bestFor": [
   "Design",
   "Social Media"
  ],
  "description": "Playful pink-gold blooming cards."
 },
 {
  "id": "minimal",
  "name": "Minimal",
  "category": "ATS & Minimal",
  "layout": "minimal",
  "c1": "#374151",
  "c2": "#9ca3af",
  "font": "sans",
  "atsFriendly": true,
  "bestFor": [
   "Everyone"
  ],
  "description": "Pure whitespace, zero distractions."
 },
 {
  "id": "onepage",
  "name": "One-Page",
  "category": "ATS & Minimal",
  "layout": "compact",
  "c1": "#b91c1c",
  "c2": "#ef4444",
  "font": "sans",
  "atsFriendly": true,
  "bestFor": [
   "Entry Level",
   "General"
  ],
  "description": "Compact one-pager that fits it all."
 },
 {
  "id": "ats-clean",
  "name": "ATS Clean",
  "category": "ATS & Minimal",
  "layout": "rule",
  "c1": "#111827",
  "c2": "#4b5563",
  "font": "sans",
  "atsFriendly": true,
  "bestFor": [
   "ATS applications"
  ],
  "description": "Single column, parser-perfect."
 },
 {
  "id": "ats-pro",
  "name": "ATS Pro",
  "category": "ATS & Minimal",
  "layout": "minimal",
  "c1": "#1e40af",
  "c2": "#93c5fd",
  "font": "sans",
  "atsFriendly": true,
  "bestFor": [
   "ATS applications"
  ],
  "description": "ATS-safe with a hint of blue."
 },
 {
  "id": "plain",
  "name": "Plain & Simple",
  "category": "ATS & Minimal",
  "layout": "compact",
  "c1": "#111827",
  "c2": "#6b7280",
  "font": "serif",
  "atsFriendly": true,
  "bestFor": [
   "Government",
   "ATS"
  ],
  "description": "No-frills formal simplicity."
 },
 {
  "id": "focus",
  "name": "Focus",
  "category": "ATS & Minimal",
  "layout": "split",
  "c1": "#065f46",
  "c2": "#6ee7b7",
  "font": "sans",
  "atsFriendly": true,
  "bestFor": [
   "General"
  ],
  "description": "Calm green focus, ATS-safe."
 },
 {
  "id": "tech",
  "name": "Tech",
  "category": "Tech",
  "layout": "sidebarR",
  "c1": "#0f172a",
  "c2": "#22d3ee",
  "font": "mono",
  "atsFriendly": false,
  "bestFor": [
   "Developers",
   "IT"
  ],
  "description": "Dark terminal sidebar, cyan glow."
 },
 {
  "id": "engineer",
  "name": "Engineer",
  "category": "Tech",
  "layout": "cards",
  "c1": "#0f172a",
  "c2": "#38bdf8",
  "font": "mono",
  "atsFriendly": true,
  "bestFor": [
   "Engineers",
   "Systems"
  ],
  "description": "Blueprint cards, structured and precise."
 },
 {
  "id": "terminal",
  "name": "Terminal",
  "category": "Tech",
  "layout": "dark",
  "c1": "#052e16",
  "c2": "#4ade80",
  "font": "mono",
  "atsFriendly": false,
  "bestFor": [
   "Developers",
   "DevOps"
  ],
  "description": "Retro terminal green on black."
 },
 {
  "id": "circuit",
  "name": "Circuit",
  "category": "Tech",
  "layout": "timeline",
  "c1": "#1e3a8a",
  "c2": "#22d3ee",
  "font": "mono",
  "atsFriendly": true,
  "bestFor": [
   "Hardware",
   "IT"
  ],
  "description": "Circuit-blue technical timeline."
 },
 {
  "id": "academic",
  "name": "Academic",
  "category": "Academic",
  "layout": "rule",
  "c1": "#4338ca",
  "c2": "#818cf8",
  "font": "serif",
  "atsFriendly": true,
  "bestFor": [
   "Professors",
   "Researchers"
  ],
  "description": "Formal indigo serif for academia."
 },
 {
  "id": "scholar",
  "name": "Scholar",
  "category": "Academic",
  "layout": "centered",
  "c1": "#713f12",
  "c2": "#ca8a04",
  "font": "serif",
  "atsFriendly": true,
  "bestFor": [
   "PhD",
   "Research"
  ],
  "description": "Old-library gold and brown."
 },
 {
  "id": "research",
  "name": "Research",
  "category": "Academic",
  "layout": "sidebarL",
  "c1": "#365314",
  "c2": "#a3e635",
  "font": "serif",
  "atsFriendly": false,
  "bestFor": [
   "Scientists",
   "Labs"
  ],
  "description": "Lab-green sidebar for researchers."
 },
 {
  "id": "student",
  "name": "Student",
  "category": "Entry Level",
  "layout": "cards",
  "c1": "#2563eb",
  "c2": "#93c5fd",
  "font": "sans",
  "atsFriendly": true,
  "bestFor": [
   "Students",
   "Interns"
  ],
  "description": "Friendly blue cards for first jobs."
 },
 {
  "id": "graduate",
  "name": "Graduate",
  "category": "Entry Level",
  "layout": "band",
  "c1": "#0d9488",
  "c2": "#5eead4",
  "font": "sans",
  "atsFriendly": true,
  "bestFor": [
   "Recent Graduates"
  ],
  "description": "Fresh teal band, confident start."
 },
 {
  "id": "starter",
  "name": "Starter",
  "category": "Entry Level",
  "layout": "minimal",
  "c1": "#ea580c",
  "c2": "#fdba74",
  "font": "sans",
  "atsFriendly": true,
  "bestFor": [
   "First Job",
   "Interns"
  ],
  "description": "Warm orange minimal starter."
 },
 {
  "id": "medical",
  "name": "Medical",
  "category": "Specialist",
  "layout": "rule",
  "c1": "#0e7490",
  "c2": "#22d3ee",
  "font": "sans",
  "atsFriendly": true,
  "bestFor": [
   "Nurses",
   "Doctors"
  ],
  "description": "Clinical teal, clean and trusted."
 },
 {
  "id": "legal",
  "name": "Legal",
  "category": "Specialist",
  "layout": "centered",
  "c1": "#78350f",
  "c2": "#d97706",
  "font": "serif",
  "atsFriendly": true,
  "bestFor": [
   "Lawyers",
   "Paralegals"
  ],
  "description": "Black-gold formal legal style."
 }
];

const SAMPLE_BASE = {
  name:"Aarav Sharma", role:"Senior Product Manager", email:"aarav.sharma@email.com",
  phone:"+91 98765 43210", location:"Bengaluru, India",
  website:"https://aaravsharma.in", linkedin:"https://linkedin.com/in/aaravsharma",
  photo:"", expDesc:"",
  summary:"Product leader with 8+ years turning ambiguous problems into shipped products used by millions. Known for crisp strategy, data-led roadmaps and calm cross-functional leadership.",
  experience:[
    {job:"Senior Product Manager",co:"NovaFin",loc:"Bengaluru",start:"2022",end:"Present",bullets:"Grew activation 38% with a redesigned onboarding funnel\nLed a squad of 9 across design, data and engineering"},
    {job:"Product Manager",co:"CloudKart",loc:"Hyderabad",start:"2019",end:"2022",bullets:"Launched seller analytics used by 40k merchants\nCut checkout drop-off by 17% through A/B testing"}
  ],
  education:[{deg:"MBA, Product & Strategy",sch:"Indian Institute of Management",loc:"Bengaluru",start:"2017",end:"2019"}],
  skills:[{name:"Product Strategy",lvl:95},{name:"SQL & Analytics",lvl:88},{name:"Roadmapping",lvl:92},{name:"A/B Testing",lvl:85},{name:"Stakeholder Mgmt",lvl:90},{name:"Figma",lvl:78}]
};
const SAMPLE_DATA = {};
TEMPLATE_DEFS.forEach(t=>{ SAMPLE_DATA[t.id]=JSON.parse(JSON.stringify(SAMPLE_BASE)); });

function esc(t){ return String(t===undefined||t===null?'':t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
function s(v){ return v===undefined||v===null?'':String(v).trim(); }
function norm(d){
  d=d||{};
  const skills=(Array.isArray(d.skills)?d.skills:[]).map(x=>typeof x==='string'?{name:x,lvl:80}:{name:s(x&&x.name),lvl:(x&&x.lvl!==undefined&&x.lvl!==null&&x.lvl!=='')?Math.max(0,Math.min(100,+x.lvl||0)):80}).filter(x=>x.name);
  const exp=(Array.isArray(d.experience)?d.experience:[]).filter(e=>e&&(s(e.job)||s(e.co))).map(e=>({
    job:s(e.job)||'Position',co:s(e.co),loc:s(e.loc),
    date:s(e.date)||[s(e.start),s(e.end)||(s(e.start)?'Present':'')].filter(Boolean).join(' – '),
    desc:s(e.desc),bullets:s(e.bullets).split('\n').map(b=>b.trim()).filter(Boolean)}));
  const edu=(Array.isArray(d.education)?d.education:[]).filter(e=>e&&(s(e.deg)||s(e.sch))).map(e=>({
    deg:s(e.deg)||'Degree',sch:s(e.sch),loc:s(e.loc),
    date:s(e.date)||s(e.yr)||[s(e.start),s(e.end)].filter(Boolean).join(' – ')}));
  return {name:s(d.name),role:s(d.role),email:s(d.email),phone:s(d.phone),location:s(d.location),
    website:s(d.website),linkedin:s(d.linkedin),photo:s(d.photo),summary:s(d.summary),
    expDesc:s(d.expDesc),experience:exp,education:edu,skills};
}
function contactItems(d){
  return [d.email,d.phone,d.location,d.website.replace(/^https?:\/\//,''),d.linkedin.replace(/^https?:\/\/(www\.)?/,'')].filter(Boolean);
}
function contactHtml(d,cls){ const c=contactItems(d); return c.length?'<div class="rt-contact '+(cls||'')+'">'+c.map(x=>'<span>'+esc(x)+'</span>').join('<i>·</i>')+'</div>':''; }
function photoHtml(d,cls){ return d.photo?'<img class="rt-photo '+(cls||'')+'" src="'+esc(d.photo)+'" alt="">':''; }
function sec(title,inner){ return inner?'<section class="rt-sec"><h2>'+title+'</h2>'+inner+'</section>':''; }
function expHtml(d){
  if(!d.experience.length) return '';
  return d.experience.map((e,i)=>'<div class="rt-entry"><div class="rt-entry-top"><h3>'+esc(e.job)+'</h3>'+(e.date?'<span class="rt-date">'+esc(e.date)+'</span>':'')+'</div>'
    +((e.co||e.loc)?'<div class="rt-meta">'+esc([e.co,e.loc].filter(Boolean).join(' · '))+'</div>':'')
    +(e.desc?'<p>'+esc(e.desc)+'</p>':'')+(i===0&&d.expDesc?'<p>'+esc(d.expDesc)+'</p>':'')
    +(e.bullets.length?'<ul class="rt-bullets">'+e.bullets.map(b=>'<li>'+esc(b)+'</li>').join('')+'</ul>':'')+'</div>').join('');
}
function eduHtml(d){
  if(!d.education.length) return '';
  return d.education.map(e=>'<div class="rt-entry"><div class="rt-entry-top"><h3>'+esc(e.deg)+'</h3>'+(e.date?'<span class="rt-date">'+esc(e.date)+'</span>':'')+'</div>'
    +((e.sch||e.loc)?'<div class="rt-meta">'+esc([e.sch,e.loc].filter(Boolean).join(' · '))+'</div>':'')+'</div>').join('');
}
function skillsHtml(d,mode){
  if(!d.skills.length) return '';
  if(mode==='bars') return d.skills.map(x=>'<div class="rt-bar"><div class="rt-bar-top"><span>'+esc(x.name)+'</span><span>'+x.lvl+'%</span></div><div class="rt-track"><div class="rt-fill" style="width:'+x.lvl+'%"></div></div></div>').join('');
  if(mode==='list') return '<ul class="rt-skill-list">'+d.skills.map(x=>'<li>'+esc(x.name)+'</li>').join('')+'</ul>';
  return '<ul class="rt-chips">'+d.skills.map(x=>'<li>'+esc(x.name)+'</li>').join('')+'</ul>';
}
function mainSections(d,skillMode){
  return sec('Summary',d.summary?'<p class="rt-summary">'+esc(d.summary)+'</p>':'')
    +sec('Experience',expHtml(d))+sec('Education',eduHtml(d))+sec('Skills',skillsHtml(d,skillMode||'chips'));
}
function headBlock(d,extra){
  return photoHtml(d)+'<div class="resume-name">'+esc(d.name||'Your Name')+'</div>'
    +(d.role?'<div class="rt-role">'+esc(d.role)+'</div>':'<div class="rt-role">Professional Title</div>')+(extra||'');
}
function renderTemplate(t,data){
  const d=norm(data), L=t.layout;
  let inner='';
  if(L==='sidebarL'||L==='sidebarR'){
    const side='<aside class="rt-side">'+photoHtml(d,'rt-photo-lg')+'<div class="resume-name">'+esc(d.name||'Your Name')+'</div>'
      +'<div class="rt-role">'+esc(d.role||'Professional Title')+'</div>'
      +(contactItems(d).length?'<div class="rt-side-sec"><h2>Contact</h2>'+contactItems(d).map(x=>'<p>'+esc(x)+'</p>').join('')+'</div>':'')
      +(d.skills.length?'<div class="rt-side-sec"><h2>Skills</h2>'+skillsHtml(d,'bars')+'</div>':'')+'</aside>';
    const main='<div class="rt-main">'+sec('Summary',d.summary?'<p class="rt-summary">'+esc(d.summary)+'</p>':'')
      +sec('Experience',expHtml(d))+sec('Education',eduHtml(d))+'</div>';
    inner='<div class="rt-cols '+(L==='sidebarR'?'rt-cols-rev':'')+'">'+side+main+'</div>';
  } else if(L==='band'||L==='dark'){
    inner='<header class="rt-band">'+headBlock(d,contactHtml(d,'rt-contact-light'))+'</header><div class="rt-body">'+mainSections(d)+'</div>';
  } else if(L==='split'){
    inner='<header class="rt-split"><div>'+photoHtml(d)+'<div class="resume-name">'+esc(d.name||'Your Name')+'</div><div class="rt-role">'+esc(d.role||'Professional Title')+'</div></div>'
      +'<div class="rt-split-contact">'+contactItems(d).map(x=>'<p>'+esc(x)+'</p>').join('')+'</div></header><div class="rt-body">'+mainSections(d)+'</div>';
  } else if(L==='centered'||L==='editorial'){
    inner='<header class="rt-center">'+headBlock(d,contactHtml(d))+'</header><div class="rt-body">'+mainSections(d)+'</div>';
  } else {
    inner='<header class="rt-head">'+headBlock(d,contactHtml(d))+'</header><div class="rt-body">'+mainSections(d, L==='compact'?'chips':'chips')+'</div>';
  }
  return '<div class="rt rt-'+L+' rt-font-'+t.font+'" style="--a:'+t.c1+';--b:'+t.c2+'">'+inner+'</div>';
}

const BASE_CSS = `
.rt{--ink:#1f2937;--muted:#64748b;background:#fff;color:var(--ink);font-family:'Inter',system-ui,sans-serif;font-size:13px;line-height:1.55;text-align:left;overflow:hidden;border-radius:6px}
.rt *{box-sizing:border-box;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.rt-font-serif .resume-name,.rt-font-serif .rt-sec h2{font-family:'Playfair Display',Georgia,serif}
.rt-font-display .resume-name{font-family:'Poppins',sans-serif;font-weight:800;letter-spacing:-.5px}
.rt-font-mono{font-family:ui-monospace,'SF Mono',Menlo,Consolas,monospace}
.rt-font-mono .resume-name{letter-spacing:-.5px}
.resume-name{font-size:30px;font-weight:800;line-height:1.12;color:var(--ink)}
.rt-role{color:var(--a);font-weight:700;font-size:13px;letter-spacing:2.2px;text-transform:uppercase;margin-top:5px}
.rt-contact{display:flex;flex-wrap:wrap;gap:6px 9px;font-size:11px;color:var(--muted);margin-top:9px}
.rt-contact i{font-style:normal;opacity:.55}
.rt-contact-light{color:rgba(255,255,255,.92)}
.rt-photo{width:76px;height:76px;border-radius:50%;object-fit:cover;border:3px solid var(--b);margin-bottom:12px}
.rt-body{padding:26px 34px 30px}
.rt-sec{margin-bottom:20px}
.rt-sec h2{font-size:12.5px;letter-spacing:2.4px;text-transform:uppercase;color:var(--a);margin:0 0 11px;display:flex;align-items:center;gap:10px}
.rt-sec h2::after{content:'';flex:1;height:2px;background:linear-gradient(90deg,var(--b),transparent);border-radius:2px;opacity:.75}
.rt-summary{margin:0;color:#374151}
.rt-entry{margin-bottom:14px}
.rt-entry-top{display:flex;justify-content:space-between;align-items:baseline;gap:14px}
.rt-entry h3{font-size:14.5px;margin:0;color:var(--ink)}
.rt-date{font-size:10.5px;font-weight:700;color:#fff;background:linear-gradient(135deg,var(--a),var(--b));padding:2px 9px;border-radius:20px;white-space:nowrap}
.rt-meta{font-size:11.5px;color:var(--a);font-weight:600;margin:1px 0 4px}
.rt-entry p{margin:3px 0;color:#4b5563;font-size:12px}
.rt-bullets{margin:5px 0 0;padding-left:17px;color:#4b5563;font-size:12px}
.rt-bullets li{margin:2px 0}
.rt-chips{list-style:none;display:flex;flex-wrap:wrap;gap:7px;margin:0;padding:0}
.rt-chips li{background:color-mix(in srgb,var(--a) 10%,#fff);color:var(--a);border:1px solid color-mix(in srgb,var(--a) 28%,#fff);padding:4px 12px;border-radius:20px;font-size:11px;font-weight:650}
.rt-skill-list{margin:0;padding-left:17px}
.rt-bar{margin-bottom:11px}
.rt-bar-top{display:flex;justify-content:space-between;font-size:10.5px;font-weight:700;margin-bottom:4px}
.rt-track{height:6px;background:rgba(127,127,127,.25);border-radius:4px;overflow:hidden}
.rt-fill{height:100%;background:linear-gradient(90deg,var(--a),var(--b));border-radius:4px}
/* band / dark */
.rt-band{background:linear-gradient(120deg,var(--a),var(--b));color:#fff;padding:36px 38px 30px;position:relative}
.rt-band::after{content:'';position:absolute;right:-60px;top:-60px;width:190px;height:190px;border-radius:50%;background:rgba(255,255,255,.14)}
.rt-band .resume-name{color:#fff;font-size:34px;position:relative;z-index:1}
.rt-band .rt-role{color:rgba(255,255,255,.88);position:relative;z-index:1}
.rt-band .rt-contact{position:relative;z-index:1}
.rt-dark .rt-band{background:radial-gradient(600px 240px at 85% -40%,var(--b),transparent 60%),linear-gradient(120deg,#0b1120,var(--a))}
.rt-dark{background:#f8fafc}
/* sidebar */
.rt-cols{display:flex;align-items:stretch}
.rt-cols-rev{flex-direction:row-reverse}
.rt-side{width:33%;flex:0 0 33%;background:linear-gradient(180deg,var(--a),color-mix(in srgb,var(--a) 72%,#000));color:#fff;padding:34px 26px}
.rt-side .resume-name{color:#fff;font-size:25px}
.rt-side .rt-role{color:var(--b);filter:brightness(1.5)}
.rt-side-sec{margin-top:26px}
.rt-side-sec h2{font-size:11px;letter-spacing:2.4px;text-transform:uppercase;color:#fff;opacity:.92;border-bottom:1px solid rgba(255,255,255,.35);padding-bottom:7px;margin:0 0 12px}
.rt-side-sec p{font-size:11px;margin:5px 0;word-break:break-word;color:rgba(255,255,255,.92)}
.rt-side .rt-bar-top{color:#fff}
.rt-main{flex:1;padding:30px 32px;min-width:0}
.rt-photo-lg{width:96px;height:96px}
/* split */
.rt-split{display:flex;justify-content:space-between;gap:24px;padding:34px 38px 24px;border-top:10px solid var(--a);background:linear-gradient(180deg,color-mix(in srgb,var(--a) 6%,#fff),#fff)}
.rt-split-contact{text-align:right;font-size:11px;color:var(--muted);padding-top:8px}
.rt-split-contact p{margin:3px 0}
/* centered / editorial */
.rt-center{text-align:center;padding:38px 38px 8px}
.rt-center .rt-photo{margin-left:auto;margin-right:auto}
.rt-center .rt-contact{justify-content:center}
.rt-center .resume-name{font-size:36px}
.rt-editorial .rt-center{text-align:left;padding:38px 38px 4px;border-left:14px solid var(--a)}
.rt-editorial .rt-center .rt-contact{justify-content:flex-start}
.rt-editorial .resume-name{font-size:42px;text-transform:uppercase;line-height:1.02}
.rt-editorial .rt-sec h2{color:#111}
/* rule / minimal / compact / timeline / cards / mono heads */
.rt-head{padding:34px 38px 18px}
.rt-rule .rt-head{border-bottom:3px solid var(--a);margin:0 38px;padding-left:0;padding-right:0}
.rt-rule .rt-body{padding-top:22px}
.rt-minimal .rt-head{padding-bottom:6px}
.rt-minimal .resume-name{font-weight:500;font-size:32px}
.rt-minimal .rt-sec h2::after{display:none}
.rt-minimal .rt-date{background:none;color:var(--muted);padding:0}
.rt-compact{font-size:11.5px;line-height:1.42}
.rt-compact .rt-head{padding:24px 30px 10px;text-align:center}
.rt-compact .rt-contact{justify-content:center}
.rt-compact .resume-name{font-size:24px}
.rt-compact .rt-body{padding:14px 30px 20px}
.rt-compact .rt-sec{margin-bottom:12px}
.rt-compact .rt-entry{margin-bottom:8px}
.rt-timeline .rt-entry{position:relative;padding-left:22px;border-left:2px solid color-mix(in srgb,var(--a) 30%,#fff)}
.rt-timeline .rt-entry::before{content:'';position:absolute;left:-6px;top:5px;width:10px;height:10px;border-radius:50%;background:linear-gradient(135deg,var(--a),var(--b))}
.rt-cards .rt-sec{background:color-mix(in srgb,var(--a) 4%,#fff);border:1px solid color-mix(in srgb,var(--a) 16%,#fff);border-radius:16px;padding:18px 20px 8px}
.rt-cards .rt-head{background:linear-gradient(120deg,color-mix(in srgb,var(--a) 12%,#fff),color-mix(in srgb,var(--b) 14%,#fff));border-radius:0 0 26px 26px}
@media(max-width:640px){.rt-cols{flex-direction:column}.rt-side{width:auto;flex:none}.rt-body,.rt-main{padding:22px 20px}.rt-band,.rt-head,.rt-split{padding-left:22px;padding-right:22px}.rt-split{flex-direction:column}.rt-split-contact{text-align:left}.resume-name{font-size:25px}.rt-editorial .resume-name{font-size:30px}}
@media print{.rt{border-radius:0}.rt-sec,.rt-entry{break-inside:avoid}}
`;

const TEMPLATES = TEMPLATE_DEFS.map(t=>Object.assign({},t,{
  css:'.theme-'+t.id+'{--accent:'+t.c1+';--primary-dark:'+t.c2+'}',
  render:function(data){ return renderTemplate(t,data); }
}));
function injectTemplateCSS(){
  if(typeof document==='undefined'||document.getElementById('templates-css')) return;
  const st=document.createElement('style'); st.id='templates-css'; st.textContent=BASE_CSS;
  document.head.appendChild(st);
}
if(typeof document!=='undefined'&&document.head) injectTemplateCSS();
if(typeof window!=='undefined'){ window.TEMPLATES=TEMPLATES; window.SAMPLE_DATA=SAMPLE_DATA; window.injectTemplateCSS=injectTemplateCSS; }
if(typeof module!=='undefined'&&module.exports){ module.exports={TEMPLATES,SAMPLE_DATA,renderTemplate}; }
