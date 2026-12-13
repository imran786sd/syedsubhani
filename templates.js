// ============================================================================
// templates.js — Single source of truth for all resume templates
// Edit this file to add, remove, or modify templates.
// ============================================================================

// Shared sample data — role-appropriate content per template
const SAMPLE_DATA = {
  modern: {
    name: "Jordan Meyer",
    role: "Product Designer",
    email: "jordan.meyer@email.com",
    phone: "+1 (555) 123-4567",
    location: "San Francisco, CA",
    website: "https://jordanmeyer.design",
    linkedin: "https://linkedin.com/in/jordanmeyer",
    summary: "Product designer focused on building accessible, user-centered digital experiences. 5+ years shipping web and mobile products used by 500k+ monthly users.",
    experience: [
      { job: "Senior Product Designer", co: "Nexus Technologies", date: "2021 – Present", desc: "Led design system adoption across 3 product teams, reducing UI inconsistency by 40%." },
      { job: "Product Designer", co: "Flow Labs", date: "2018 – 2021", desc: "Designed mobile app onboarding flow that improved activation by 25%." }
    ],
    education: [
      { deg: "B.S. in Human-Computer Interaction", sch: "University of Washington", yr: "2018" }
    ],
    skills: ["Figma", "React", "User Research", "Prototyping", "Accessibility", "Design Systems"]
  },
  classic: {
    name: "Michael Thompson",
    role: "Project Manager",
    email: "m.thompson@email.com",
    phone: "+1 (555) 234-5678",
    location: "Chicago, IL",
    website: "",
    linkedin: "https://linkedin.com/in/mthompson",
    summary: "Results-driven Project Manager with PMP certification and 8+ years of experience leading cross-functional teams in enterprise software delivery.",
    experience: [
      { job: "Senior Project Manager", co: "Global Systems Inc.", date: "2019 – Present", desc: "Managed $5M+ annual portfolio of enterprise software projects with teams of 15-25." },
      { job: "Project Coordinator", co: "TechSolutions Corp", date: "2016 – 2019", desc: "Coordinated sprint planning and stakeholder communications for 10+ agile teams." }
    ],
    education: [
      { deg: "B.S. in Business Administration", sch: "University of Illinois", yr: "2016" }
    ],
    skills: ["Project Management", "PMP", "Agile/Scrum", "Stakeholder Management", "Risk Management", "Jira"]
  },
  creative: {
    name: "Sofia Alvarez",
    role: "Art Director",
    email: "sofia.alvarez@email.com",
    phone: "+1 (555) 345-6789",
    location: "Brooklyn, NY",
    website: "https://sofiaalvarez.art",
    linkedin: "https://linkedin.com/in/sofiaalvarez",
    summary: "Award-winning art director with expertise in brand identity, campaign design, and visual storytelling across print and digital media.",
    experience: [
      { job: "Art Director", co: "Vivid Agency", date: "2020 – Present", desc: "Directed visual campaigns for lifestyle brands, increasing client engagement by 60%." },
      { job: "Senior Graphic Designer", co: "Pixel & Ink", date: "2017 – 2020", desc: "Created brand identities for 20+ startups and small businesses." }
    ],
    education: [
      { deg: "B.F.A. in Graphic Design", sch: "Pratt Institute", yr: "2017" }
    ],
    skills: ["Brand Identity", "Adobe Creative Suite", "Typography", "Illustration", "Campaign Design", "Art Direction"]
  },
  minimal: {
    name: "David Chen",
    role: "Software Engineer",
    email: "david.chen@email.com",
    phone: "+1 (555) 456-7890",
    location: "Seattle, WA",
    website: "https://davidchen.dev",
    linkedin: "https://linkedin.com/in/davidchen",
    summary: "Software engineer focused on clean code, system reliability, and scalable backend architecture. Experience with distributed systems and cloud platforms.",
    experience: [
      { job: "Software Engineer", co: "CloudScale", date: "2020 – Present", desc: "Built microservices handling 10k+ requests per second with 99.99% uptime." },
      { job: "Junior Developer", co: "WebWorks", date: "2018 – 2020", desc: "Developed and maintained customer-facing React components for e-commerce platform." }
    ],
    education: [
      { deg: "B.S. in Computer Science", sch: "University of Washington", yr: "2018" }
    ],
    skills: ["JavaScript", "Python", "Node.js", "React", "AWS", "PostgreSQL", "Docker", "Git"]
  },
  executive: {
    name: "Robert Sterling",
    role: "Vice President of Operations",
    email: "r.sterling@email.com",
    phone: "+1 (555) 567-8901",
    location: "New York, NY",
    website: "",
    linkedin: "https://linkedin.com/in/rsterling",
    summary: "Executive leader with 15+ years of operational strategy, P&L management, and organizational transformation experience in Fortune 500 environments.",
    experience: [
      { job: "VP of Operations", co: "Meridian Group", date: "2018 – Present", desc: "Oversaw $200M annual budget and 500+ employees across 4 regional divisions." },
      { job: "Director of Operations", co: "Apex Industries", date: "2012 – 2018", desc: "Led operational restructuring that reduced costs by 18% while improving service delivery." }
    ],
    education: [
      { deg: "M.B.A.", sch: "Harvard Business School", yr: "2012" },
      { deg: "B.S. in Economics", sch: "University of Pennsylvania", yr: "2008" }
    ],
    skills: ["Executive Leadership", "P&L Management", "Strategic Planning", "Operations", "Change Management", "Board Relations"]
  }
};

