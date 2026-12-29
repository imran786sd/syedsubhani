// templates.js — 50 original resume templates for syedsubhani.in (recreated fresh)
// Single source of truth: registry + one parametric renderer that ALWAYS
// returns a string, for full, empty, null or partial data. No third-party assets.
(function (global) {
  'use strict';

  // [id, name, category, layout, primary, accent, font, atsFriendly]
  var DEFS = [
    // Professional (16)
    ['classic-navy','Classic Navy','Professional','rule','#1e3a8a','#3b82f6','serif',1],
    ['corporate','Corporate','Professional','band','#0f2a44','#c9a227','sans',1],
    ['executive','Executive','Professional','split','#111827','#b45309','serif',1],
    ['boardroom','Boardroom','Professional','editorial','#1f2937','#7c2d12','serif',1],
    ['navy-pro','Navy Pro','Professional','sidebar','#16294d','#38bdf8','sans',0],
    ['slate-pro','Slate Pro','Professional','rule','#334155','#0ea5e9','sans',1],
    ['ivory','Ivory','Professional','centered','#44403c','#a16207','serif',1],
    ['charcoal','Charcoal','Professional','band','#18181b','#e4e4e7','sans',1],
    ['burgundy','Burgundy','Professional','split','#4c0519','#e11d48','serif',0],
    ['forest-pro','Forest Pro','Professional','sidebar','#052e22','#34d399','sans',0],
    ['royal','Royal','Professional','editorial','#2e1065','#f59e0b','serif',0],
    ['graphite','Graphite','Professional','minimal','#27272a','#71717a','sans',1],
    ['pearl','Pearl','Professional','centered','#3f3f46','#d4af37','serif',1],
    ['summit','Summit','Professional','band','#082f49','#22d3ee','sans',1],
    ['meridian','Meridian','Professional','timeline','#134e4a','#2dd4bf','sans',0],
    ['sterling','Sterling','Professional','rule','#3b0764','#a78bfa','serif',1],
    // Modern (8)
    ['aurora','Modern Aurora','Modern','band','#4f46e5','#ec4899','sans',0],
    ['ocean','Ocean','Modern','sidebar','#075985','#22d3ee','sans',0],
    ['pulse','Pulse','Modern','cards','#be123c','#fb923c','sans',0],
    ['nova','Nova','Modern','split','#312e81','#818cf8','sans',0],
    ['orbit','Orbit','Modern','timeline','#0c4a6e','#facc15','sans',0],
    ['vertex','Vertex','Modern','cards','#065f46','#a3e635','sans',0],
    ['prism','Prism','Modern','band','#7c3aed','#06b6d4','sans',0],
    ['metro','Metro','Modern','editorial','#111827','#ef4444','sans',1],
    // Creative (8)
    ['creative','Creative Pop','Creative','cards','#db2777','#f59e0b','sans',0],
    ['artist','Artist','Creative','editorial','#581c87','#f472b6','serif',0],
    ['fashion','Fashion','Creative','centered','#09090b','#d6d3d1','serif',0],
    ['vintage-rose','Vintage Rose','Creative','split','#881337','#fda4af','serif',0],
    ['nature','Nature','Creative','sidebar','#14532d','#84cc16','sans',0],
    ['freelancer','Freelancer','Creative','cards','#9a3412','#fbbf24','sans',0],
    ['sunset','Sunset','Creative','band','#7c2d12','#fb7185','sans',0],
    ['bloom','Bloom','Creative','timeline','#831843','#f9a8d4','serif',0],
    // ATS & Minimal (6)
    ['ats-clean','ATS Clean','ATS & Minimal','minimal','#111827','#111827','sans',1],
    ['ats-pro','ATS Pro','ATS & Minimal','rule','#1f2937','#2563eb','sans',1],
    ['minimal','Minimal','ATS & Minimal','minimal','#27272a','#a1a1aa','sans',1],
    ['one-page','One-Page','ATS & Minimal','minimal','#0f172a','#0ea5e9','sans',1],
    ['plain-simple','Plain & Simple','ATS & Minimal','rule','#333333','#666666','serif',1],
    ['focus','Focus','ATS & Minimal','split','#172554','#60a5fa','sans',1],
    // Tech (4)
    ['tech','Tech','Tech','band','#0f172a','#22c55e','mono',0],
    ['engineer','Engineer','Tech','sidebar','#111827','#38bdf8','sans',1],
    ['terminal','Terminal','Tech','terminal','#052e16','#4ade80','mono',0],
    ['circuit','Circuit','Tech','cards','#082f49','#2dd4bf','mono',0],
    // Academic (3)
    ['academic','Academic','Academic','centered','#1e293b','#b45309','serif',1],
    ['scholar','Scholar','Academic','rule','#3b0764','#7c3aed','serif',1],
    ['campus','Campus','Academic','split','#713f12','#eab308','sans',1],
    // Entry Level (3)
    ['student','Student (Entry Level)','Entry Level','cards','#0369a1','#38bdf8','sans',1],
    ['starter','Starter','Entry Level','minimal','#065f46','#34d399','sans',1],
    ['graduate','Graduate','Entry Level','band','#5b21b6','#c4b5fd','sans',1],
    // Specialist (2)
    ['medical','Medical','Specialist','sidebar','#155e75','#22d3ee','sans',1],
    ['legal','Legal','Specialist','editorial','#111827','#92400e','serif',1]
  ];

  var TEMPLATES = DEFS.map(function (d) {
    return { id: d[0], name: d[1], category: d[2], layout: d[3], c1: d[4], c2: d[5], font: d[6], atsFriendly: !!d[7] };
  });

  // Old ids from earlier versions keep working.
  var ALIASES = { classic: 'classic-navy', modern: 'aurora', 'two-column': 'navy-pro', vintage: 'vintage-rose' };

  function find(id) {
    id = ALIASES[id] || id;
    for (var i = 0; i < TEMPLATES.length; i++) if (TEMPLATES[i].id === id) return TEMPLATES[i];
    return TEMPLATES[0];
  }

  function esc(v) {
    return String(v == null ? '' : v)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function str(v) { return v == null ? '' : String(v).trim(); }

  function normalize(data) {
    var d = (data && typeof data === 'object') ? data : {};
    return {
      name: str(d.name), title: str(d.title), email: str(d.email), phone: str(d.phone),
      location: str(d.location), website: str(d.website), linkedin: str(d.linkedin),
      summary: str(d.summary), photo: str(d.photo),
      experience: arr(d.experience).map(function (e) {
        e = (e && typeof e === 'object') ? e : {};
        var bullets = arr(e.bullets).map(str).filter(Boolean);
        if (!bullets.length && str(e.description)) bullets = str(e.description).split(/\n+/).map(str).filter(Boolean);
        return { role: str(e.role || e.title), company: str(e.company), location: str(e.location),
                 start: str(e.start), end: str(e.end), bullets: bullets };
      }).filter(function (e) { return e.role || e.company || e.bullets.length; }),
      education: arr(d.education).map(function (e) {
        e = (e && typeof e === 'object') ? e : {};
        return { degree: str(e.degree), school: str(e.school), location: str(e.location),
                 start: str(e.start), end: str(e.end) };
      }).filter(function (e) { return e.degree || e.school; }),
      skills: arr(d.skills).map(function (s) {
        if (s && typeof s === 'object') {
          var lvl = Number(s.level);
          return { name: str(s.name), level: isFinite(lvl) ? Math.max(0, Math.min(100, lvl)) : 80 };
        }
        return { name: str(s), level: 80 };
      }).filter(function (s) { return s.name; })
    };
  }

  var FONTS = {
    serif: "Georgia,'Times New Roman',serif",
    sans: "'Segoe UI',system-ui,-apple-system,Arial,sans-serif",
    mono: "'SF Mono',Consolas,'Courier New',monospace"
  };

  function contactLine(d) {
    return [d.email, d.phone, d.location, d.website, d.linkedin].filter(Boolean).map(esc).join(' &nbsp;·&nbsp; ');
  }
  function dates(e) {
    return [e.start, e.end].filter(Boolean).map(esc).join(' – ');
  }

  function section(t, title, inner, dark) {
    if (!inner) return '';
    var col = dark ? '#fff' : t.c1;
    return '<div style="margin-top:14px"><div style="font-size:12px;font-weight:800;letter-spacing:2.5px;text-transform:uppercase;color:' + col + ';border-bottom:2px solid ' + t.c2 + ';padding-bottom:4px;margin-bottom:8px">' + esc(title) + '</div>' + inner + '</div>';
  }
  function expHtml(d, t, dark) {
    return d.experience.map(function (e) {
      var head = '<div style="display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap"><strong style="font-size:15px">' + esc(e.role || 'Role') + '</strong><span style="font-size:12px;opacity:.75">' + dates(e) + '</span></div>';
      var sub = [e.company, e.location].filter(Boolean).map(esc).join(' · ');
      if (sub) head += '<div style="font-size:13px;color:' + (dark ? '#e0e7ff' : t.c2) + ';font-weight:600">' + sub + '</div>';
      if (e.bullets.length) head += '<ul style="margin:6px 0 0 18px;padding:0;font-size:13.5px;line-height:1.55">' +
        e.bullets.map(function (b) { return '<li>' + esc(b) + '</li>'; }).join('') + '</ul>';
      return '<div style="margin-bottom:11px">' + head + '</div>';
    }).join('');
  }
  function eduHtml(d) {
    return d.education.map(function (e) {
      return '<div style="margin-bottom:10px"><div style="display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap"><strong style="font-size:14.5px">' + esc(e.degree || 'Degree') + '</strong><span style="font-size:12px;opacity:.75">' + dates(e) + '</span></div>' +
        ([e.school, e.location].filter(Boolean).length ? '<div style="font-size:13px;opacity:.85">' + [e.school, e.location].filter(Boolean).map(esc).join(' · ') + '</div>' : '') + '</div>';
    }).join('');
  }
  function skillsHtml(d, t, bars, dark) {
    if (!d.skills.length) return '';
    if (!bars) return '<div style="display:flex;flex-wrap:wrap;gap:7px">' + d.skills.map(function (s) {
      return '<span style="font-size:12.5px;font-weight:600;padding:4px 11px;border-radius:999px;border:1.5px solid ' + t.c2 + ';color:' + (dark ? '#fff' : t.c1) + '">' + esc(s.name) + '</span>';
    }).join('') + '</div>';
    return d.skills.map(function (s) {
      return '<div style="margin-bottom:7px"><div style="display:flex;justify-content:space-between;font-size:12.5px;font-weight:600"><span>' + esc(s.name) + '</span><span>' + s.level + '%</span></div>' +
        '<div style="height:6px;border-radius:99px;background:rgba(127,127,127,.25);margin-top:3px"><div style="height:6px;border-radius:99px;width:' + s.level + '%;background:linear-gradient(90deg,' + t.c1 + ',' + t.c2 + ')"></div></div></div>';
    }).join('');
  }
  function summaryHtml(d) {
    return d.summary ? '<p style="font-size:14px;line-height:1.65;margin:0">' + esc(d.summary) + '</p>' : '';
  }
  function photoHtml(d, size, ring) {
    return d.photo ? '<img src="' + esc(d.photo) + '" alt="" style="width:' + size + 'px;height:' + size + 'px;border-radius:50%;object-fit:cover;border:3px solid ' + ring + ';flex:none">' : '';
  }
  function nameBlock(d, color, align, big) {
    return '<div style="text-align:' + align + '">' +
      '<div class="resume-name" style="font-size:' + (big || 34) + 'px;font-weight:800;line-height:1.1;color:' + color + ';letter-spacing:.2px">' + esc(d.name || 'Your Name') + '</div>' +
      (d.title ? '<div style="font-size:15px;font-weight:600;letter-spacing:1.6px;text-transform:uppercase;margin-top:5px;opacity:.9;color:' + color + '">' + esc(d.title) + '</div>' : '') +
      (contactLine(d) ? '<div style="font-size:12.5px;margin-top:8px;opacity:.85;color:' + color + '">' + contactLine(d) + '</div>' : '') +
      '</div>';
  }
  function bodySections(d, t, opts) {
    opts = opts || {};
    return section(t, 'Summary', summaryHtml(d), opts.dark) +
      section(t, 'Experience', expHtml(d, t, opts.dark), opts.dark) +
      section(t, 'Education', eduHtml(d), opts.dark) +
      section(t, 'Skills', skillsHtml(d, t, opts.bars, opts.dark), opts.dark);
  }

  function render(id, data) {
    var t = find(id);
    var d = normalize(data);
    var font = FONTS[t.font] || FONTS.sans;
    var page = 'width:794px;min-height:1123px;background:#fff;color:#1f2937;font-family:' + font + ';box-sizing:border-box;overflow:hidden';
    var inner = '';

    if (t.layout === 'sidebar') {
      inner = '<div style="display:flex;min-height:1123px">' +
        '<div style="width:262px;flex:none;background:linear-gradient(180deg,' + t.c1 + ',#0b1220);color:#fff;padding:38px 26px;box-sizing:border-box">' +
          photoHtml(d, 104, t.c2) +
          '<div style="margin-top:16px">' + nameBlock(d, '#fff', 'left', 27) + '</div>' +
          section(t, 'Skills', skillsHtml(d, t, true, true), true) +
        '</div>' +
        '<div style="flex:1;padding:38px 36px;box-sizing:border-box">' +
          section(t, 'Summary', summaryHtml(d)) + section(t, 'Experience', expHtml(d, t)) + section(t, 'Education', eduHtml(d)) +
        '</div></div>';
    } else if (t.layout === 'band' || t.layout === 'terminal') {
      var term = t.layout === 'terminal';
      inner = '<div style="background:linear-gradient(120deg,' + t.c1 + ',' + t.c2 + ');color:#fff;padding:40px 46px;box-shadow:0 10px 30px rgba(0,0,0,.18)">' +
          '<div style="display:flex;gap:20px;align-items:center">' + photoHtml(d, 92, 'rgba(255,255,255,.7)') + nameBlock(d, '#fff', 'left') + '</div>' +
          (term ? '<div style="font-size:12px;margin-top:14px;opacity:.85">$ whoami &nbsp;→&nbsp; ' + esc((d.name || 'your-name').toLowerCase().replace(/\s+/g, '-')) + '</div>' : '') +
        '</div><div style="padding:8px 46px 42px">' + bodySections(d, t, { bars: true }) + '</div>';
    } else if (t.layout === 'split') {
      inner = '<div style="padding:42px 46px 8px"><div style="display:flex;gap:22px;align-items:center;border-left:8px solid ' + t.c2 + ';padding-left:22px">' +
          photoHtml(d, 88, t.c2) + nameBlock(d, t.c1, 'left') + '</div></div>' +
        '<div style="padding:8px 46px 42px">' + bodySections(d, t, {}) + '</div>';
    } else if (t.layout === 'editorial') {
      inner = '<div style="padding:48px 52px 6px;text-align:left">' +
          '<div style="font-size:11px;letter-spacing:4px;text-transform:uppercase;color:' + t.c2 + ';font-weight:800">Curriculum Vitae</div>' +
          '<div style="margin-top:10px">' + nameBlock(d, t.c1, 'left', 44) + '</div>' +
          '<div style="height:4px;background:linear-gradient(90deg,' + t.c1 + ',' + t.c2 + ',transparent);margin-top:20px;border-radius:99px"></div></div>' +
        '<div style="padding:8px 52px 44px">' + bodySections(d, t, {}) + '</div>';
    } else if (t.layout === 'centered') {
      inner = '<div style="padding:46px 52px 6px;text-align:center">' +
          (d.photo ? '<div style="display:flex;justify-content:center;margin-bottom:14px">' + photoHtml(d, 96, t.c2) + '</div>' : '') +
          nameBlock(d, t.c1, 'center', 38) +
          '<div style="width:90px;height:3px;background:' + t.c2 + ';margin:18px auto 0;border-radius:99px"></div></div>' +
        '<div style="padding:8px 52px 44px">' + bodySections(d, t, {}) + '</div>';
    } else if (t.layout === 'cards') {
      var card = function (title, html) {
        return html ? '<div style="background:#fff;border:1px solid #e5e7eb;border-top:4px solid ' + t.c2 + ';border-radius:14px;padding:14px 22px;margin-top:14px;box-shadow:0 8px 24px rgba(15,23,42,.07)">' +
          '<div style="font-size:12px;font-weight:800;letter-spacing:2.5px;text-transform:uppercase;color:' + t.c1 + ';margin-bottom:8px">' + esc(title) + '</div>' + html + '</div>' : '';
      };
      inner = '<div style="background:linear-gradient(135deg,' + t.c1 + '14,' + t.c2 + '22);padding:38px 42px 46px;min-height:1123px;box-sizing:border-box">' +
        '<div style="display:flex;gap:20px;align-items:center">' + photoHtml(d, 92, t.c2) + nameBlock(d, t.c1, 'left') + '</div>' +
        card('Summary', summaryHtml(d)) + card('Experience', expHtml(d, t)) + card('Education', eduHtml(d)) + card('Skills', skillsHtml(d, t, true)) + '</div>';
    } else if (t.layout === 'timeline') {
      var tl = d.experience.map(function (e) {
        return '<div style="position:relative;padding-left:26px;margin-bottom:18px"><span style="position:absolute;left:0;top:5px;width:11px;height:11px;border-radius:50%;background:linear-gradient(135deg,' + t.c1 + ',' + t.c2 + ');box-shadow:0 0 0 4px ' + t.c2 + '33"></span>' +
          '<strong style="font-size:15px">' + esc(e.role || 'Role') + '</strong> <span style="font-size:12px;opacity:.7">' + dates(e) + '</span>' +
          ([e.company, e.location].filter(Boolean).length ? '<div style="font-size:13px;color:' + t.c2 + ';font-weight:600">' + [e.company, e.location].filter(Boolean).map(esc).join(' · ') + '</div>' : '') +
          (e.bullets.length ? '<ul style="margin:6px 0 0 18px;padding:0;font-size:13.5px;line-height:1.55">' + e.bullets.map(function (b) { return '<li>' + esc(b) + '</li>'; }).join('') + '</ul>' : '') + '</div>';
      }).join('');
      inner = '<div style="padding:42px 46px 6px"><div style="display:flex;gap:20px;align-items:center">' + photoHtml(d, 88, t.c2) + nameBlock(d, t.c1, 'left') + '</div></div>' +
        '<div style="padding:8px 46px 42px">' + section(t, 'Summary', summaryHtml(d)) +
        section(t, 'Experience', tl ? '<div style="border-left:2px solid ' + t.c2 + '55;margin-left:5px;padding-top:2px">' + tl + '</div>' : '') +
        section(t, 'Education', eduHtml(d)) + section(t, 'Skills', skillsHtml(d, t, true)) + '</div>';
    } else { // rule / minimal
      inner = '<div style="padding:44px 50px 6px">' + nameBlock(d, t.c1, t.layout === 'minimal' ? 'left' : 'center', 36) +
          '<div style="height:2px;background:' + t.c2 + ';margin-top:18px"></div></div>' +
        '<div style="padding:8px 50px 44px">' + bodySections(d, t, {}) + '</div>';
    }

    var out = '<div class="resume-page" style="' + page + '">' + inner + '</div>';
    return typeof out === 'string' && out ? out : '<div class="resume-page" style="' + page + '"></div>';
  }

  // Preview-only sample (picker thumbnails, gallery, modal). Sized so a rendered
  // page looks full (~85-96% of A4) in every layout without overflowing it.
  // Never used for the builder preview, downloads or autosave, which use user data.
  var SAMPLE = {
    name: 'Jordan Meyer', title: 'Product Designer', email: 'jordan@example.com', phone: '+91 98765 43210',
    location: 'Bengaluru, India', website: 'jordanmeyer.design', linkedin: 'linkedin.com/in/jordanmeyer',
    summary: 'Product designer with 6 years crafting web and mobile products used by millions. I turn messy problems into clean, tested interfaces, partner closely with engineering, and measure success by activation, retention and the details users never have to think about.',
    photo: '',
    experience: [
      { role: 'Senior Product Designer', company: 'Acme Studio', location: 'Bengaluru', start: '2021', end: 'Present',
        bullets: ['Led onboarding redesign that lifted activation by 32% in one quarter',
                  'Built a design system now used by 4 product teams and 60+ engineers',
                  'Ran weekly usability tests; cut checkout drop-off from 41% to 26%'] },
      { role: 'UI Designer', company: 'PixelWorks', location: 'Remote', start: '2018', end: '2021',
        bullets: ['Shipped 20+ marketing sites and landing pages for SaaS clients',
                  'Designed mobile app flows rated 4.8 stars across 120k downloads',
                  'Introduced component libraries that halved design-to-dev handoff time'] },
      { role: 'Visual Designer', company: 'Studio North', location: 'Pune', start: '2016', end: '2018',
        bullets: ['Created brand identities, packaging and print collateral for 15 clients',
                  'Produced illustration and icon sets used across web and social campaigns'] }],
    education: [
      { degree: 'B.Des, Communication Design', school: 'Example Institute of Design', location: 'Bengaluru', start: '2012', end: '2016' },
      { degree: 'Certificate, UX Research & Strategy', school: 'Design Academy Online', location: 'Remote', start: '2020', end: '2020' }],
    skills: [{ name: 'UI Design', level: 95 }, { name: 'Figma', level: 92 }, { name: 'Prototyping', level: 88 },
             { name: 'UX Research', level: 84 }, { name: 'Design Systems', level: 90 }, { name: 'HTML/CSS', level: 80 }]
  };

  global.RESUME_TEMPLATES = TEMPLATES;
  global.TEMPLATES = TEMPLATES;
  global.renderResumeTemplate = render;
  global.RESUME_SAMPLE = SAMPLE;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { TEMPLATES: TEMPLATES, renderResumeTemplate: render, SAMPLE: SAMPLE };
  }
})(typeof window !== 'undefined' ? window : globalThis);