// Template registry — single source of truth for all 20 templates
// Each template: id, name, category, description, atsFriendly, bestFor, css, render
const TEMPLATES = [
  {
    id: 'modern',
    name: 'Modern',
    category: 'Creative',
    description: 'Clean, colorful, centered layout with rounded accents and vibrant gradient headers.',
    atsFriendly: true,
    bestFor: ['Designers', 'Marketers', 'General'],
    css: `.theme-modern{--accent:#6366f1}`
  },
  {
    id: 'classic',
    name: 'Classic',
    category: 'Professional',
    description: 'Formal left-aligned design with serif typography. Traditional for corporate roles.',
    atsFriendly: true,
    bestFor: ['Corporate', 'Finance', 'Law'],
    css: `.theme-classic{--accent:#1e3a8a;--font-serif:'Playfair Display',serif}`
  },
  {
    id: 'creative',
    name: 'Creative',
    category: 'Creative',
    description: 'Vibrant gradient header with bold colors. Stand out in design and marketing.',
    atsFriendly: false,
    bestFor: ['Artists', 'Designers', 'Marketers'],
    css: `.theme-creative{--accent:#f43f5e}`
  },
  {
    id: 'minimal',
    name: 'Minimal',
    category: 'Professional',
    description: 'Elegant whitespace, thin borders. Clean and understated for any industry.',
    atsFriendly: true,
    bestFor: ['General', 'Consultants'],
    css: `.theme-minimal{--accent:#374151}`
  },
  {
    id: 'executive',
    name: 'Executive',
    category: 'Professional',
    description: 'Dark, sophisticated theme for C-level, management, and senior leadership.',
    atsFriendly: true,
    bestFor: ['Executives', 'Directors', 'Senior Leadership'],
    css: `.theme-executive{--accent:#111827}`
  },
  {
    id: 'tech',
    name: 'Tech',
    category: 'Creative',
    description: 'Developer-focused layout with skill tags and modern dark header.',
    atsFriendly: true,
    bestFor: ['Engineers', 'Developers', 'IT'],
    css: `.theme-tech{--accent:#06b6d4}`
  },
  {
    id: 'vintage',
    name: 'Vintage',
    category: 'Creative',
    description: 'Soft pink tones with classic serif fonts. Nostalgic feel for creative portfolios.',
    atsFriendly: true,
    bestFor: ['Writers', 'Artists', 'Creatives'],
    css: `.theme-vintage{--accent:#db2777}`
  },
  {
    id: 'nature',
    name: 'Nature',
    category: 'Creative',
    description: 'Green, earthy tones with fresh organic feel. Great for environmental careers.',
    atsFriendly: true,
    bestFor: ['Environmental', 'Wellness', 'Non-profit'],
    css: `.theme-nature{--accent:#10b981}`
  },
  {
    id: 'ocean',
    name: 'Ocean',
    category: 'Professional',
    description: 'Blue ocean theme, calm and trustworthy. Perfect for healthcare and finance.',
    atsFriendly: true,
    bestFor: ['Healthcare', 'Finance', 'Education'],
    css: `.theme-ocean{--accent:#0ea5e9}`
  },
  {
    id: 'academic',
    name: 'Academic',
    category: 'Academic',
    description: 'Serif-heavy formal layout for researchers, professors, and graduate applications.',
    atsFriendly: true,
    bestFor: ['Academia', 'Research', 'Education'],
    css: `.theme-academic{--accent:#4f46e5;--font-serif:'Playfair Display',serif}`
  },
  {
    id: 'two-column',
    name: 'Two-Column',
    category: 'Professional',
    description: 'Sidebar layout with contact/skills on left, experience on right. Space-efficient.',
    atsFriendly: false,
    bestFor: ['General', 'Consultants'],
    css: `.theme-two-column{--accent:#059669}`
  },
  {
    id: 'onepage',
    name: 'One-Page',
    category: 'Professional',
    description: 'Compact, tight spacing. Ideal when you need to fit everything on a single page.',
    atsFriendly: true,
    bestFor: ['Entry Level', 'General'],
    css: `.theme-onepage{--accent:#dc2626}`
  },
  {
    id: 'corporate',
    name: 'Corporate',
    category: 'Professional',
    description: 'Professional blue/gray palette. Clean and trusted for business environments.',
    atsFriendly: true,
    bestFor: ['Business', 'Finance', 'Corporate'],
    css: `.theme-corporate{--accent:#1e40af}`
  },
  {
    id: 'fashion',
    name: 'Fashion',
    category: 'Creative',
    description: 'High-contrast black and white with wide letterspacing. Editorial and chic.',
    atsFriendly: true,
    bestFor: ['Fashion', 'Editorial', 'Models'],
    css: `.theme-fashion{--accent:#111827}`
  },
  {
    id: 'medical',
    name: 'Medical',
    category: 'Professional',
    description: 'Clean teal clinical palette. Great for healthcare, nursing, and wellness roles.',
    atsFriendly: true,
    bestFor: ['Nurses', 'Doctors', 'Healthcare'],
    css: `.theme-medical{--accent:#0891b2}`
  },
  {
    id: 'legal',
    name: 'Legal',
    category: 'Professional',
    description: 'Black and gold formal theme. Distinguished look for law and finance professionals.',
    atsFriendly: true,
    bestFor: ['Lawyers', 'Legal', 'Finance'],
    css: `.theme-legal{--accent:#78350f}`
  },
  {
    id: 'student',
    name: 'Student (Entry Level)',
    category: 'Entry Level',
    description: 'Simple, friendly layout optimized for entry-level candidates and interns.',
    atsFriendly: true,
    bestFor: ['Students', 'Interns', 'Recent Grads'],
    css: `.theme-student{--accent:#2563eb}`
  },
  {
    id: 'freelancer',
    name: 'Freelancer',
    category: 'Creative',
    description: 'Project-focused layout highlighting clients and deliverables over job titles.',
    atsFriendly: true,
    bestFor: ['Freelancers', 'Contractors', 'Creatives'],
    css: `.theme-freelancer{--accent:#7c3aed}`
  },
  {
    id: 'artist',
    name: 'Artist',
    category: 'Creative',
    description: 'Bold, colorful, expressive. Built for portfolios and creative showcases.',
    atsFriendly: false,
    bestFor: ['Artists', 'Musicians', 'Creatives'],
    css: `.theme-artist{--accent:#ef4444}`
  },
  {
    id: 'engineer',
    name: 'Engineer',
    category: 'Professional',
    description: 'Structured, technical layout with clear sections. Great for software and systems.',
    atsFriendly: true,
    bestFor: ['Engineers', 'Technical', 'Systems'],
    css: `.theme-engineer{--accent:#0f172a}`
  }
];

// ============================================================================
// Base CSS shared by all templates + theme-specific overrides
// ============================================================================

const BASE_CSS = `
  .resume-preview{padding:40px;max-width:850px;margin:0 auto;font-size:13px;line-height:1.6;color:#333;background:var(--white)}
  .resume-head{text-align:center;border-bottom:3px solid var(--accent,var(--primary));padding-bottom:20px;margin-bottom:22px}
  .resume-head .photo{width:70px;height:70px;border-radius:50%;margin:0 auto 12px;object-fit:cover;border:3px solid var(--accent,var(--primary))}
  .resume-head h1{font-family:'Playfair Display',serif;font-size:26px;color:var(--text);margin-bottom:4px}
  .resume-head .role{color:var(--accent,var(--primary));font-weight:700;font-size:14px;letter-spacing:.5px;text-transform:uppercase}
  .resume-head .contact{font-size:11px;color:var(--muted);margin-top:6px;display:flex;justify-content:center;gap:14px;flex-wrap:wrap}
  .resume-sec{margin-bottom:22px}
  .resume-sec h2{font-family:'Playfair Display',serif;font-size:14px;text-transform:uppercase;letter-spacing:1.5px;color:var(--text);border-bottom:2px solid var(--border);padding-bottom:5px;margin-bottom:14px;display:flex;align-items:center;gap:8px}
  .resume-sec h2 i{color:var(--accent,var(--primary))}
  .entry-blk{margin-bottom:16px}
  .entry-blk h3{font-size:14px;color:var(--text);margin-bottom:2px;font-weight:600}
  .entry-blk .meta{font-size:10.5px;color:var(--muted);margin-bottom:4px;display:flex;gap:10px;flex-wrap:wrap}
  .entry-blk p{font-size:11.5px;color:#555;margin-bottom:2px;line-height:1.45}
  ul.skills{list-style:none;display:flex;flex-wrap:wrap;gap:7px}
  ul.skills li{background:rgba(99,102,241,0.1);color:#4f46e5;padding:3px 11px;border-radius:20px;font-size:10px;font-weight:600}
  .skill-bar{margin-bottom:10px}
  .skill-bar .skill-head{display:flex;justify-content:space-between;font-size:9px;font-weight:700;text-transform:uppercase;letter-spacing:0.5px;margin-bottom:3px;color:var(--muted)}
  .skill-bar .skill-head .lvl{color:var(--accent,var(--primary))}
  .skill-track{height:5px;background:#e5e7eb;border-radius:2px;overflow:hidden}
  .skill-fill{height:100%;background:linear-gradient(90deg,var(--accent,var(--primary)),var(--primary-dark));border-radius:2px;transition:width .8s ease}
`;

// Theme-specific CSS additions (appended to base)
const THEME_CSS = {
  modern: `.theme-modern{--accent:#6366f1;--primary-dark:#4f46e5}`,
  classic: `.theme-classic{--accent:#1e3a8a;--primary-dark:#1e3a8a;--font-serif:'Playfair Display',serif}.theme-classic .resume-sec h2{font-family:var(--font-serif)}`,
  creative: `.theme-creative{--accent:#f43f5e;--primary-dark:#db2777}`,
  minimal: `.theme-minimal{--accent:#374151;--primary-dark:#4b5563}`,
  executive: `.theme-executive{--accent:#111827;--primary-dark:#1f2937}`,
  tech: `.theme-tech{--accent:#06b6d4;--primary-dark:#0891b2}`,
  vintage: `.theme-vintage{--accent:#db2777;--primary-dark:#be185d}`,
  nature: `.theme-nature{--accent:#10b981;--primary-dark:#059669}`,
  ocean: `.theme-ocean{--accent:#0ea5e9;--primary-dark:#0284c7}`,
  academic: `.theme-academic{--accent:#4f46e5;--primary-dark:#4338ca;--font-serif:'Playfair Display',serif}.theme-academic .resume-sec h2{font-family:var(--font-serif)}`,
  'two-column': `.theme-two-column{--accent:#059669;--primary-dark:#047857}.theme-two-column .resume-head{display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;border-bottom:none;padding-bottom:0;margin-bottom:20px}.theme-two-column .resume-head .photo{margin:0}.theme-two-column .resume-head .contact{justify-content:flex-start;margin-top:8px}.theme-two-column .resume-sec h2{border-bottom:2px solid var(--accent)}`,
  onepage: `.theme-onepage{--accent:#dc2626;--primary-dark:#b91c1c}.theme-onepage .resume-preview{font-size:11.5px;line-height:1.4;padding:24px}.theme-onepage .resume-head{padding-bottom:14px;margin-bottom:14px}.theme-onepage .resume-sec{margin-bottom:14px}.theme-onepage .resume-sec h2{font-size:12px;margin-bottom:10px}.theme-onepage .entry-blk{margin-bottom:10px}`,
  corporate: `.theme-corporate{--accent:#1e40af;--primary-dark:#1d4ed8}`,
  fashion: `.theme-fashion{--accent:#111827;--primary-dark:#1f2937}.theme-fashion .resume-head{border-bottom:none;text-transform:uppercase;letter-spacing:2px}.theme-fashion .resume-head h1{letter-spacing:3px}.theme-fashion .resume-sec h2{letter-spacing:2px;color:var(--accent)}`,
  medical: `.theme-medical{--accent:#0891b2;--primary-dark:#0e7490}`,
  legal: `.theme-legal{--accent:#78350f;--primary-dark:#a16207}.theme-legal .resume-head{border-bottom:3px solid var(--accent)}.theme-legal .resume-sec h2{color:var(--accent)}`,
  student: `.theme-student{--accent:#2563eb;--primary-dark:#1d4ed8}`,
  freelancer: `.theme-freelancer{--accent:#7c3aed;--primary-dark:#6b21a8}`,
  artist: `.theme-artist{--accent:#ef4444;--primary-dark:#dc2626}.theme-artist .resume-head{background:linear-gradient(135deg,var(--accent),#f97316);color:#fff;padding:24px;border-radius:14px;margin-bottom:22px;text-align:center}.theme-artist .resume-head h1{color:#fff}.theme-artist .resume-head .role{color:rgba(255,255,255,0.9)}.theme-artist .resume-head .contact{color:rgba(255,255,255,0.9);justify-content:center}.theme-artist .resume-head .contact span i{color:#fff}`,
  engineer: `.theme-engineer{--accent:#0f172a;--primary-dark:#1e293b}.theme-engineer .resume-head{border:2px solid var(--accent);border-radius:12px;padding:20px;text-align:center;margin-bottom:22px}.theme-engineer .resume-sec h2{color:var(--accent)}.theme-engineer ul.skills li{background:#e2e8f0;color:#0f172a;border:1px solid #cbd5e1}`
};

// Inject all CSS into the page
function injectTemplateCSS() {
  if (document.getElementById('templates-css')) return;
  const style = document.createElement('style');
  style.id = 'templates-css';
  style.textContent = BASE_CSS + '\n' + Object.values(THEME_CSS).join('\n');
  document.head.appendChild(style);
}

// Auto-inject when loaded
if (typeof document !== 'undefined' && document.head) {
  injectTemplateCSS();
} else if (typeof window !== 'undefined') {
  window.addEventListener('DOMContentLoaded', injectTemplateCSS);
}

// ============================================================================
// Helper functions used by render functions
// ============================================================================

function esc(t) {
  const d = document.createElement('div');
  d.textContent = t;
  return d.innerHTML;
}

function contactLine(data) {
  const parts = [
    data.email ? `<span style="display:flex;align-items:center;gap:4px"><i class="fa-solid fa-envelope" style="font-size:9px;color:var(--accent,var(--primary))"></i>${esc(data.email)}</span>` : '',
    data.phone ? `<span style="display:flex;align-items:center;gap:4px"><i class="fa-solid fa-phone" style="font-size:9px;color:var(--accent,var(--primary))"></i>${esc(data.phone)}</span>` : '',
    data.location ? `<span style="display:flex;align-items:center;gap:4px"><i class="fa-solid fa-location-dot" style="font-size:9px;color:var(--accent,var(--primary))"></i>${esc(data.location)}</span>` : ''
  ].filter(Boolean);
  return parts.length ? `<div class="contact" style="font-size:11px;color:var(--muted);margin-top:6px;display:flex;justify-content:center;gap:14px;flex-wrap:wrap">${parts.join('<span style="color:var(--muted)"> | </span>')}</div>` : '';
}

function photoHtml(data) {
  if (!data.photo) return '';
  return `<img src="${esc(data.photo)}" class="photo" alt="Photo" style="width:70px;height:70px;border-radius:50%;margin:0 auto 12px;object-fit:cover;border:3px solid var(--accent,var(--primary))">`;
}

function summaryHtml(data) {
  if (!data.summary) return '';
  return `<div class="resume-sec"><h2><i class="fa-solid fa-pen-nib"></i> Summary</h2><p>${esc(data.summary)}</p></div>`;
}

function experienceHtml(data) {
  if (!data.experience || data.experience.length === 0) return '';
  const desc = data.expDesc || '';
  const items = data.experience.filter(e => e.job || e.co).map(e => `
    <div class="entry-blk">
      <h3>${esc(e.job || 'Position')}</h3>
      <div class="meta"><span>${esc(e.co || 'Company')}</span><span>·</span><span>${esc(e.date || 'Dates')}</span></div>
      ${desc ? `<p>${esc(desc)}</p>` : ''}
    </div>
  `).join('');
  return `<div class="resume-sec"><h2><i class="fa-solid fa-briefcase"></i> Experience</h2>${items}</div>`;
}

function educationHtml(data) {
  if (!data.education || data.education.length === 0) return '';
  const items = data.education.filter(e => e.deg || e.sch).map(e => `
    <div class="entry-blk">
      <h3>${esc(e.deg || 'Degree')}</h3>
      <div class="meta"><span>${esc(e.sch || 'Institution')}</span><span>·</span><span>${esc(e.yr || 'Year')}</span></div>
    </div>
  `).join('');
  return `<div class="resume-sec"><h2><i class="fa-solid fa-graduation-cap"></i> Education</h2>${items}</div>`;
}

function skillsHtml(data, useBars) {
  if (!data.skills || data.skills.length === 0) return '';
  if (useBars) {
    const items = data.skills.map(s => {
      const lvl = Math.max(0, Math.min(100, s.lvl || 80));
      return `<div class="skill-bar" style="margin-bottom:10px">
        <div class="skill-head" style="display:flex;justify-content:space-between;font-size:9px;font-weight:700;text-transform:uppercase;letter-spacing:0.5px;margin-bottom:3px;color:var(--muted)">
          <span>${esc(s.name)}</span><span class="lvl" style="color:var(--accent,var(--primary))">${lvl}%</span>
        </div>
        <div class="skill-track" style="height:5px;background:#e5e7eb;border-radius:2px;overflow:hidden">
          <div class="skill-fill" style="height:100%;background:linear-gradient(90deg,var(--accent,var(--primary)),var(--primary-dark));border-radius:2px;width:${lvl}%"></div>
        </div>
      </div>`;
    }).join('');
    return `<div class="resume-sec"><h2><i class="fa-solid fa-layer-group"></i> Skills</h2>${items}</div>`;
  } else {
    const items = data.skills.map(s => `<li>${esc(s.name || s)}</li>`).join('');
    return `<div class="resume-sec"><h2><i class="fa-solid fa-layer-group"></i> Skills</h2><ul class="skills">${items}</ul></div>`;
  }
}

function headHtml(data, center) {
  const photo = photoHtml(data);
  const contact = contactLine(data);
  const align = center ? 'text-align:center' : 'text-align:left';
  return `<div class="resume-head" style="${align};border-bottom:3px solid var(--accent,var(--primary));padding-bottom:20px;margin-bottom:22px">
    ${photo}
    <h1 style="font-family:'Playfair Display',serif;font-size:26px;color:var(--text);margin-bottom:4px">${esc(data.name || 'Your Name')}</h1>
    <div class="role" style="color:var(--accent,var(--primary));font-weight:700;font-size:14px;letter-spacing:.5px;text-transform:uppercase">${esc(data.role || 'Professional Title')}</div>
    ${contact}
  </div>`;
}

// Template registry render functions
TEMPLATES.forEach(t => {
  t.render = function(data) {
    const d = data || {};
    let html = '';
    switch (this.id) {
      case 'modern':
        html = headHtml(d, true);
        html += summaryHtml(d);
        html += experienceHtml(d);
        html += educationHtml(d);
        html += skillsHtml(d, false);
        break;
      case 'classic':
        html = headHtml(d, false);
        html += summaryHtml(d);
        html += experienceHtml(d);
        html += educationHtml(d);
        html += skillsHtml(d, false);
        break;
      case 'creative':
        html = `<div class="resume-head" style="background:linear-gradient(135deg,var(--accent,var(--primary)),#db2777);color:#fff;padding:24px;border-radius:14px;margin-bottom:22px;text-align:center">
          ${photoHtml(d)}
          <h1 style="font-family:'Playfair Display',serif;font-size:26px;color:#fff;margin-bottom:4px">${esc(d.name || 'Your Name')}</h1>
          <div class="role" style="color:rgba(255,255,255,0.9);font-weight:700;font-size:14px;letter-spacing:.5px;text-transform:uppercase">${esc(d.role || 'Professional Title')}</div>
          ${contactLine(d)}
        </div>`;
        html += summaryHtml(d);
        html += experienceHtml(d);
        html += educationHtml(d);
        html += skillsHtml(d, false);
        break;
      case 'minimal':
        html = headHtml(d, true).replace('border-bottom:3px solid var(--accent,var(--primary));', 'border-bottom:none;');
        html += summaryHtml(d).replace('border-bottom:2px solid var(--border);', 'border-bottom:none;');
        html += experienceHtml(d).replace('border-bottom:2px solid var(--border);', 'border-bottom:none;');
        html += educationHtml(d).replace('border-bottom:2px solid var(--border);', 'border-bottom:none;');
        html += skillsHtml(d, false).replace('border-bottom:2px solid var(--border);', 'border-bottom:none;');
        break;
      case 'executive':
        html = `<div class="resume-preview" style="background:#111827;color:#f3f4f6"><div class="resume-head" style="background:#0f172a;color:#fff;padding:24px;border-radius:12px;margin-bottom:22px;text-align:center;border-bottom:none">
          ${photoHtml(d)}
          <h1 style="font-family:'Playfair Display',serif;font-size:26px;color:#fff;margin-bottom:4px">${esc(d.name || 'Your Name')}</h1>
          <div class="role" style="color:#93c5fd;font-weight:700;font-size:14px;letter-spacing:.5px;text-transform:uppercase">${esc(d.role || 'Professional Title')}</div>
          ${contactLine(d).replace('color:var(--muted)', 'color:#cbd5e1').replace('color:var(--accent,var(--primary))', 'color:#60a5fa')}
        </div>`;
        // Executive sections on dark background
        html += `<div class="resume-sec" style="color:#f3f4f6"><h2 style="color:#fff;border-bottom-color:#374151"><i class="fa-solid fa-pen-nib"></i> Summary</h2><p style="color:#d1d5db">${esc(d.summary || 'Professional summary.')}</p></div>`;
        if (d.experience && d.experience.length) {
          html += `<div class="resume-sec" style="color:#f3f4f6"><h2 style="color:#fff;border-bottom-color:#374151"><i class="fa-solid fa-briefcase"></i> Experience</h2>`;
          d.experience.filter(e => e.job || e.co).forEach(e => {
            html += `<div class="entry-blk"><h3 style="color:#fff">${esc(e.job || 'Position')}</h3><div class="meta" style="color:#9ca3af"><span>${esc(e.co || 'Company')}</span><span>·</span><span>${esc(e.date || 'Dates')}</span></div></div>`;
          });
          html += `</div>`;
        }
        if (d.education && d.education.length) {
          html += `<div class="resume-sec" style="color:#f3f4f6"><h2 style="color:#fff;border-bottom-color:#374151"><i class="fa-solid fa-graduation-cap"></i> Education</h2>`;
          d.education.filter(e => e.deg || e.sch).forEach(e => {
            html += `<div class="entry-blk"><h3 style="color:#fff">${esc(e.deg || 'Degree')}</h3><div class="meta" style="color:#9ca3af"><span>${esc(e.sch || 'Institution')}</span><span>·</span><span>${esc(e.yr || 'Year')}</span></div></div>`;
          });
          html += `</div>`;
        }
        if (d.skills && d.skills.length) {
          html += `<div class="resume-sec" style="color:#f3f4f6"><h2 style="color:#fff;border-bottom-color:#374151"><i class="fa-solid fa-layer-group"></i> Skills</h2><ul class="skills" style="list-style:none;display:flex;flex-wrap:wrap;gap:7px">`;
          d.skills.forEach(s => {
            html += `<li style="background:rgba(99,102,241,0.2);color:#60a5fa;padding:3px 11px;border-radius:20px;font-size:10px;font-weight:600">${esc(s.name || s)}</li>`;
          });
          html += `</ul></div>`;
        }
        html += `</div>`;
        return html;
      case 'tech':
        html = `<div class="resume-preview" style="background:#f8fafc"><div class="resume-head" style="background:linear-gradient(135deg,#0f172a,#1e293b);color:#fff;padding:30px;border-radius:16px;margin-bottom:26px;text-align:center;border-bottom:none">
          ${photoHtml(d)}
          <h1 style="font-family:'Playfair Display',serif;font-size:26px;color:#fff;margin-bottom:4px">${esc(d.name || 'Your Name')}</h1>
          <div class="role" style="color:#22d3ee;font-weight:700;font-size:14px;letter-spacing:.5px;text-transform:uppercase">${esc(d.role || 'Professional Title')}</div>
          ${contactLine(d).replace('color:var(--muted)', 'color:#cbd5e1').replace('color:var(--accent,var(--primary))', 'color:#22d3ee')}
        </div>`;
        html += summaryHtml(d).replace(/color:#333/g, 'color:#0f172a');
        html += experienceHtml(d).replace(/color:#333/g, 'color:#0f172a').replace(/color:#555/g, 'color:#475569');
        html += educationHtml(d).replace(/color:#333/g, 'color:#0f172a');
        html += skillsHtml(d, false);
        html += `</div>`;
        return html;
      default:
        html = headHtml(d, true);
        html += summaryHtml(d);
        html += experienceHtml(d);
        html += educationHtml(d);
        html += skillsHtml(d, false);
    }
    return `<div class="resume-preview theme-${this.id}">${html}</div>`;
  };
});
