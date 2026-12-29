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
  },
  tech: {
    name: "Alex Rivera",
    role: "Software Engineer",
    email: "alex.rivera@email.com",
    phone: "+1 (555) 234-5678",
    location: "Austin, TX",
    website: "https://alexrivera.dev",
    linkedin: "https://linkedin.com/in/alexrivera",
    summary: "Full-stack software engineer specializing in scalable web applications, REST APIs, and cloud-native infrastructure. 6+ years of production experience with React, Node.js, and AWS.",
    experience: [
      { job: "Senior Software Engineer", co: "CloudScale", date: "2021 – Present", desc: "Built microservices handling 10k+ requests per second with 99.99% uptime." },
      { job: "Software Engineer", co: "WebWorks", date: "2018 – 2021", desc: "Developed customer-facing React components for e-commerce platform serving 200k+ users." }
    ],
    education: [
      { deg: "B.S. in Computer Science", sch: "University of Washington", yr: "2018" }
    ],
    skills: ["JavaScript", "TypeScript", "React", "Node.js", "AWS", "PostgreSQL", "Docker", "Git"]
  },
  vintage: {
    name: "Eleanor Whitaker",
    role: "Creative Writer & Editor",
    email: "eleanor.whitaker@email.com",
    phone: "+1 (555) 345-6789",
    location: "Portland, OR",
    website: "https://eleanorwhitaker.com",
    linkedin: "https://linkedin.com/in/eleanorwhitaker",
    summary: "Creative writer and editor with a passion for storytelling, literary nonfiction, and archival research. Published in regional literary journals.",
    experience: [
      { job: "Senior Editor", co: "Evergreen Press", date: "2019 – Present", desc: "Oversaw editorial calendar and managed a team of 4 copywriters and proofreaders." },
      { job: "Staff Writer", co: "Cascade Review", date: "2016 – 2019", desc: "Wrote long-form features on arts, culture, and Pacific Northwest history." }
    ],
    education: [
      { deg: "M.F.A. in Creative Writing", sch: "University of Oregon", yr: "2016" },
      { deg: "B.A. in English Literature", sch: "Reed College", yr: "2012" }
    ],
    skills: ["Copyediting", "Literary Nonfiction", "Research", "Content Strategy", "Proofreading", "Publishing"]
  },
  nature: {
    name: "Jordan Park",
    role: "Environmental Scientist",
    email: "jordan.park@email.com",
    phone: "+1 (555) 456-7890",
    location: "Denver, CO",
    website: "",
    linkedin: "https://linkedin.com/in/jordanpark",
    summary: "Environmental scientist specializing in ecosystem restoration, water quality monitoring, and climate resilience planning for public agencies.",
    experience: [
      { job: "Environmental Scientist", co: "Rocky Mountain Conservation", date: "2020 – Present", desc: "Led wetland restoration projects across 3 watersheds, improving water quality metrics by 22%." },
      { job: "Field Technician", co: "EcoSurvey Group", date: "2018 – 2020", desc: "Conducted biodiversity surveys and soil sampling for state and federal land management." }
    ],
    education: [
      { deg: "M.S. in Environmental Science", sch: "Colorado State University", yr: "2018" },
      { deg: "B.S. in Biology", sch: "University of Colorado Boulder", yr: "2016" }
    ],
    skills: ["GIS", "Water Quality Testing", "Ecological Restoration", "Data Analysis", "Permitting", "Report Writing"]
  },
  ocean: {
    name: "Maya Chen",
    role: "Registered Nurse",
    email: "maya.chen@email.com",
    phone: "+1 (555) 567-8901",
    location: "San Diego, CA",
    website: "",
    linkedin: "https://linkedin.com/in/mayachen",
    summary: "Compassionate Registered Nurse with 5+ years in acute care and emergency medicine. BLS, ACLS, and PALS certified. Committed to patient advocacy and evidence-based practice.",
    experience: [
      { job: "Registered Nurse", co: "Pacific General Hospital", date: "2020 – Present", desc: "Provided direct patient care in a 30-bed medical-surgical unit with high patient turnover." },
      { job: "Emergency Department Technician", co: "Coastal Medical Center", date: "2018 – 2020", desc: "Assisted physicians with triage, IV placement, and patient stabilization in fast-paced ED environment." }
    ],
    education: [
      { deg: "B.S. in Nursing", sch: "University of San Diego", yr: "2018" }
    ],
    skills: ["Patient Care", "IV Therapy", "Wound Care", "Patient Education", "EHR Documentation", "BLS/ACLS"]
  },
  academic: {
    name: "Dr. Samuel Okoro",
    role: "PhD Candidate in Computer Science",
    email: "s.okoro@university.edu",
    phone: "+1 (555) 678-9012",
    location: "Cambridge, MA",
    website: "https://samokoro.cs.university.edu",
    linkedin: "https://linkedin.com/in/samokoro",
    summary: "Computer Science PhD candidate researching machine learning applications for climate modeling. Published 3 peer-reviewed papers at top-tier conferences.",
    experience: [
      { job: "Graduate Research Assistant", co: "MIT CSAIL", date: "2020 – Present", desc: "Developed neural network architectures for downscaling global climate models to regional scales." },
      { job: "Teaching Assistant", co: "MIT Department of EECS", date: "2019 – 2021", desc: "Led weekly recitation sections for undergraduate algorithms course with 120+ students." }
    ],
    education: [
      { deg: "PhD Candidate in Computer Science", sch: "Massachusetts Institute of Technology", yr: "2020 – Present" },
      { deg: "M.S. in Computer Science", sch: "Stanford University", yr: "2020" },
      { deg: "B.S. in Mathematics", sch: "Morehouse College", yr: "2018" }
    ],
    skills: ["Python", "PyTorch", "Climate Modeling", "LaTeX", "Research Methods", "Academic Writing"]
  },
  "two-column": {
    name: "Riley Morgan",
    role: "UX Researcher",
    email: "riley.morgan@email.com",
    phone: "+1 (555) 789-0123",
    location: "Chicago, IL",
    website: "https://rileymorgan.research",
    linkedin: "https://linkedin.com/in/rileymorgan",
    summary: "UX researcher blending qualitative interviews and quantitative analytics to inform product decisions. Experience with mixed-methods studies in fintech and healthtech.",
    experience: [
      { job: "Senior UX Researcher", co: "Finovate Labs", date: "2021 – Present", desc: "Led generative and evaluative research for banking app used by 500k+ customers." },
      { job: "UX Researcher", co: "HealthPulse", date: "2019 – 2021", desc: "Conducted contextual inquiries and usability tests for telehealth platform." }
    ],
    education: [
      { deg: "M.S. in Human-Computer Interaction", sch: "DePaul University", yr: "2019" },
      { deg: "B.A. in Psychology", sch: "Northwestern University", yr: "2017" }
    ],
    skills: ["User Interviews", "Usability Testing", "Surveys", "Personas", "Journey Mapping", "Data Synthesis", "Figma", "SPSS"]
  },
  onepage: {
    name: "Taylor Kim",
    role: "Marketing Coordinator",
    email: "taylor.kim@email.com",
    phone: "+1 (555) 890-1234",
    location: "Atlanta, GA",
    website: "",
    linkedin: "https://linkedin.com/in/taylorkim",
    summary: "Marketing coordinator with 3 years of experience managing social media campaigns, email newsletters, and brand partnerships for consumer brands.",
    experience: [
      { job: "Marketing Coordinator", co: "BrightSpark Agency", date: "2022 – Present", desc: "Managed Instagram and TikTok accounts with combined following of 150k+." },
      { job: "Marketing Assistant", co: "Pixel Pop Media", date: "2021 – 2022", desc: "Supported email marketing campaigns with average open rate of 28%." }
    ],
    education: [
      { deg: "B.A. in Marketing", sch: "Georgia State University", yr: "2021" }
    ],
    skills: ["Social Media Management", "Email Marketing", "Content Creation", "Canva", "Google Analytics", "Copywriting"]
  },
  corporate: {
    name: "Jonathan Pierce",
    role: "Financial Analyst",
    email: "j.pierce@email.com",
    phone: "+1 (555) 901-2345",
    location: "New York, NY",
    website: "",
    linkedin: "https://linkedin.com/in/jonathanpierce",
    summary: "Financial analyst with expertise in financial modeling, variance analysis, and board reporting. CFA Level II candidate.",
    experience: [
      { job: "Financial Analyst", co: "Meridian Capital", date: "2021 – Present", desc: "Prepared monthly board reports and quarterly forecasts for $500M investment portfolio." },
      { job: "Junior Analyst", co: "Summit Financial Group", date: "2019 – 2021", desc: "Built Excel financial models supporting M&A due diligence for 5 acquisitions." }
    ],
    education: [
      { deg: "B.S. in Finance", sch: "New York University Stern", yr: "2019" }
    ],
    skills: ["Financial Modeling", "Excel", "Variance Analysis", "Forecasting", "PowerPoint", "SQL", "Bloomberg Terminal"]
  },
  fashion: {
    name: "Sienna Blake",
    role: "Fashion Designer",
    email: "sienna.blake@email.com",
    phone: "+1 (555) 012-3456",
    location: "Los Angeles, CA",
    website: "https://siennablake.studio",
    linkedin: "https://linkedin.com/in/siennablake",
    summary: "Fashion designer specializing in sustainable womenswear and capsule collections. Launched independent label featured in regional fashion weeks.",
    experience: [
      { job: "Head Designer", co: "Sienna Blake Studio", date: "2020 – Present", desc: "Designed and produced 3 seasonal collections using deadstock and organic textiles." },
      { job: "Assistant Designer", co: "Coastline Apparel", date: "2018 – 2020", desc: "Assisted in technical design and fabric sourcing for ready-to-wear lines." }
    ],
    education: [
      { deg: "B.F.A. in Fashion Design", sch: "Fashion Institute of Design & Merchandising", yr: "2018" }
    ],
    skills: ["Pattern Making", "Draping", "Illustration", "Tech Packs", "Sustainable Textiles", "Garment Construction", "Adobe Illustrator"]
  },
  medical: {
    name: "Dr. Carlos Mendez",
    role: "Family Medicine Physician",
    email: "carlos.mendez@email.com",
    phone: "+1 (555) 123-9876",
    location: "Houston, TX",
    website: "",
    linkedin: "https://linkedin.com/in/carlosmendezmd",
    summary: "Board-eligible Family Medicine physician providing comprehensive primary care to diverse patient populations. Fluent in English and Spanish.",
    experience: [
      { job: "Resident Physician", co: "Memorial Hermann Hospital", date: "2021 – Present", desc: "Managed outpatient clinic panel of 20+ patients daily in underserved community." },
      { job: "Medical Intern", co: "Baylor College of Medicine", date: "2020 – 2021", desc: "Completed rotations in internal medicine, pediatrics, obstetrics, and psychiatry." }
    ],
    education: [
      { deg: "M.D.", sch: "Baylor College of Medicine", yr: "2020" },
      { deg: "B.S. in Biology", sch: "University of Texas at Austin", yr: "2016" }
    ],
    skills: ["Patient Diagnosis", "Primary Care", "Patient Counseling", "EMR Documentation", "Spanish (fluent)", "Clinical Procedures"]
  },
  legal: {
    name: "Rachel Sterling",
    role: "Associate Attorney",
    email: "r.sterling@email.com",
    phone: "+1 (555) 234-9876",
    location: "Boston, MA",
    website: "",
    linkedin: "https://linkedin.com/in/rachelsterlingesq",
    summary: "Associate attorney focused on corporate governance, contract negotiation, and regulatory compliance for technology and life sciences clients.",
    experience: [
      { job: "Associate Attorney", co: "Harrington & Cole LLP", date: "2021 – Present", desc: "Drafted and negotiated commercial contracts for SaaS and biotech clients." },
      { job: "Judicial Clerk", co: "Massachusetts Appeals Court", date: "2020 – 2021", desc: "Researched and drafted memoranda on contract and tort law for appellate review." }
    ],
    education: [
      { deg: "J.D.", sch: "Harvard Law School", yr: "2021" },
      { deg: "B.A. in Political Science", sch: "Williams College", yr: "2018" }
    ],
    skills: ["Contract Drafting", "Legal Research", "Corporate Governance", "Regulatory Compliance", "Client Counseling", "Oral Argument"]
  },
  student: {
    name: "Jamal Williams",
    role: "Computer Science Student",
    email: "jamal.williams@email.com",
    phone: "+1 (555) 345-9876",
    location: "Austin, TX",
    website: "https://jamalwilliams.dev",
    linkedin: "https://linkedin.com/in/jamalwilliams",
    summary: "Computer Science junior with hands-on experience building full-stack web applications. Seeking summer 2026 software engineering internship.",
    experience: [
      { job: "Teaching Assistant", co: "UT Austin CS Department", date: "2025 – Present", desc: "Held weekly office hours and graded assignments for 80+ introductory programming students." },
      { job: "Web Development Intern", co: "Startup ATX", date: "Summer 2024", desc: "Built internal dashboard using React and Node.js, reducing manual reporting time by 40%." }
    ],
    education: [
      { deg: "B.S. in Computer Science (Expected 2026)", sch: "University of Texas at Austin", yr: "2022 – 2026" }
    ],
    skills: ["JavaScript", "React", "Node.js", "Python", "HTML/CSS", "Git", "SQL"]
  },
  freelancer: {
    name: "Darius Boone",
    role: "Freelance Motion Designer",
    email: "darius@boonemotion.com",
    phone: "+1 (555) 456-9876",
    location: "Nashville, TN",
    website: "https://boonemotion.com",
    linkedin: "https://linkedin.com/in/dariusboone",
    summary: "Freelance motion designer creating animated content for music artists, tech startups, and social agencies. Delivered 40+ projects across 3 years.",
    experience: [
      { job: "Freelance Motion Designer", co: "Self-Employed", date: "2021 – Present", desc: "Created music visualizers, explainer videos, and social content for 25+ clients." },
      { job: "Junior Motion Designer", co: "Pixel Reel Studios", date: "2019 – 2021", desc: "Produced broadcast graphics and title sequences for regional television spots." }
    ],
    education: [
      { deg: "B.F.A. in Digital Arts", sch: "Belmont University", yr: "2019" }
    ],
    skills: ["After Effects", "Cinema 4D", "Motion Graphics", "Video Editing", "Illustration", "Sound Design"]
  },
  artist: {
    name: "Zahara Ndiaye",
    role: "Multimedia Artist",
    email: "zahara@ndiaye.art",
    phone: "+1 (555) 567-0123",
    location: "Oakland, CA",
    website: "https://ndiaye.art",
    linkedin: "https://linkedin.com/in/zahanandiaye",
    summary: "Multimedia artist working at the intersection of painting, digital installation, and community practice. Exhibited in 3 solo and 12 group shows.",
    experience: [
      { job: "Multimedia Artist", co: "Self-Employed", date: "2018 – Present", desc: "Produced large-scale installations exploring diaspora, memory, and urban space." },
      { job: "Teaching Artist", co: "Oakland Youth Arts Collective", date: "2019 – Present", desc: "Led weekly painting and mixed-media workshops for youth ages 12–18." }
    ],
    education: [
      { deg: "M.F.A. in Studio Art", sch: "California College of the Arts", yr: "2018" },
      { deg: "B.A. in Art Practice", sch: "UC Berkeley", yr: "2014" }
    ],
    skills: ["Oil Painting", "Digital Illustration", "Installation Art", "Community Arts", "Grant Writing", "Exhibition Curation"]
  },
  engineer: {
    name: "Marcus Wei",
    role: "Mechanical Engineer",
    email: "marcus.wei@email.com",
    phone: "+1 (555) 678-0123",
    location: "Detroit, MI",
    website: "",
    linkedin: "https://linkedin.com/in/marcuswei",
    summary: "Mechanical engineer specializing in CAD design, prototyping, and manufacturing for automotive and consumer products. PE candidate.",
    experience: [
      { job: "Mechanical Engineer", co: "AutoMotion Systems", date: "2020 – Present", desc: "Designed injection-molded components for vehicle interiors, reducing part weight by 12%." },
      { job: "Design Engineer", co: "Precision Tool & Die", date: "2018 – 2020", desc: "Created 3D models and technical drawings for custom manufacturing tooling." }
    ],
    education: [
      { deg: "B.S. in Mechanical Engineering", sch: "University of Michigan", yr: "2018" }
    ],
    skills: ["SolidWorks", "CAD", "FEA", "Prototyping", "Manufacturing", "GD&T", "MATLAB"]
  }
};

// Template registry — single source of truth for all 20 templates
// Each template: id, name, category, description, atsFriendly, bestFor, css, render
const TEMPLATES = [
  {
    id: 'modern',
    name: 'Modern',
    category: 'Creative',
    description: 'Single column with rounded accents, vibrant gradient accent bar, and spacious typography.',
    atsFriendly: true,
    bestFor: ['Designers', 'Marketers', 'General'],
    css: `.theme-modern{--accent:#6366f1;--primary-dark:#4f46e5}.theme-modern .resume-head{border-bottom:none;padding:30px;border-radius:20px;background:linear-gradient(135deg,#6366f1,#4f46e5);color:#fff;margin-bottom:0}.theme-modern .resume-head h1,.resume-head .resume-name{color:#fff}.theme-modern .resume-head .role{color:#c7d2fe}.theme-modern .resume-head .contact{color:#e0e7ff}.theme-modern .resume-head .contact span i{color:#fff}.theme-modern .resume-sec{border-top:1px solid #e5e7eb;border-bottom:none;padding-top:16px}.theme-modern .resume-sec h2{border-bottom:2px solid #6366f1;color:#4f46e5}`
  },
  {
    id: 'classic',
    name: 'Classic',
    category: 'Professional',
    description: 'Left-aligned header with serif typography, horizontal rules, and formal structure.',
    atsFriendly: true,
    bestFor: ['Corporate', 'Finance', 'Law'],
    css: `.theme-classic{--accent:#1e3a8a;--primary-dark:#1e3a8a;--font-serif:'Playfair Display',serif}.theme-classic .resume-head{text-align:left;border-bottom:none;padding:0 0 20px 0;margin-bottom:24px}.theme-classic .resume-head h1,.resume-head .resume-name{color:#1e3a8a;font-size:30px}.theme-classic .resume-head .role{color:#4b5563;text-transform:none;letter-spacing:normal}.theme-classic .resume-head .contact{justify-content:flex-start;margin-top:8px}.theme-classic .resume-head .contact span i{color:#1e3a8a}.theme-classic .resume-sec{border-top:2px solid #1e3a8a;border-bottom:none;padding-top:12px;margin-top:16px}.theme-classic .resume-sec h2{border-bottom:1px solid #d1d5db;color:#1e3a8a}`
  },
  {
    id: 'creative',
    name: 'Creative',
    category: 'Creative',
    description: 'Full-width vibrant gradient header band with bold typography and rounded section accents.',
    atsFriendly: false,
    bestFor: ['Artists', 'Designers', 'Marketers'],
    css: `.theme-creative{--accent:#f43f5e;--primary-dark:#db2777}.theme-creative .resume-head{background:linear-gradient(135deg,#f43f5e,#db2777);color:#fff;padding:32px;border-radius:0;border-bottom:none;margin-bottom:24px;text-align:center}.theme-creative .resume-head h1,.resume-head .resume-name{color:#fff}.theme-creative .resume-head .role{color:rgba(255,255,255,0.95)}.theme-creative .resume-head .contact{color:rgba(255,255,255,0.9);justify-content:center}.theme-creative .resume-head .contact span i{color:#fff}.theme-creative .resume-sec{border-left:4px solid #f43f5e;padding-left:16px}.theme-creative .resume-sec h2{color:#f43f5e;border-bottom:none}`
  },
  {
    id: 'minimal',
    name: 'Minimal',
    category: 'Professional',
    description: 'Single column with no borders, elegant whitespace, and refined typography.',
    atsFriendly: true,
    bestFor: ['General', 'Consultants'],
    css: `.theme-minimal{--accent:#374151;--primary-dark:#4b5563}.theme-minimal .resume-head{text-align:center;border-bottom:none;padding:0 0 24px 0;margin-bottom:28px}.theme-minimal .resume-head h1,.resume-head .resume-name{color:#111827;font-weight:400;font-size:28px}.theme-minimal .resume-head .role{color:#6b7280;font-weight:400;font-size:14px;text-transform:none;letter-spacing:normal}.theme-minimal .resume-head .contact{color:#6b7280}.theme-minimal .resume-sec{border:none;padding:0}.theme-minimal .resume-sec h2{color:#374151;font-weight:500;letter-spacing:.5px}`
  },
  {
    id: 'executive',
    name: 'Executive',
    category: 'Professional',
    description: 'Left sidebar with contact and skills, dark sophisticated theme for C-level leadership.',
    atsFriendly: true,
    bestFor: ['Executives', 'Directors', 'Senior Leadership'],
    css: `.theme-executive{--accent:#111827;--primary-dark:#1f2937}.theme-executive .resume-preview{background:#f3f4f6;color:#111}.theme-executive .resume-head{background:#111827;color:#fff;padding:24px;border-radius:12px;margin-bottom:0;text-align:center;border-bottom:none}.theme-executive .resume-head h1,.resume-head .resume-name{color:#fff}.theme-executive .resume-head .role{color:#93c5fd}.theme-executive .resume-head .contact{color:#d1d5db;justify-content:center}.theme-executive .resume-head .contact span i{color:#60a5fa}.theme-executive .preview-wrap{display:flex;flex-wrap:nowrap;gap:0}.theme-executive .resume-preview{width:100%;max-width:none;padding:0}.theme-executive .sidebar{width:34%;background:#111827;color:#f3f4f6;padding:24px;border-radius:12px 0 0 12px;box-sizing:border-box}.theme-executive .main{width:66%;padding:24px;box-sizing:border-box}.theme-executive .sidebar h3{color:#93c5fd;font-size:13px;text-transform:uppercase;letter-spacing:1px;margin-bottom:12px;border-bottom:1px solid #374151;padding-bottom:6px}.theme-executive .sidebar p, .theme-executive .sidebar li{color:#d1d5db;font-size:12px}.theme-executive .main .resume-sec{color:#111;border-bottom:1px solid #e5e7eb;padding-bottom:16px}.theme-executive .main .resume-sec h2{color:#111827;border-bottom-color:#e5e7eb}.theme-executive .main .entry-blk h3{color:#111827}.theme-executive .main .entry-blk p{color:#4b5563}.theme-executive .main ul.skills li{background:#e5e7eb;color:#111827}`
  },
  {
    id: 'tech',
    name: 'Tech',
    category: 'Creative',
    description: 'Right sidebar with contact and skills, dark header, developer-focused layout.',
    atsFriendly: true,
    bestFor: ['Engineers', 'Developers', 'IT'],
    css: `.theme-tech{--accent:#06b6d4;--primary-dark:#0891b2}.theme-tech .resume-preview{background:#f8fafc}.theme-tech .resume-head{background:linear-gradient(135deg,#0f172a,#1e293b);color:#fff;padding:30px;border-radius:16px;margin-bottom:24px;text-align:center;border-bottom:none}.theme-tech .resume-head h1,.resume-head .resume-name{color:#fff}.theme-tech .resume-head .role{color:#22d3ee}.theme-tech .resume-head .contact{color:#cbd5e1}.theme-tech .preview-wrap{display:flex;flex-wrap:nowrap;gap:0}.theme-tech .resume-preview{width:100%;max-width:none;padding:0}.theme-tech .main{width:66%;padding:30px;box-sizing:border-box}.theme-tech .sidebar{width:34%;background:#0f172a;color:#f8fafc;padding:24px;border-radius:0 12px 12px 0;box-sizing:border-box}.theme-tech .main .resume-sec{color:#0f172a;border-bottom:1px solid #e2e8f0;padding-bottom:20px}.theme-tech .main .resume-sec h2{color:#0f172a;border-bottom-color:#cbd5e1}.theme-tech .main .entry-blk h3{color:#0f172a}.theme-tech .main .entry-blk p{color:#475569}.theme-tech .main ul.skills li{background:#e2e8f0;color:#0f172a;border:1px solid #cbd5e1}.theme-tech .sidebar h3{color:#22d3ee;font-size:13px;text-transform:uppercase;letter-spacing:1px;margin-bottom:12px;border-bottom:1px solid #334155;padding-bottom:6px}.theme-tech .sidebar p, .theme-tech .sidebar li{color:#cbd5e1;font-size:12px}`
  },
  {
    id: 'vintage',
    name: 'Vintage',
    category: 'Creative',
    description: 'Left-aligned timeline with dates on the left, soft pink serif typography.',
    atsFriendly: true,
    bestFor: ['Writers', 'Artists', 'Creatives'],
    css: `.theme-vintage{--accent:#db2777;--primary-dark:#be185d}.theme-vintage .resume-head{text-align:center;border-bottom:none;padding:24px 0;margin-bottom:24px}.theme-vintage .resume-head h1,.resume-head .resume-name{font-family:'Playfair Display',serif;color:#831843}.theme-vintage .resume-head .role{color:#be185d;font-style:italic}.theme-vintage .resume-sec{border-left:3px solid #db2777;padding-left:20px}.theme-vintage .resume-sec h2{color:#831843;border-bottom:none;font-family:'Playfair Display',serif}.theme-vintage .entry-blk{border-left:2px solid #fbcfe8;padding-left:16px}.theme-vintage .entry-blk .meta{display:flex;flex-direction:column;align-items:flex-start}`
  },
  {
    id: 'nature',
    name: 'Nature',
    category: 'Creative',
    description: 'Right-aligned timeline with dates on the right, green earthy tones.',
    atsFriendly: true,
    bestFor: ['Environmental', 'Wellness', 'Non-profit'],
    css: `.theme-nature{--accent:#10b981;--primary-dark:#059669}.theme-nature .resume-head{text-align:center;border-bottom:none;padding:24px 0;margin-bottom:24px}.theme-nature .resume-head h1,.resume-head .resume-name{font-family:'Playfair Display',serif;color:#14532d}.theme-nature .resume-head .role{color:#15803d;font-style:italic}.theme-nature .resume-sec{border-right:3px solid #10b981;padding-right:20px}.theme-nature .resume-sec h2{color:#14532d;border-bottom:none;font-family:'Playfair Display',serif}.theme-nature .entry-blk{border-right:2px solid #bbf7d0;padding-right:16px}.theme-nature .entry-blk .meta{display:flex;flex-direction:column;align-items:flex-end}`
  },
  {
    id: 'ocean',
    name: 'Ocean',
    category: 'Professional',
    description: 'Right sidebar with contact and skills, calm blue theme for healthcare and finance.',
    atsFriendly: true,
    bestFor: ['Healthcare', 'Finance', 'Education'],
    css: `.theme-ocean{--accent:#0ea5e9;--primary-dark:#0284c7}.theme-ocean .resume-preview{background:#f0f9ff}.theme-ocean .resume-head{background:#0ea5e9;color:#fff;padding:24px;border-radius:12px;margin-bottom:0;text-align:center;border-bottom:none}.theme-ocean .resume-head h1,.resume-head .resume-name{color:#fff}.theme-ocean .resume-head .role{color:#bae6fd}.theme-ocean .resume-head .contact{color:#e0f2fe;justify-content:center}.theme-ocean .resume-head .contact span i{color:#fff}.theme-ocean .preview-wrap{display:flex;flex-wrap:nowrap;gap:0}.theme-ocean .resume-preview{width:100%;max-width:none;padding:0}.theme-ocean .main{width:66%;padding:24px;box-sizing:border-box}.theme-ocean .sidebar{width:34%;background:#0ea5e9;color:#fff;padding:24px;border-radius:0 12px 12px 0;box-sizing:border-box}.theme-ocean .sidebar h3{color:#bae6fd;font-size:13px;text-transform:uppercase;letter-spacing:1px;margin-bottom:12px;border-bottom:1px solid #7dd3fc;padding-bottom:6px}.theme-ocean .sidebar p, .theme-ocean .sidebar li{color:#f0f9ff;font-size:12px}.theme-ocean .main .resume-sec{color:#0c4a6e;border-bottom:1px solid #bae6fd;padding-bottom:16px}.theme-ocean .main .resume-sec h2{color:#0c4a6e;border-bottom-color:#bae6fd}.theme-ocean .main .entry-blk h3{color:#0c4a6e}.theme-ocean .main .entry-blk p{color:#1e3a8a}.theme-ocean .main ul.skills li{background:#bae6fd;color:#0c4a6e}`
  },
  {
    id: 'academic',
    name: 'Academic',
    category: 'Academic',
    description: 'Left-aligned header with serif typography, formal structure for researchers and professors.',
    atsFriendly: true,
    bestFor: ['Academia', 'Research', 'Education'],
    css: `.theme-academic{--accent:#4f46e5;--primary-dark:#4338ca;--font-serif:'Playfair Display',serif}.theme-academic .resume-head{text-align:left;border-bottom:none;padding:0 0 20px 0;margin-bottom:24px}.theme-academic .resume-head h1,.resume-head .resume-name{font-family:'Playfair Display',serif;color:#4f46e5;font-size:30px}.theme-academic .resume-head .role{color:#4338ca;font-weight:600;text-transform:none}.theme-academic .resume-head .contact{justify-content:flex-start;margin-top:8px}.theme-academic .resume-head .contact span i{color:#4f46e5}.theme-academic .resume-sec{border-top:2px solid #4f46e5;border-bottom:none;padding-top:12px;margin-top:16px}.theme-academic .resume-sec h2{border-bottom:1px solid #c7d2fe;color:#4f46e5;font-family:'Playfair Display',serif}`
  },
  {
    id: 'two-column',
    name: 'Two-Column',
    category: 'Professional',
    description: 'Left sidebar with contact/skills, right column with experience/education.',
    atsFriendly: false,
    bestFor: ['General', 'Consultants'],
    css: `.theme-two-column{--accent:#059669;--primary-dark:#047857}.theme-two-column .resume-preview{background:#f8fafc}.theme-two-column .resume-head{text-align:left;border-bottom:none;padding:0 0 20px 0;margin-bottom:20px}.theme-two-column .resume-head h1,.resume-head .resume-name{color:#064e3b}.theme-two-column .resume-head .role{color:#059669}.theme-two-column .resume-head .contact{justify-content:flex-start}.theme-two-column .preview-wrap{display:flex;flex-wrap:nowrap;gap:0}.theme-two-column .resume-preview{width:100%;max-width:none;padding:0}.theme-two-column .main{width:66%;padding:30px;box-sizing:border-box}.theme-two-column .sidebar{width:34%;background:#059669;color:#ecfdf5;padding:24px;border-radius:12px 0 0 12px;box-sizing:border-box}.theme-two-column .sidebar h3{color:#a7f3d0;font-size:13px;text-transform:uppercase;letter-spacing:1px;margin-bottom:12px;border-bottom:1px solid #34d399;padding-bottom:6px}.theme-two-column .sidebar p, .theme-two-column .sidebar li{color:#d1fae5;font-size:12px}.theme-two-column .main .resume-sec{color:#064e3b;border-bottom:1px solid #bbf7d0;padding-bottom:16px}.theme-two-column .main .resume-sec h2{color:#064e3b;border-bottom-color:#bbf7d0}.theme-two-column .main .entry-blk h3{color:#064e3b}.theme-two-column .main .entry-blk p{color:#14532d}.theme-two-column .main ul.skills li{background:#ecfdf5;color:#064e3b;border:1px solid #bbf7d0}`
  },
  {
    id: 'onepage',
    name: 'One-Page',
    category: 'Professional',
    description: 'Compact multi-column layout with tight spacing for single-page resumes.',
    atsFriendly: true,
    bestFor: ['Entry Level', 'General'],
    css: `.theme-onepage{--accent:#dc2626;--primary-dark:#b91c1c}.theme-onepage .resume-preview{font-size:11px;line-height:1.35;padding:16px;background:#fff}.theme-onepage .resume-head{text-align:center;border-bottom:2px solid #dc2626;padding-bottom:12px;margin-bottom:16px}.theme-onepage .resume-head h1,.resume-head .resume-name{font-size:22px;margin-bottom:4px}.theme-onepage .resume-head .role{font-size:12px}.theme-onepage .resume-head .contact{font-size:10px;margin-top:4px}.theme-onepage .resume-sec{margin-bottom:14px}.theme-onepage .resume-sec h2{font-size:12px;margin-bottom:8px;letter-spacing:1px}.theme-onepage .entry-blk{margin-bottom:10px}.theme-onepage .entry-blk h3{font-size:13px;margin-bottom:1px}.theme-onepage .entry-blk .meta{font-size:9.5px;margin-bottom:2px}.theme-onepage .entry-blk p{font-size:10.5px;margin-bottom:1px}.theme-onepage ul.skills{margin-top:4px}.theme-onepage ul.skills li{font-size:9.5px;padding:2px 8px}`
  },
  {
    id: 'corporate',
    name: 'Corporate',
    category: 'Professional',
    description: 'Left-aligned timeline with dates on left, professional blue/gray palette for business.',
    atsFriendly: true,
    bestFor: ['Business', 'Finance', 'Corporate'],
    css: `.theme-corporate{--accent:#1e40af;--primary-dark:#1d4ed8}.theme-corporate .resume-head{text-align:left;border-bottom:none;padding:0 0 20px 0;margin-bottom:24px}.theme-corporate .resume-head h1,.resume-head .resume-name{color:#1e40af}.theme-corporate .resume-head .role{color:#4b5563}.theme-corporate .resume-head .contact{justify-content:flex-start}.theme-corporate .resume-sec{border-left:3px solid #1e40af;padding-left:20px}.theme-corporate .resume-sec h2{color:#1e40af;border-bottom:none}.theme-corporate .entry-blk{border-left:2px solid #bfdbfe;padding-left:16px}.theme-corporate .entry-blk .meta{display:flex;flex-direction:column;align-items:flex-start}`
  },
  {
    id: 'fashion',
    name: 'Fashion',
    category: 'Creative',
    description: 'Right-aligned timeline with dates on right, high-contrast black and white editorial style.',
    atsFriendly: true,
    bestFor: ['Fashion', 'Editorial', 'Models'],
    css: `.theme-fashion{--accent:#111827;--primary-dark:#1f2937}.theme-fashion .resume-head{text-align:center;border-bottom:none;padding:24px 0;margin-bottom:24px}.theme-fashion .resume-head h1,.resume-head .resume-name{font-family:'Playfair Display',serif;color:#111827;letter-spacing:3px}.theme-fashion .resume-head .role{color:#374151;text-transform:uppercase;letter-spacing:2px}.theme-fashion .resume-sec{border-right:3px solid #111827;padding-right:20px}.theme-fashion .resume-sec h2{color:#111827;border-bottom:none;letter-spacing:2px}.theme-fashion .entry-blk{border-right:2px solid #e5e7eb;padding-right:16px}.theme-fashion .entry-blk .meta{display:flex;flex-direction:column;align-items:flex-end}`
  },
  {
    id: 'medical',
    name: 'Medical',
    category: 'Professional',
    description: 'Left-aligned header with teal clinical palette, clean and trustworthy for healthcare.',
    atsFriendly: true,
    bestFor: ['Nurses', 'Doctors', 'Healthcare'],
    css: `.theme-medical{--accent:#0891b2;--primary-dark:#0e7490}.theme-medical .resume-head{text-align:left;border-bottom:none;padding:0 0 20px 0;margin-bottom:24px}.theme-medical .resume-head h1,.resume-head .resume-name{color:#0891b2;font-size:28px}.theme-medical .resume-head .role{color:#0e7490}.theme-medical .resume-head .contact{justify-content:flex-start}.theme-medical .resume-sec{border-top:2px solid #0891b2;border-bottom:none;padding-top:12px;margin-top:16px}.theme-medical .resume-sec h2{border-bottom:1px solid #bae6fd;color:#0891b2}`
  },
  {
    id: 'legal',
    name: 'Legal',
    category: 'Professional',
    description: 'Single column black and gold formal theme with clear typography for law professionals.',
    atsFriendly: true,
    bestFor: ['Lawyers', 'Legal', 'Finance'],
    css: `.theme-legal{--accent:#78350f;--primary-dark:#a16207}.theme-legal .resume-head{text-align:center;border-bottom:none;padding:24px 0;margin-bottom:24px}.theme-legal .resume-head h1,.resume-head .resume-name{font-family:'Playfair Display',serif;color:#78350f}.theme-legal .resume-head .role{color:#a16207;font-style:italic}.theme-legal .resume-sec{border-left:3px solid #78350f;padding-left:20px}.theme-legal .resume-sec h2{color:#78350f;border-bottom:none}.theme-legal .entry-blk{border-left:2px solid #fcd34d;padding-left:16px}.theme-legal .entry-blk .meta{display:flex;flex-direction:column;align-items:flex-start}`
  },
  {
    id: 'student',
    name: 'Student (Entry Level)',
    category: 'Entry Level',
    description: 'Simple, friendly layout with rounded cards and approachable typography for new grads.',
    atsFriendly: true,
    bestFor: ['Students', 'Interns', 'Recent Grads'],
    css: `.theme-student{--accent:#2563eb;--primary-dark:#1d4ed8}.theme-student .resume-head{text-align:center;border-bottom:none;padding:24px 0;margin-bottom:24px}.theme-student .resume-head h1,.resume-head .resume-name{color:#2563eb;font-size:26px}.theme-student .resume-head .role{color:#1d4ed8}.theme-student .resume-sec{border:1px solid #dbeafe;border-radius:12px;padding:16px;margin-bottom:16px}.theme-student .resume-sec h2{color:#2563eb;border-bottom:none}.theme-student .entry-blk{background:#f0f9ff;border-radius:8px;padding:12px}.theme-student ul.skills li{background:#dbeafe;color:#1d4ed8}`
  },
  {
    id: 'freelancer',
    name: 'Freelancer',
    category: 'Creative',
    description: 'Project-focused layout with project cards highlighting clients and deliverables.',
    atsFriendly: true,
    bestFor: ['Freelancers', 'Contractors', 'Creatives'],
    css: `.theme-freelancer{--accent:#7c3aed;--primary-dark:#6b21a8}.theme-freelancer .resume-head{text-align:center;border-bottom:none;padding:24px 0;margin-bottom:24px}.theme-freelancer .resume-head h1,.resume-head .resume-name{color:#7c3aed}.theme-freelancer .resume-head .role{color:#6b21a8}.theme-freelancer .resume-sec{border-left:4px solid #7c3aed;padding-left:20px}.theme-freelancer .resume-sec h2{color:#7c3aed;border-bottom:none}.theme-freelancer .entry-blk{background:#faf5ff;border-radius:8px;padding:14px;margin-bottom:14px}.theme-freelancer .entry-blk h3{color:#4c1d95}.theme-freelancer .entry-blk p{color:#5b21b6}.theme-freelancer ul.skills li{background:#f0f9ff;color:#6b21a8;border:1px solid #c4b5fd}`
  },
  {
    id: 'artist',
    name: 'Artist',
    category: 'Creative',
    description: 'Photo-left header with bold colors and expressive typography for portfolios.',
    atsFriendly: false,
    bestFor: ['Artists', 'Musicians', 'Creatives'],
    css: `.theme-artist{--accent:#ef4444;--primary-dark:#dc2626}.theme-artist .resume-head{background:#fff;color:#111827;padding:24px;border-radius:0;border-bottom:none;margin-bottom:24px;display:flex;flex-wrap:wrap;align-items:center;gap:24px}.theme-artist .resume-head .photo{margin:0}.theme-artist .resume-head h1,.theme-artist .resume-head .resume-name{color:#111827;font-size:30px}.theme-artist .resume-head .role{color:#dc2626}.theme-artist .resume-head .contact{color:#374151;justify-content:flex-start}.theme-artist .resume-sec{border-left:4px solid #ef4444;padding-left:20px}.theme-artist .resume-sec h2{color:#ef4444;border-bottom:none}.theme-artist ul.skills li{background:#fee2e2;color:#dc2626}`
  },
  {
    id: 'engineer',
    name: 'Engineer',
    category: 'Professional',
    description: 'Structured technical layout with code-block styling and clear sections.',
    atsFriendly: true,
    bestFor: ['Engineers', 'Technical', 'Systems'],
    css: `.theme-engineer{--accent:#0f172a;--primary-dark:#1e293b}.theme-engineer .resume-head{border:2px solid #0f172a;border-radius:8px;padding:20px;text-align:center;margin-bottom:24px;background:#f8fafc}.theme-engineer .resume-head h1,.resume-head .resume-name{color:#0f172a}.theme-engineer .resume-head .role{color:#334155}.theme-engineer .resume-sec{border:1px solid #e2e8f0;border-radius:8px;padding:16px;margin-bottom:16px}.theme-engineer .resume-sec h2{color:#0f172a;border-bottom:none}.theme-engineer .entry-blk{background:#f1f5f9;border-radius:6px;padding:12px}.theme-engineer ul.skills li{background:#e2e8f0;color:#0f172a;border:1px solid #cbd5e1}`
  }
];

// ============================================================================
// Base CSS shared by all templates + theme-specific overrides
// ============================================================================

const BASE_CSS = `
  .resume-preview{padding:40px;max-width:850px;margin:0 auto;font-size:13px;line-height:1.6;color:#333;background:var(--white)}
  .resume-head{text-align:center;border-bottom:3px solid var(--accent,var(--primary));padding-bottom:20px;margin-bottom:22px}
  .resume-head .photo{width:70px;height:70px;border-radius:50%;margin:0 auto 12px;object-fit:cover;border:3px solid var(--accent,var(--primary))}
  .resume-head h1,.resume-head .resume-name{font-family:'Playfair Display',serif;font-size:26px;color:var(--text);margin-bottom:4px}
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
  executive: `.theme-executive{--accent:#111827;--primary-dark:#1f2937}.theme-executive .resume-preview{background:#111827;color:#f3f4f6}.theme-executive .resume-head{background:#0f172a}.theme-executive .resume-sec h2{border-bottom-color:#374151}.theme-executive .resume-sec,.theme-executive .entry-blk h3{color:#fff}.theme-executive .entry-blk .meta,.theme-executive .entry-blk p{color:#d1d5db}.theme-executive ul.skills li{background:rgba(99,102,241,0.2);color:#60a5fa}`,
  tech: `.theme-tech{--accent:#06b6d4;--primary-dark:#0891b2}.theme-tech .resume-preview{background:#f8fafc}.theme-tech .resume-head{background:linear-gradient(135deg,#0f172a,#1e293b);color:#fff}.theme-tech .resume-head .role{color:#22d3ee}.theme-tech .resume-head .contact{color:#cbd5e1}.theme-tech .resume-sec h2{color:#0f172a}.theme-tech .entry-blk h3{color:#0f172a}.theme-tech .entry-blk p{color:#475569}.theme-tech ul.skills li{background:#fff;color:#0f172a;border:1px solid #cbd5e1}`,
  vintage: `.theme-vintage{--accent:#db2777;--primary-dark:#be185d}`,
  nature: `.theme-nature{--accent:#10b981;--primary-dark:#059669}`,
  ocean: `.theme-ocean{--accent:#0ea5e9;--primary-dark:#0284c7}`,
  academic: `.theme-academic{--accent:#4f46e5;--primary-dark:#4338ca;--font-serif:'Playfair Display',serif}.theme-academic .resume-sec h2{font-family:var(--font-serif)}`,
  'two-column': `.theme-two-column{--accent:#059669;--primary-dark:#047857}.theme-two-column .resume-head{display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;border-bottom:none;padding-bottom:0;margin-bottom:20px}.theme-two-column .resume-head .photo{margin:0}.theme-two-column .resume-head .contact{justify-content:flex-start;margin-top:8px}.theme-two-column .resume-sec h2{border-bottom:2px solid var(--accent)}`,
  onepage: `.theme-onepage{--accent:#dc2626;--primary-dark:#b91c1c}.theme-onepage .resume-preview{font-size:11.5px;line-height:1.4;padding:24px}.theme-onepage .resume-head{padding-bottom:14px;margin-bottom:14px}.theme-onepage .resume-sec{margin-bottom:14px}.theme-onepage .resume-sec h2{font-size:12px;margin-bottom:10px}.theme-onepage .entry-blk{margin-bottom:10px}`,
  corporate: `.theme-corporate{--accent:#1e40af;--primary-dark:#1d4ed8}`,
  fashion: `.theme-fashion{--accent:#111827;--primary-dark:#1f2937}.theme-fashion .resume-head{border-bottom:none;text-transform:uppercase;letter-spacing:2px}.theme-fashion .resume-head h1,.resume-head .resume-name{letter-spacing:3px}.theme-fashion .resume-sec h2{letter-spacing:2px;color:var(--accent)}`,
  medical: `.theme-medical{--accent:#0891b2;--primary-dark:#0e7490}`,
  legal: `.theme-legal{--accent:#78350f;--primary-dark:#a16207}.theme-legal .resume-head{border-bottom:3px solid var(--accent)}.theme-legal .resume-sec h2{color:var(--accent)}`,
  student: `.theme-student{--accent:#2563eb;--primary-dark:#1d4ed8}`,
  freelancer: `.theme-freelancer{--accent:#7c3aed;--primary-dark:#6b21a8}`,
  artist: `.theme-artist{--accent:#ef4444;--primary-dark:#dc2626}.theme-artist .resume-head{background:linear-gradient(135deg,var(--accent),#f97316);color:#fff;padding:24px;border-radius:14px;margin-bottom:22px;text-align:center}.theme-artist .resume-head h1,.theme-artist .resume-head .resume-name{color:#fff}.theme-artist .resume-head .role{color:rgba(255,255,255,0.9)}.theme-artist .resume-head .contact{color:rgba(255,255,255,0.9);justify-content:center}.theme-artist .resume-head .contact span i{color:#fff}`,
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
// Contrast checker (WCAG AA 4.5:1)
// ============================================================================
function getLuminance(rgb){
  const [r,g,b]=rgb.map(c=>{
    c=c/255;
    return c<=0.03928?c/12.92:Math.pow((c+0.055)/1.055,2.4);
  });
  return 0.2126*r+0.7152*g+0.0722*b;
}
function contrastRatio(c1,c2){
  const l1=getLuminance(c1), l2=getLuminance(c2);
  const light=Math.max(l1,l2), dark=Math.min(l1,l2);
  return (light+0.05)/(dark+0.05);
}
function parseColor(c){
  const m=c.match(/^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i);
  if(m) return [parseInt(m[1],16),parseInt(m[2],16),parseInt(m[3],16)];
  return null;
}
function checkContrast(){
  if(!window.TEMPLATES) return;
  const failures=[];
  window.TEMPLATES.forEach(t=>{
    const bgMatch=t.css.match(/--accent:#([0-9a-f]{6})/);
    if(!bgMatch) return;
    const bg=parseColor('#'+bgMatch[1]);
    if(!bg) return;
    // Check text on bg (dark text vs light bg, light text vs dark bg)
    const textOnBg=contrastRatio([0,0,0],bg);
    const whiteOnBg=contrastRatio([255,255,255],bg);
    if(textOnBg<4.5&&whiteOnBg<4.5){
      failures.push({template:t.name,bg:bgMatch[1],textOnBg:textOnBg.toFixed(2),whiteOnBg:whiteOnBg.toFixed(2)});
    }
  });
  if(failures.length){
    console.warn('[contrast] WCAG AA 4.5:1 failures:',failures);
  }else{
    console.log('[contrast] All template background/text pairs pass WCAG AA 4.5:1');
  }
}
if(typeof window!=='undefined'){
  window.addEventListener('load',checkContrast);
}

// ============================================================================
// Helper functions used by render functions
// ============================================================================

function esc(t) {
  const d = document.createElement('div');
  d.textContent = t;
  return d.innerHTML;
}

function contactLine(data, center, textColor) {
  const tc = textColor || 'var(--muted)';
  const parts = [
    data.email ? `<span style="display:flex;align-items:center;gap:4px"><i class="fa-solid fa-envelope" style="font-size:9px;color:${tc}"></i><span style="color:${tc}">${esc(data.email)}</span></span>` : '',
    data.phone ? `<span style="display:flex;align-items:center;gap:4px"><i class="fa-solid fa-phone" style="font-size:9px;color:${tc}"></i><span style="color:${tc}">${esc(data.phone)}</span></span>` : '',
    data.location ? `<span style="display:flex;align-items:center;gap:4px"><i class="fa-solid fa-location-dot" style="font-size:9px;color:${tc}"></i><span style="color:${tc}">${esc(data.location)}</span></span>` : ''
  ].filter(Boolean);
  const jc = center ? 'center' : 'flex-start';
  return parts.length ? `<div class="contact" style="font-size:11px;color:${tc};margin-top:6px;display:flex;justify-content:${jc};gap:8px;flex-wrap:wrap">${parts.map((p,i)=>i<parts.length-1?p+'<span style="color:${tc};margin:0 4px;white-space:nowrap">|</span>':p).join('')}</div>` : '';
}

function photoHtml(data) {
  if (!data.photo) return '';
  return `<img src="${esc(data.photo)}" class="photo" alt="Photo" style="width:70px;height:70px;border-radius:50%;margin:0 auto 12px;object-fit:cover;border:3px solid var(--accent,var(--primary))">`;
}

function summaryHtml(data, ats) {
  if (!data.summary) return '';
  const icon = ats ? '' : '<i class="fa-solid fa-pen-nib"></i> ';
  return `<div class="resume-sec"><h2>${icon}Summary</h2><p>${esc(data.summary)}</p></div>`;
}

function experienceHtml(data, ats) {
  if (!data.experience || data.experience.length === 0) return '';
  const desc = data.expDesc || '';
  const items = data.experience.filter(e => e.job || e.co).map(e => {
    const dateRange = (e.start || e.end) ? `${esc(e.start||'')}${e.start&&e.end?' – ':''}${e.end||(e.end===''?'Present':'')}` : '';
    const bullets = e.bullets ? e.bullets.split('\n').filter(b=>b.trim()).map(b=>`<li>${esc(b.trim())}</li>`).join('') : '';
    return `
      <div class="entry-blk">
        <h3>${esc(e.job || 'Position')}</h3>
        <div class="meta"><span>${esc(e.co || 'Company')}</span>${e.loc?'<span>·</span><span>'+esc(e.loc)+'</span>':''}${dateRange?'<span>·</span><span>'+dateRange+'</span>':''}</div>
        ${desc ? `<p>${esc(desc)}</p>` : ''}
        ${bullets ? `<ul class="skills" style="margin-top:6px">${bullets}</ul>` : ''}
      </div>
    `;
  }).join('');
  const icon = ats ? '' : '<i class="fa-solid fa-briefcase"></i> ';
  return `<div class="resume-sec"><h2>${icon}Experience</h2>${items}</div>`;
}

function educationHtml(data, ats) {
  if (!data.education || data.education.length === 0) return '';
  const items = data.education.filter(e => e.deg || e.sch).map(e => {
    const dateRange = (e.start || e.end) ? `${esc(e.start||'')}${e.start&&e.end?' – ':''}${e.end||(e.end===''?'Present':'')}` : '';
    return `
      <div class="entry-blk">
        <h3>${esc(e.deg || 'Degree')}</h3>
        <div class="meta"><span>${esc(e.sch || 'Institution')}</span>${e.loc?'<span>·</span><span>'+esc(e.loc)+'</span>':''}${dateRange?'<span>·</span><span>'+dateRange+'</span>':''}</div>
      </div>
    `;
  }).join('');
  const icon = ats ? '' : '<i class="fa-solid fa-graduation-cap"></i> ';
  return `<div class="resume-sec"><h2>${icon}Education</h2>${items}</div>`;
}

function skillsHtml(data, useBars, ats) {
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
    const icon = ats ? '' : '<i class="fa-solid fa-layer-group"></i> ';
    return `<div class="resume-sec"><h2>${icon}Skills</h2>${items}</div>`;
  } else {
    const items = data.skills.map(s => `<li>${esc(s.name || s)}</li>`).join('');
    const icon = ats ? '' : '<i class="fa-solid fa-layer-group"></i> ';
    return `<div class="resume-sec"><h2>${icon}Skills</h2><ul class="skills">${items}</ul></div>`;
  }
}

function headHtml(data, center) {
  const photo = photoHtml(data);
  const contact = contactLine(data, center);
  const align = center ? 'text-align:center' : 'text-align:left';
  // Only render head if there's a name or role; otherwise return empty
  if(!data.name && !data.role) return '';
  return `<div class="resume-head" style="${align};border-bottom:3px solid var(--accent,var(--primary));padding-bottom:20px;margin-bottom:22px">
    ${photo}
    ${data.name ? `<div class="resume-name" style="font-family:'Playfair Display',serif;font-size:26px;color:var(--text);margin-bottom:4px;font-weight:700">${esc(data.name)}</div>` : ''}
    ${data.role ? `<div class="role" style="color:var(--accent,var(--primary));font-weight:700;font-size:14px;letter-spacing:.5px;text-transform:uppercase">${esc(data.role)}</div>` : ''}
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
        html = `<div class="resume-head" style="background:linear-gradient(135deg,#6366f1,#4f46e5);color:#fff;padding:32px;border-radius:20px;margin-bottom:0;text-align:center">
          ${photoHtml(d)}
          ${d.name ? `<div class="resume-name" style="font-family:'Playfair Display',serif;font-size:30px;color:#fff;margin-bottom:6px;font-weight:700">${esc(d.name)}</div>` : ''}
          ${d.role ? `<div class="role" style="color:#c7d2fe;font-weight:600;font-size:15px;letter-spacing:.5px;text-transform:uppercase">${esc(d.role)}</div>` : ''}
          ${contactLine(d, true, '#fff')}
        </div>`;
        html += summaryHtml(d, this.atsFriendly);
        html += experienceHtml(d, this.atsFriendly);
        html += educationHtml(d, this.atsFriendly);
        html += skillsHtml(d, false, this.atsFriendly);
        break;
      case 'classic':
        html = `<div class="resume-head" style="text-align:left;border-bottom:2px solid #1e3a8a;padding:0 0 16px 0;margin-bottom:24px">
          ${photoHtml(d)}
          ${d.name ? `<div class="resume-name" style="font-family:'Playfair Display',serif;font-size:30px;color:#1e3a8a;margin-bottom:6px;font-weight:700">${esc(d.name)}</div>` : ''}
          ${d.role ? `<div class="role" style="color:#4b5563;font-weight:600;font-size:14px;letter-spacing:.5px;text-transform:uppercase">${esc(d.role)}</div>` : ''}
          ${contactLine(d, false)}
        </div>`;
        html += summaryHtml(d, this.atsFriendly);
        html += experienceHtml(d, this.atsFriendly);
        html += educationHtml(d, this.atsFriendly);
        html += skillsHtml(d, false, this.atsFriendly);
        break;
      case 'creative':
        html = `<div class="resume-head" style="background:linear-gradient(135deg,var(--accent,var(--primary)),#db2777);color:#fff;padding:24px;border-radius:14px;margin-bottom:22px;text-align:center">
          ${photoHtml(d)}
          ${d.name ? `<div class="resume-name" style="font-family:'Playfair Display',serif;font-size:26px;color:#fff;margin-bottom:4px;font-weight:700">${esc(d.name)}</div>` : ''}
          ${d.role ? `<div class="role" style="color:rgba(255,255,255,0.9);font-weight:700;font-size:14px;letter-spacing:.5px;text-transform:uppercase">${esc(d.role)}</div>` : ''}
          ${contactLine(d, true, '#fff')}
        </div>`;
        html += summaryHtml(d, this.atsFriendly);
        html += experienceHtml(d, this.atsFriendly);
        html += educationHtml(d, this.atsFriendly);
        html += skillsHtml(d, false, this.atsFriendly);
        break;
      case 'minimal':
        html = `<div class="resume-head" style="text-align:center;border-bottom:none;padding:0 0 24px 0;margin-bottom:28px">
          ${photoHtml(d)}
          ${d.name ? `<div class="resume-name" style="font-family:'Playfair Display',serif;font-size:28px;color:#111827;font-weight:400;margin-bottom:6px;font-weight:700">${esc(d.name)}</div>` : ''}
          ${d.role ? `<div class="role" style="color:#6b7280;font-weight:400;font-size:14px;text-transform:none;letter-spacing:normal">${esc(d.role)}</div>` : ''}
          ${contactLine(d, true)}
        </div>`;
        html += summaryHtml(d, this.atsFriendly);
        html += experienceHtml(d, this.atsFriendly);
        html += educationHtml(d, this.atsFriendly);
        html += skillsHtml(d, false, this.atsFriendly);
        break;
      case 'executive':
        html = `<div class="resume-head" style="background:#111827;color:#fff;padding:24px;border-radius:12px;margin-bottom:0;text-align:center;border-bottom:none">
          ${photoHtml(d)}
          ${d.name ? `<div class="resume-name" style="font-family:'Playfair Display',serif;font-size:26px;color:#fff;margin-bottom:6px;font-weight:700">${esc(d.name)}</div>` : ''}
          ${d.role ? `<div class="role" style="color:#93c5fd;font-weight:700;font-size:14px;letter-spacing:.5px;text-transform:uppercase">${esc(d.role)}</div>` : ''}
          ${contactLine(d, true, '#d1d5db')}
        </div>
        <div class="preview-wrap" style="display:flex;flex-wrap:nowrap;gap:0">
          <div class="sidebar" style="width:34%;background:#111827;color:#f3f4f6;padding:24px;border-radius:12px 0 0 12px;box-sizing:border-box">
            ${d.summary ? `<h3 style="color:#93c5fd;font-size:13px;text-transform:uppercase;letter-spacing:1px;margin:0 0 12px 0;border-bottom:1px solid #374151;padding-bottom:6px">Summary</h3><p style="color:#d1d5db;font-size:12px;line-height:1.5;margin:0">${esc(d.summary)}</p>` : ''}
            ${d.skills && d.skills.length ? `<h3 style="color:#93c5fd;font-size:13px;text-transform:uppercase;letter-spacing:1px;margin:20px 0 12px 0;border-bottom:1px solid #374151;padding-bottom:6px">Skills</h3><ul style="list-style:none;padding:0;margin:0">${d.skills.map(s=>`<li style="color:#d1d5db;font-size:12px;margin-bottom:6px">${esc(s.name||s)}</li>`).join('')}</ul>` : ''}
          </div>
          <div class="main" style="width:66%;padding:24px;box-sizing:border-box">
            ${d.experience && d.experience.length ? `<div class="resume-sec" style="color:#111;border-bottom:1px solid #e5e7eb;padding-bottom:16px"><h2 style="color:#111827;border-bottom-color:#e5e7eb;font-family:'Playfair Display',serif;font-size:14px;text-transform:uppercase;letter-spacing:1.5px">Experience</h2>${d.experience.filter(e=>e.job||e.co).map(e=>`<div class="entry-blk" style="margin-bottom:16px"><h3 style="color:#111827;font-size:14px;margin-bottom:2px;font-weight:600">${esc(e.job||'Position')}</h3><div class="meta" style="font-size:10.5px;color:#4b5563;margin-bottom:4px;display:flex;gap:10px;flex-wrap:wrap"><span>${esc(e.co||'Company')}</span>${e.loc?'<span>·</span><span>'+esc(e.loc)+'</span>':''}${e.start||e.end?'<span>·</span><span>'+esc(e.start||'')+(e.start&&e.end?' – ':'')+(e.end||'Present')+'</span>':''}</div></div>`).join('')}</div>` : ''}
            ${d.education && d.education.length ? `<div class="resume-sec" style="color:#111;border-bottom:1px solid #e5e7eb;padding-bottom:16px"><h2 style="color:#111827;border-bottom-color:#e5e7eb;font-family:'Playfair Display',serif;font-size:14px;text-transform:uppercase;letter-spacing:1.5px">Education</h2>${d.education.filter(e=>e.deg||e.sch).map(e=>`<div class="entry-blk" style="margin-bottom:16px"><h3 style="color:#111827;font-size:14px;margin-bottom:2px;font-weight:600">${esc(e.deg||'Degree')}</h3><div class="meta" style="font-size:10.5px;color:#4b5563;margin-bottom:4px;display:flex;gap:10px;flex-wrap:wrap"><span>${esc(e.sch||'Institution')}</span>${e.loc?'<span>·</span><span>'+esc(e.loc)+'</span>':''}${e.start||e.end?'<span>·</span><span>'+esc(e.start||'')+(e.start&&e.end?' – ':'')+(e.end||'Present')+'</span>':''}</div></div>`).join('')}</div>` : ''}
          </div>
        </div>`;
        return html;
      case 'tech':
        html = `<div class="resume-head" style="background:linear-gradient(135deg,#0f172a,#1e293b);color:#fff;padding:30px;border-radius:16px;margin-bottom:24px;text-align:center;border-bottom:none">
          ${photoHtml(d)}
          ${d.name ? `<div class="resume-name" style="font-family:'Playfair Display',serif;font-size:26px;color:#fff;margin-bottom:6px;font-weight:700">${esc(d.name)}</div>` : ''}
          ${d.role ? `<div class="role" style="color:#22d3ee;font-weight:700;font-size:14px;letter-spacing:.5px;text-transform:uppercase">${esc(d.role)}</div>` : ''}
          ${contactLine(d, true, '#cbd5e1')}
        </div>
        <div class="preview-wrap" style="display:flex;flex-wrap:nowrap;gap:0">
          <div class="main" style="width:66%;padding:30px;box-sizing:border-box">
            ${d.summary ? `<div class="resume-sec" style="color:#0f172a;border-bottom:1px solid #e2e8f0;padding-bottom:20px"><h2 style="color:#0f172a;border-bottom-color:#cbd5e1;font-family:'Playfair Display',serif;font-size:14px;text-transform:uppercase;letter-spacing:1.5px">Summary</h2><p style="color:#475569;font-size:13px;line-height:1.6">${esc(d.summary)}</p></div>` : ''}
            ${d.experience && d.experience.length ? `<div class="resume-sec" style="color:#0f172a;border-bottom:1px solid #e2e8f0;padding-bottom:20px"><h2 style="color:#0f172a;border-bottom-color:#cbd5e1;font-family:'Playfair Display',serif;font-size:14px;text-transform:uppercase;letter-spacing:1.5px">Experience</h2>${d.experience.filter(e=>e.job||e.co).map(e=>`<div class="entry-blk" style="margin-bottom:16px"><h3 style="color:#0f172a;font-size:14px;margin-bottom:2px;font-weight:600">${esc(e.job||'Position')}</h3><div class="meta" style="font-size:10.5px;color:#475569;margin-bottom:4px;display:flex;gap:10px;flex-wrap:wrap"><span>${esc(e.co||'Company')}</span>${e.loc?'<span>·</span><span>'+esc(e.loc)+'</span>':''}${e.start||e.end?'<span>·</span><span>'+esc(e.start||'')+(e.start&&e.end?' – ':'')+(e.end||'Present')+'</span>':''}</div></div>`).join('')}</div>` : ''}
            ${d.education && d.education.length ? `<div class="resume-sec" style="color:#0f172a;border-bottom:1px solid #e2e8f0;padding-bottom:20px"><h2 style="color:#0f172a;border-bottom-color:#cbd5e1;font-family:'Playfair Display',serif;font-size:14px;text-transform:uppercase;letter-spacing:1.5px">Education</h2>${d.education.filter(e=>e.deg||e.sch).map(e=>`<div class="entry-blk" style="margin-bottom:16px"><h3 style="color:#0f172a;font-size:14px;margin-bottom:2px;font-weight:600">${esc(e.deg||'Degree')}</h3><div class="meta" style="font-size:10.5px;color:#475569;margin-bottom:4px;display:flex;gap:10px;flex-wrap:wrap"><span>${esc(e.sch||'Institution')}</span>${e.loc?'<span>·</span><span>'+esc(e.loc)+'</span>':''}${e.start||e.end?'<span>·</span><span>'+esc(e.start||'')+(e.start&&e.end?' – ':'')+(e.end||'Present')+'</span>':''}</div></div>`).join('')}</div>` : ''}
          </div>
          <div class="sidebar" style="width:34%;background:#0f172a;color:#f8fafc;padding:24px;border-radius:0 12px 12px 0;box-sizing:border-box">
            ${d.skills && d.skills.length ? `<h3 style="color:#22d3ee;font-size:13px;text-transform:uppercase;letter-spacing:1px;margin:0 0 12px 0;border-bottom:1px solid #334155;padding-bottom:6px">Skills</h3><ul style="list-style:none;padding:0;margin:0">${d.skills.map(s=>`<li style="color:#cbd5e1;font-size:12px;margin-bottom:6px">${esc(s.name||s)}</li>`).join('')}</ul>` : ''}
          </div>
        </div>`;
        return html;
      case 'vintage':
      case 'nature':
      case 'ocean':
      case 'academic':
      case 'two-column':
      case 'onepage':
      case 'corporate':
      case 'fashion':
      case 'medical':
      case 'legal':
      case 'student':
      case 'freelancer':
      case 'artist':
      case 'engineer':
        if (this.id === 'artist') {
          html = `<div class="resume-head" style="background:linear-gradient(135deg,var(--accent,var(--primary)),#f97316);color:#fff;padding:24px;border-radius:14px;margin-bottom:22px;text-align:center">
            ${photoHtml(d)}
            ${d.name ? `<div class="resume-name" style="font-family:'Playfair Display',serif;font-size:26px;color:#fff;font-weight:700">${esc(d.name)}</div>` : ''}
            ${d.role ? `<div class="role" style="color:rgba(255,255,255,0.9);font-weight:700;font-size:14px;letter-spacing:.5px;text-transform:uppercase">${esc(d.role)}</div>` : ''}
            ${contactLine(d, true, '#fff')}
          </div>`;
          html += summaryHtml(d, this.atsFriendly);
          html += experienceHtml(d, this.atsFriendly);
          html += educationHtml(d, this.atsFriendly);
          html += skillsHtml(d, false, this.atsFriendly);
          break;
        } else if (this.id === 'two-column') {
          html = `<div class="resume-head" style="text-align:left;border-bottom:none;padding-bottom:0;margin-bottom:20px">
            ${photoHtml(d)}
            ${d.name ? `<div class="resume-name" style="font-family:'Playfair Display',serif;font-size:26px;color:var(--text);margin-bottom:4px;font-weight:700">${esc(d.name)}</div>` : ''}
            ${d.role ? `<div class="role" style="color:var(--accent,var(--primary));font-weight:700;font-size:14px;letter-spacing:.5px;text-transform:uppercase">${esc(d.role)}</div>` : ''}
            ${contactLine(d, false)}
          </div>`;
          html += summaryHtml(d, this.atsFriendly);
          html += experienceHtml(d, this.atsFriendly);
          html += educationHtml(d, this.atsFriendly);
          html += skillsHtml(d, false, this.atsFriendly);
          break;
        } else if (this.id === 'vintage') {
          html = `<div class="resume-head" style="text-align:center;border-bottom:none;padding:24px 0;margin-bottom:24px">
            ${photoHtml(d)}
            ${d.name ? `<div class="resume-name" style="font-family:'Playfair Display',serif;font-size:28px;color:#831843;font-weight:700">${esc(d.name)}</div>` : ''}
            ${d.role ? `<div class="role" style="color:#be185d;font-style:italic;font-size:14px">${esc(d.role)}</div>` : ''}
          </div>
          ${d.summary ? `<div class="resume-sec" style="border-left:3px solid #db2777;padding-left:20px"><h2 style="color:#831843;border-bottom:none;font-family:'Playfair Display',serif">Summary</h2><p style="color:#4a2c3a">${esc(d.summary)}</p></div>` : ''}
          ${d.experience && d.experience.length ? `<div class="resume-sec" style="border-left:3px solid #db2777;padding-left:20px"><h2 style="color:#831843;border-bottom:none;font-family:'Playfair Display',serif">Experience</h2>${d.experience.filter(e=>e.job||e.co).map(e=>`<div class="entry-blk" style="border-left:2px solid #fbcfe8;padding-left:16px;margin-bottom:16px"><h3 style="color:#831843;font-size:14px;margin-bottom:2px">${esc(e.job||'Position')}</h3><div class="meta" style="font-size:11px;color:#6b2177;display:flex;flex-direction:column;align-items:flex-start"><span>${esc(e.co||'Company')}</span>${e.loc?'<span style="margin-top:2px">· '+esc(e.loc)+'</span>':''}${e.start||e.end?'<span style="margin-top:2px">· '+esc(e.start||'')+(e.start&&e.end?' – ':'')+(e.end||'Present')+'</span>':''}</div></div>`).join('')}</div>` : ''}
          ${d.education && d.education.length ? `<div class="resume-sec" style="border-left:3px solid #db2777;padding-left:20px"><h2 style="color:#831843;border-bottom:none;font-family:'Playfair Display',serif">Education</h2>${d.education.filter(e=>e.deg||e.sch).map(e=>`<div class="entry-blk" style="border-left:2px solid #fbcfe8;padding-left:16px;margin-bottom:16px"><h3 style="color:#831843;font-size:14px;margin-bottom:2px">${esc(e.deg||'Degree')}</h3><div class="meta" style="font-size:11px;color:#6b2177;display:flex;flex-direction:column;align-items:flex-start"><span>${esc(e.sch||'Institution')}</span>${e.loc?'<span style="margin-top:2px">· '+esc(e.loc)+'</span>':''}${e.start||e.end?'<span style="margin-top:2px">· '+esc(e.start||'')+(e.start&&e.end?' – ':'')+(e.end||'Present')+'</span>':''}</div></div>`).join('')}</div>` : ''}
          ${d.skills && d.skills.length ? `<div class="resume-sec" style="border-left:3px solid #db2777;padding-left:20px"><h2 style="color:#831843;border-bottom:none;font-family:'Playfair Display',serif">Skills</h2><ul class="skills" style="list-style:none;padding:0;margin:0">${d.skills.map(s=>`<li style="background:rgba(219,39,119,0.1);color:#be185d;padding:3px 11px;border-radius:20px;font-size:10px;font-weight:600;display:inline-block;margin-right:8px;margin-bottom:4px">${esc(s.name||s)}</li>`).join('')}</ul></div>` : ''}`
          break;
        } else if (this.id === 'nature') {
          html = `<div class="resume-head" style="text-align:center;border-bottom:none;padding:24px 0;margin-bottom:24px">
            ${photoHtml(d)}
            ${d.name ? `<div class="resume-name" style="font-family:'Playfair Display',serif;font-size:28px;color:#14532d;font-weight:700">${esc(d.name)}</div>` : ''}
            ${d.role ? `<div class="role" style="color:#15803d;font-style:italic;font-size:14px">${esc(d.role)}</div>` : ''}
          </div>
          ${d.summary ? `<div class="resume-sec" style="border-right:3px solid #10b981;padding-right:20px"><h2 style="color:#14532d;border-bottom:none;font-family:'Playfair Display',serif">Summary</h2><p style="color:#14532d">${esc(d.summary)}</p></div>` : ''}
          ${d.experience && d.experience.length ? `<div class="resume-sec" style="border-right:3px solid #10b981;padding-right:20px"><h2 style="color:#14532d;border-bottom:none;font-family:'Playfair Display',serif">Experience</h2>${d.experience.filter(e=>e.job||e.co).map(e=>`<div class="entry-blk" style="border-right:2px solid #bbf7d0;padding-right:16px;margin-bottom:16px"><h3 style="color:#14532d;font-size:14px;margin-bottom:2px">${esc(e.job||'Position')}</h3><div class="meta" style="font-size:11px;color:#14532d;display:flex;flex-direction:column;align-items:flex-end"><span>${esc(e.co||'Company')}</span>${e.loc?'<span style="margin-top:2px">· '+esc(e.loc)+'</span>':''}${e.start||e.end?'<span style="margin-top:2px">· '+esc(e.start||'')+(e.start&&e.end?' – ':'')+(e.end||'Present')+'</span>':''}</div></div>`).join('')}</div>` : ''}
          ${d.education && d.education.length ? `<div class="resume-sec" style="border-right:3px solid #10b981;padding-right:20px"><h2 style="color:#14532d;border-bottom:none;font-family:'Playfair Display',serif">Education</h2>${d.education.filter(e=>e.deg||e.sch).map(e=>`<div class="entry-blk" style="border-right:2px solid #bbf7d0;padding-right:16px;margin-bottom:16px"><h3 style="color:#14532d;font-size:14px;margin-bottom:2px">${esc(e.deg||'Degree')}</h3><div class="meta" style="font-size:11px;color:#14532d;display:flex;flex-direction:column;align-items:flex-end"><span>${esc(e.sch||'Institution')}</span>${e.loc?'<span style="margin-top:2px">· '+esc(e.loc)+'</span>':''}${e.start||e.end?'<span style="margin-top:2px">· '+esc(e.start||'')+(e.start&&e.end?' – ':'')+(e.end||'Present')+'</span>':''}</div></div>`).join('')}</div>` : ''}
          ${d.skills && d.skills.length ? `<div class="resume-sec" style="border-right:3px solid #10b981;padding-right:20px"><h2 style="color:#14532d;border-bottom:none;font-family:'Playfair Display',serif">Skills</h2><ul class="skills" style="list-style:none;padding:0;margin:0">${d.skills.map(s=>`<li style="background:rgba(16,185,129,0.1);color:#059669;padding:3px 11px;border-radius:20px;font-size:10px;font-weight:600;display:inline-block;margin-right:8px;margin-bottom:4px">${esc(s.name||s)}</li>`).join('')}</ul></div>` : ''}`
          break;
        } else if (this.id === 'ocean') {
          html = `<div class="resume-head" style="background:#0ea5e9;color:#fff;padding:30px;border-radius:16px;margin-bottom:24px;text-align:center;border-bottom:none">
            ${photoHtml(d)}
            ${d.name ? `<div class="resume-name" style="font-family:'Playfair Display',serif;font-size:26px;color:#fff;margin-bottom:6px;font-weight:700">${esc(d.name)}</div>` : ''}
            ${d.role ? `<div class="role" style="color:#bae6fd;font-weight:700;font-size:14px;letter-spacing:.5px;text-transform:uppercase">${esc(d.role)}</div>` : ''}
            ${contactLine(d, true, '#e0f2fe')}
          </div>
          <div class="preview-wrap" style="display:flex;flex-wrap:nowrap;gap:0">
            <div class="main" style="width:66%;padding:30px;box-sizing:border-box">
              ${d.summary ? `<div class="resume-sec" style="color:#0c4a6e;border-bottom:1px solid #bae6fd;padding-bottom:20px"><h2 style="color:#0c4a6e;border-bottom-color:#bae6fd;font-family:'Playfair Display',serif;font-size:14px;text-transform:uppercase;letter-spacing:1.5px">Summary</h2><p style="color:#1e3a8a;font-size:13px;line-height:1.6">${esc(d.summary)}</p></div>` : ''}
              ${d.experience && d.experience.length ? `<div class="resume-sec" style="color:#0c4a6e;border-bottom:1px solid #bae6fd;padding-bottom:20px"><h2 style="color:#0c4a6e;border-bottom-color:#bae6fd;font-family:'Playfair Display',serif;font-size:14px;text-transform:uppercase;letter-spacing:1.5px">Experience</h2>${d.experience.filter(e=>e.job||e.co).map(e=>`<div class="entry-blk" style="margin-bottom:16px"><h3 style="color:#0c4a6e;font-size:14px;margin-bottom:2px;font-weight:600">${esc(e.job||'Position')}</h3><div class="meta" style="font-size:10.5px;color:#1e3a8a;margin-bottom:4px;display:flex;gap:10px;flex-wrap:wrap"><span>${esc(e.co||'Company')}</span>${e.loc?'<span>·</span><span>'+esc(e.loc)+'</span>':''}${e.start||e.end?'<span>·</span><span>'+esc(e.start||'')+(e.start&&e.end?' – ':'')+(e.end||'Present')+'</span>':''}</div></div>`).join('')}</div>` : ''}
              ${d.education && d.education.length ? `<div class="resume-sec" style="color:#0c4a6e;border-bottom:1px solid #bae6fd;padding-bottom:20px"><h2 style="color:#0c4a6e;border-bottom-color:#bae6fd;font-family:'Playfair Display',serif;font-size:14px;text-transform:uppercase;letter-spacing:1.5px">Education</h2>${d.education.filter(e=>e.deg||e.sch).map(e=>`<div class="entry-blk" style="margin-bottom:16px"><h3 style="color:#0c4a6e;font-size:14px;margin-bottom:2px;font-weight:600">${esc(e.deg||'Degree')}</h3><div class="meta" style="font-size:10.5px;color:#1e3a8a;margin-bottom:4px;display:flex;gap:10px;flex-wrap:wrap"><span>${esc(e.sch||'Institution')}</span>${e.loc?'<span>·</span><span>'+esc(e.loc)+'</span>':''}${e.start||e.end?'<span>·</span><span>'+esc(e.start||'')+(e.start&&e.end?' – ':'')+(e.end||'Present')+'</span>':''}</div></div>`).join('')}</div>` : ''}
            </div>
            <div class="sidebar" style="width:34%;background:#0ea5e9;color:#fff;padding:24px;border-radius:0 12px 12px 0;box-sizing:border-box">
              ${d.skills && d.skills.length ? `<h3 style="color:#bae6fd;font-size:13px;text-transform:uppercase;letter-spacing:1px;margin:0 0 12px 0;border-bottom:1px solid #7dd3fc;padding-bottom:6px">Skills</h3><ul style="list-style:none;padding:0;margin:0">${d.skills.map(s=>`<li style="color:#fff;font-size:12px;margin-bottom:6px">${esc(s.name||s)}</li>`).join('')}</ul>` : ''}
            </div>
          </div>`;
          return html;
        } else if (this.id === 'academic') {
          html = `<div class="resume-head" style="text-align:left;border-bottom:none;padding:0 0 20px 0;margin-bottom:24px">
            ${photoHtml(d)}
            ${d.name ? `<div class="resume-name" style="font-family:'Playfair Display',serif;font-size:30px;color:#4f46e5;font-weight:700">${esc(d.name)}</div>` : ''}
            ${d.role ? `<div class="role" style="color:#4338ca;font-weight:600;text-transform:none">${esc(d.role)}</div>` : ''}
            ${contactLine(d, false)}
          </div>`;
          html += summaryHtml(d, this.atsFriendly);
          html += experienceHtml(d, this.atsFriendly);
          html += educationHtml(d, this.atsFriendly);
          html += skillsHtml(d, false, this.atsFriendly);
          break;
        } else {
          html = headHtml(d, true);
        }
        html += summaryHtml(d, this.atsFriendly);
        html += experienceHtml(d, this.atsFriendly);
        html += educationHtml(d, this.atsFriendly);
        html += skillsHtml(d, false, this.atsFriendly);
        break;
      case 'two-column':
        html = `<div class="resume-head" style="text-align:left;border-bottom:none;padding:0 0 20px 0;margin-bottom:20px">
          ${photoHtml(d)}
          ${d.name ? `<div class="resume-name" style="font-family:'Playfair Display',serif;font-size:28px;color:#064e3b;font-weight:700">${esc(d.name)}</div>` : ''}
          ${d.role ? `<div class="role" style="color:#059669;font-weight:700;font-size:14px;letter-spacing:.5px;text-transform:uppercase">${esc(d.role)}</div>` : ''}
          ${contactLine(d, false)}
        </div>
        <div class="preview-wrap" style="display:flex;flex-wrap:nowrap;gap:0">
          <div class="sidebar" style="width:34%;background:#059669;color:#ecfdf5;padding:24px;border-radius:12px 0 0 12px;box-sizing:border-box">
            ${d.summary ? `<h3 style="color:#a7f3d0;font-size:13px;text-transform:uppercase;letter-spacing:1px;margin:0 0 12px 0;border-bottom:1px solid #34d399;padding-bottom:6px">Summary</h3><p style="color:#d1fae5;font-size:12px;line-height:1.5;margin:0">${esc(d.summary)}</p>` : ''}
            ${d.skills && d.skills.length ? `<h3 style="color:#a7f3d0;font-size:13px;text-transform:uppercase;letter-spacing:1px;margin:20px 0 12px 0;border-bottom:1px solid #34d399;padding-bottom:6px">Skills</h3><ul style="list-style:none;padding:0;margin:0">${d.skills.map(s=>`<li style="color:#d1fae5;font-size:12px;margin-bottom:6px">${esc(s.name||s)}</li>`).join('')}</ul>` : ''}
          </div>
          <div class="main" style="width:66%;padding:30px;box-sizing:border-box">
            ${d.experience && d.experience.length ? `<div class="resume-sec" style="color:#064e3b;border-bottom:1px solid #bbf7d0;padding-bottom:16px"><h2 style="color:#064e3b;border-bottom-color:#bbf7d0;font-family:'Playfair Display',serif;font-size:14px;text-transform:uppercase;letter-spacing:1.5px">Experience</h2>${d.experience.filter(e=>e.job||e.co).map(e=>`<div class="entry-blk" style="margin-bottom:16px"><h3 style="color:#064e3b;font-size:14px;margin-bottom:2px;font-weight:600">${esc(e.job||'Position')}</h3><div class="meta" style="font-size:10.5px;color:#14532d;margin-bottom:4px;display:flex;gap:10px;flex-wrap:wrap"><span>${esc(e.co||'Company')}</span>${e.loc?'<span>·</span><span>'+esc(e.loc)+'</span>':''}${e.start||e.end?'<span>·</span><span>'+esc(e.start||'')+(e.start&&e.end?' – ':'')+(e.end||'Present')+'</span>':''}</div></div>`).join('')}</div>` : ''}
            ${d.education && d.education.length ? `<div class="resume-sec" style="color:#064e3b;border-bottom:1px solid #bbf7d0;padding-bottom:16px"><h2 style="color:#064e3b;border-bottom-color:#bbf7d0;font-family:'Playfair Display',serif;font-size:14px;text-transform:uppercase;letter-spacing:1.5px">Education</h2>${d.education.filter(e=>e.deg||e.sch).map(e=>`<div class="entry-blk" style="margin-bottom:16px"><h3 style="color:#064e3b;font-size:14px;margin-bottom:2px;font-weight:600">${esc(e.deg||'Degree')}</h3><div class="meta" style="font-size:10.5px;color:#14532d;margin-bottom:4px;display:flex;gap:10px;flex-wrap:wrap"><span>${esc(e.sch||'Institution')}</span>${e.loc?'<span>·</span><span>'+esc(e.loc)+'</span>':''}${e.start||e.end?'<span>·</span><span>'+esc(e.start||'')+(e.start&&e.end?' – ':'')+(e.end||'Present')+'</span>':''}</div></div>`).join('')}</div>` : ''}
          </div>
        </div>`;
        return html;
      case 'onepage':
        html = `<div class="resume-head" style="text-align:center;border-bottom:2px solid #dc2626;padding-bottom:12px;margin-bottom:16px">
          ${photoHtml(d)}
          ${d.name ? `<div class="resume-name" style="font-family:'Playfair Display',serif;font-size:22px;color:#064e3b;font-weight:700">${esc(d.name)}</div>` : ''}
          ${d.role ? `<div class="role" style="color:#059669;font-size:12px">${esc(d.role)}</div>` : ''}
          ${contactLine(d, true)}
        </div>
        ${d.summary ? `<div class="resume-sec" style="margin-bottom:14px"><h2 style="color:#dc2626;font-size:12px;margin-bottom:8px;letter-spacing:1px">Summary</h2><p style="color:#14532d;font-size:10.5px;line-height:1.35">${esc(d.summary)}</p></div>` : ''}
        ${d.experience && d.experience.length ? `<div class="resume-sec" style="margin-bottom:14px"><h2 style="color:#dc2626;font-size:12px;margin-bottom:8px;letter-spacing:1px">Experience</h2>${d.experience.filter(e=>e.job||e.co).map(e=>`<div class="entry-blk" style="margin-bottom:10px"><h3 style="color:#064e3b;font-size:13px;margin-bottom:1px">${esc(e.job||'Position')}</h3><div class="meta" style="font-size:9.5px;color:#14532d;margin-bottom:2px;display:flex;gap:10px;flex-wrap:wrap"><span>${esc(e.co||'Company')}</span>${e.loc?'<span>·</span><span>'+esc(e.loc)+'</span>':''}${e.start||e.end?'<span>·</span><span>'+esc(e.start||'')+(e.start&&e.end?' – ':'')+(e.end||'Present')+'</span>':''}</div></div>`).join('')}</div>` : ''}
        ${d.education && d.education.length ? `<div class="resume-sec" style="margin-bottom:14px"><h2 style="color:#dc2626;font-size:12px;margin-bottom:8px;letter-spacing:1px">Education</h2>${d.education.filter(e=>e.deg||e.sch).map(e=>`<div class="entry-blk" style="margin-bottom:10px"><h3 style="color:#064e3b;font-size:13px;margin-bottom:2px">${esc(e.deg||'Degree')}</h3><div class="meta" style="font-size:9.5px;color:#14532d;margin-bottom:2px;display:flex;gap:10px;flex-wrap:wrap"><span>${esc(e.sch||'Institution')}</span>${e.loc?'<span>·</span><span>'+esc(e.loc)+'</span>':''}${e.start||e.end?'<span>·</span><span>'+esc(e.start||'')+(e.start&&e.end?' – ':'')+(e.end||'Present')+'</span>':''}</div></div>`).join('')}</div>` : ''}
        ${d.skills && d.skills.length ? `<div class="resume-sec" style="margin-bottom:14px"><h2 style="color:#dc2626;font-size:12px;margin-bottom:8px;letter-spacing:1px">Skills</h2><ul class="skills" style="margin-top:4px">${d.skills.map(s=>`<li style="background:#ecfdf5;color:#064e3b;border:1px solid #bbf7d0;padding:2px 8px;font-size:9.5px;display:inline-block;margin-right:6px;margin-bottom:4px">${esc(s.name||s)}</li>`).join('')}</ul></div>` : ''}`
        break;
      case 'corporate':
        html = `<div class="resume-head" style="text-align:left;border-bottom:none;padding:0 0 20px 0;margin-bottom:24px">
          ${photoHtml(d)}
          ${d.name ? `<div class="resume-name" style="font-size:28px;color:#1e40af;font-weight:700">${esc(d.name)}</div>` : ''}
          ${d.role ? `<div class="role" style="color:#4b5563;font-size:14px">${esc(d.role)}</div>` : ''}
          ${contactLine(d, false)}
        </div>
        ${d.summary ? `<div class="resume-sec" style="border-left:3px solid #1e40af;padding-left:20px"><h2 style="color:#1e40af;border-bottom:none;font-size:14px;text-transform:uppercase;letter-spacing:1px">Summary</h2><p style="color:#1e3a8a">${esc(d.summary)}</p></div>` : ''}
        ${d.experience && d.experience.length ? `<div class="resume-sec" style="border-left:3px solid #1e40af;padding-left:20px"><h2 style="color:#1e40af;border-bottom:none;font-size:14px;text-transform:uppercase;letter-spacing:1px">Experience</h2>${d.experience.filter(e=>e.job||e.co).map(e=>`<div class="entry-blk" style="border-left:2px solid #bfdbfe;padding-left:16px;margin-bottom:16px"><h3 style="color:#1e40af;font-size:14px;margin-bottom:2px">${esc(e.job||'Position')}</h3><div class="meta" style="font-size:11px;color:#1e3a8a;display:flex;flex-direction:column;align-items:flex-start"><span>${esc(e.co||'Company')}</span>${e.loc?'<span style="margin-top:2px">· '+esc(e.loc)+'</span>':''}${e.start||e.end?'<span style="margin-top:2px">· '+esc(e.start||'')+(e.start&&e.end?' – ':'')+(e.end||'Present')+'</span>':''}</div></div>`).join('')}</div>` : ''}
        ${d.education && d.education.length ? `<div class="resume-sec" style="border-left:3px solid #1e40af;padding-left:20px"><h2 style="color:#1e40af;border-bottom:none;font-size:14px;text-transform:uppercase;letter-spacing:1px">Education</h2>${d.education.filter(e=>e.deg||e.sch).map(e=>`<div class="entry-blk" style="border-left:2px solid #bfdbfe;padding-left:16px;margin-bottom:16px"><h3 style="color:#1e40af;font-size:14px;margin-bottom:2px">${esc(e.deg||'Degree')}</h3><div class="meta" style="font-size:11px;color:#1e3a8a;display:flex;flex-direction:column;align-items:flex-start"><span>${esc(e.sch||'Institution')}</span>${e.loc?'<span style="margin-top:2px">· '+esc(e.loc)+'</span>':''}${e.start||e.end?'<span style="margin-top:2px">· '+esc(e.start||'')+(e.start&&e.end?' – ':'')+(e.end||'Present')+'</span>':''}</div></div>`).join('')}</div>` : ''}
        ${d.skills && d.skills.length ? `<div class="resume-sec" style="border-left:3px solid #1e40af;padding-left:20px"><h2 style="color:#1e40af;border-bottom:none;font-size:14px;text-transform:uppercase;letter-spacing:1px">Skills</h2><ul class="skills" style="list-style:none;padding:0;margin:0">${d.skills.map(s=>`<li style="background:#dbeafe;color:#1e40af;padding:3px 11px;border-radius:20px;font-size:10px;font-weight:600;display:inline-block;margin-right:8px;margin-bottom:4px">${esc(s.name||s)}</li>`).join('')}</ul></div>` : ''}`
        break;
      case 'fashion':
        html = `<div class="resume-head" style="text-align:center;border-bottom:none;padding:24px 0;margin-bottom:24px">
          ${photoHtml(d)}
          ${d.name ? `<div class="resume-name" style="font-family:'Playfair Display',serif;font-size:28px;color:#111827;letter-spacing:3px;font-weight:700">${esc(d.name)}</div>` : ''}
          ${d.role ? `<div class="role" style="color:#374151;text-transform:uppercase;letter-spacing:2px;font-size:14px">${esc(d.role)}</div>` : ''}
          ${contactLine(d, true)}
        </div>
        ${d.summary ? `<div class="resume-sec" style="border-right:3px solid #111827;padding-right:20px"><h2 style="color:#111827;border-bottom:none;font-size:14px;letter-spacing:2px">Summary</h2><p style="color:#11182b">${esc(d.summary)}</p></div>` : ''}
        ${d.experience && d.experience.length ? `<div class="resume-sec" style="border-right:3px solid #111827;padding-right:20px"><h2 style="color:#111827;border-bottom:none;font-size:14px;letter-spacing:2px">Experience</h2>${d.experience.filter(e=>e.job||e.co).map(e=>`<div class="entry-blk" style="border-right:2px solid #e5e7eb;padding-right:16px;margin-bottom:16px"><h3 style="color:#11182b;font-size:14px;margin-bottom:2px">${esc(e.job||'Position')}</h3><div class="meta" style="font-size:11px;color:#11182b;display:flex;flex-direction:column;align-items:flex-end"><span>${esc(e.co||'Company')}</span>${e.loc?'<span style="margin-top:2px">· '+esc(e.loc)+'</span>':''}${e.start||e.end?'<span style="margin-top:2px">· '+esc(e.start||'')+(e.start&&e.end?' – ':'')+(e.end||'Present')+'</span>':''}</div></div>`).join('')}</div>` : ''}
        ${d.education && d.education.length ? `<div class="resume-sec" style="border-right:3px solid #111827;padding-right:20px"><h2 style="color:#111827;border-bottom:none;font-size:14px;letter-spacing:2px">Education</h2>${d.education.filter(e=>e.deg||e.sch).map(e=>`<div class="entry-blk" style="border-right:2px solid #e5e7eb;padding-right:16px;margin-bottom:16px"><h3 style="color:#11182b;font-size:14px;margin-bottom:2px">${esc(e.deg||'Degree')}</h3><div class="meta" style="font-size:11px;color:#11182b;display:flex;flex-direction:column;align-items:flex-end"><span>${esc(e.sch||'Institution')}</span>${e.loc?'<span style="margin-top:2px">· '+esc(e.loc)+'</span>':''}${e.start||e.end?'<span style="margin-top:2px">· '+esc(e.start||'')+(e.start&&e.end?' – ':'')+(e.end||'Present')+'</span>':''}</div></div>`).join('')}</div>` : ''}
        ${d.skills && d.skills.length ? `<div class="resume-sec" style="border-right:3px solid #111827;padding-right:20px"><h2 style="color:#111827;border-bottom:none;font-size:14px;letter-spacing:2px">Skills</h2><ul class="skills" style="list-style:none;padding:0;margin:0">${d.skills.map(s=>`<li style="background:#f3f4f6;color:#11182b;padding:3px 11px;border-radius:20px;font-size:10px;font-weight:600;display:inline-block;margin-right:8px;margin-bottom:4px;border:1px solid #e5e7eb">${esc(s.name||s)}</li>`).join('')}</ul></div>` : ''}`
        break;
      case 'medical':
        html = `<div class="resume-head" style="text-align:left;border-bottom:none;padding:0 0 20px 0;margin-bottom:24px">
          ${photoHtml(d)}
          ${d.name ? `<div class="resume-name" style="font-size:28px;color:#0891b2;font-weight:700">${esc(d.name)}</div>` : ''}
          ${d.role ? `<div class="role" style="color:#0e7490">${esc(d.role)}</div>` : ''}
          ${contactLine(d, false)}
        </div>
        ${d.summary ? `<div class="resume-sec" style="border-top:2px solid #0891b2;border-bottom:none;padding-top:12px;margin-top:16px"><h2 style="color:#0891b2;border-bottom:1px solid #bae6fd;font-size:14px;text-transform:uppercase;letter-spacing:1px">Summary</h2><p style="color:#0c4a6e">${esc(d.summary)}</p></div>` : ''}
        ${d.experience && d.experience.length ? `<div class="resume-sec" style="border-top:2px solid #0891b2;border-bottom:none;padding-top:12px;margin-top:16px"><h2 style="color:#0891b2;border-bottom:1px solid #bae6fd;font-size:14px;text-transform:uppercase;letter-spacing:1px">Experience</h2>${d.experience.filter(e=>e.job||e.co).map(e=>`<div class="entry-blk" style="margin-bottom:16px"><h3 style="color:#0891b2;font-size:14px;margin-bottom:2px">${esc(e.job||'Position')}</h3><div class="meta" style="font-size:10.5px;color:#0c4a6e;display:flex;gap:10px;flex-wrap:wrap"><span>${esc(e.co||'Company')}</span>${e.loc?'<span>·</span><span>'+esc(e.loc)+'</span>':''}${e.start||e.end?'<span>·</span><span>'+esc(e.start||'')+(e.start&&e.end?' – ':'')+(e.end||'Present')+'</span>':''}</div></div>`).join('')}</div>` : ''}
        ${d.education && d.education.length ? `<div class="resume-sec" style="border-top:2px solid #0891b2;border-bottom:none;padding-top:12px;margin-top:16px"><h2 style="color:#0891b2;border-bottom:1px solid #bae6fd;font-size:14px;text-transform:uppercase;letter-spacing:1px">Education</h2>${d.education.filter(e=>e.deg||e.sch).map(e=>`<div class="entry-blk" style="margin-bottom:16px"><h3 style="color:#0891b2;font-size:14px;margin-bottom:2px">${esc(e.deg||'Degree')}</h3><div class="meta" style="font-size:10.5px;color:#0c4a6e;display:flex;gap:10px;flex-wrap:wrap"><span>${esc(e.sch||'Institution')}</span>${e.loc?'<span>·</span><span>'+esc(e.loc)+'</span>':''}${e.start||e.end?'<span>·</span><span>'+esc(e.start||'')+(e.start&&e.end?' – ':'')+(e.end||'Present')+'</span>':''}</div></div>`).join('')}</div>` : ''}
        ${d.skills && d.skills.length ? `<div class="resume-sec" style="border-top:2px solid #0891b2;border-bottom:none;padding-top:12px;margin-top:16px"><h2 style="color:#0891b2;border-bottom:1px solid #bae6fd;font-size:14px;text-transform:uppercase;letter-spacing:1px">Skills</h2><ul class="skills" style="list-style:none;padding:0;margin:0">${d.skills.map(s=>`<li style="background:#f0f9ff;color:#0c4a6e;padding:3px 11px;border-radius:20px;font-size:10px;font-weight:600;display:inline-block;margin-right:8px;margin-bottom:4px">${esc(s.name||s)}</li>`).join('')}</ul></div>` : ''}`
        break;
      case 'legal':
        html = `<div class="resume-head" style="text-align:center;border-bottom:none;padding:24px 0;margin-bottom:24px">
          ${photoHtml(d)}
          ${d.name ? `<div class="resume-name" style="font-family:'Playfair Display',serif;font-size:28px;color:#78350f;font-weight:700">${esc(d.name)}</div>` : ''}
          ${d.role ? `<div class="role" style="color:#a16207;font-style:italic;font-size:14px">${esc(d.role)}</div>` : ''}
          ${contactLine(d, true)}
        </div>
        ${d.summary ? `<div class="resume-sec" style="border-left:3px solid #78350f;padding-left:20px"><h2 style="color:#78350f;border-bottom:none;font-size:14px;text-transform:uppercase;letter-spacing:1px">Summary</h2><p style="color:#1c1917">${esc(d.summary)}</p></div>` : ''}
        ${d.experience && d.experience.length ? `<div class="resume-sec" style="border-left:3px solid #78350f;padding-left:20px"><h2 style="color:#78350f;border-bottom:none;font-size:14px;text-transform:uppercase;letter-spacing:1px">Experience</h2>${d.experience.filter(e=>e.job||e.co).map(e=>`<div class="entry-blk" style="border-left:2px solid #fcd34d;padding-left:16px;margin-bottom:16px"><h3 style="color:#78350f;font-size:14px;margin-bottom:2px">${esc(e.job||'Position')}</h3><div class="meta" style="font-size:11px;color:#1c1917;display:flex;gap:10px;flex-wrap:wrap"><span>${esc(e.co||'Company')}</span>${e.loc?'<span>·</span><span>'+esc(e.loc)+'</span>':''}${e.start||e.end?'<span>·</span><span>'+esc(e.start||'')+(e.start&&e.end?' – ':'')+(e.end||'Present')+'</span>':''}</div></div>`).join('')}</div>` : ''}
        ${d.education && d.education.length ? `<div class="resume-sec" style="border-left:3px solid #78350f;padding-left:20px"><h2 style="color:#78350f;border-bottom:none;font-size:14px;text-transform:uppercase;letter-spacing:1px">Education</h2>${d.education.filter(e=>e.deg||e.sch).map(e=>`<div class="entry-blk" style="border-left:2px solid #fcd34d;padding-left:16px;margin-bottom:16px"><h3 style="color:#78350f;font-size:14px;margin-bottom:2px">${esc(e.deg||'Degree')}</h3><div class="meta" style="font-size:11px;color:#1c1917;display:flex;gap:10px;flex-wrap:wrap"><span>${esc(e.sch||'Institution')}</span>${e.loc?'<span>·</span><span>'+esc(e.loc)+'</span>':''}${e.start||e.end?'<span>·</span><span>'+esc(e.start||'')+(e.start&&e.end?' – ':'')+(e.end||'Present')+'</span>':''}</div></div>`).join('')}</div>` : ''}
        ${d.skills && d.skills.length ? `<div class="resume-sec" style="border-left:3px solid #78350f;padding-left:20px"><h2 style="color:#78350f;border-bottom:none;font-size:14px;text-transform:uppercase;letter-spacing:1px">Skills</h2><ul class="skills" style="list-style:none;padding:0;margin:0">${d.skills.map(s=>`<li style="background:#fef3c7;color:#78350f;padding:3px 11px;border-radius:20px;font-size:10px;font-weight:600;display:inline-block;margin-right:8px;margin-bottom:4px">${esc(s.name||s)}</li>`).join('')}</ul></div>` : ''}`
        break;
      case 'student':
        html = `<div class="resume-head" style="text-align:center;border-bottom:none;padding:24px 0;margin-bottom:24px">
          ${photoHtml(d)}
          ${d.name ? `<div class="resume-name" style="font-size:26px;color:#2563eb;font-weight:700">${esc(d.name)}</div>` : ''}
          ${d.role ? `<div class="role" style="color:#1d4ed8">${esc(d.role)}</div>` : ''}
          ${contactLine(d, true)}
        </div>
        ${d.summary ? `<div class="resume-sec" style="border:1px solid #dbeafe;border-radius:12px;padding:16px;margin-bottom:16px"><h2 style="color:#2563eb;border-bottom:none;font-size:14px;text-transform:uppercase;letter-spacing:1px">Summary</h2><p style="color:#1e3a8a">${esc(d.summary)}</p></div>` : ''}
        ${d.experience && d.experience.length ? `<div class="resume-sec" style="border:1px solid #dbeafe;border-radius:12px;padding:16px;margin-bottom:16px"><h2 style="color:#2563eb;border-bottom:none;font-size:14px;text-transform:uppercase;letter-spacing:1px">Experience</h2>${d.experience.filter(e=>e.job||e.co).map(e=>`<div class="entry-blk" style="background:#f0f9ff;border-radius:8px;padding:12px;margin-bottom:12px"><h3 style="color:#2563eb;font-size:14px;margin-bottom:2px">${esc(e.job||'Position')}</h3><div class="meta" style="font-size:10.5px;color:#1d4ed8;display:flex;gap:10px;flex-wrap:wrap"><span>${esc(e.co||'Company')}</span>${e.loc?'<span>·</span><span>'+esc(e.loc)+'</span>':''}${e.start||e.end?'<span>·</span><span>'+esc(e.start||'')+(e.start&&e.end?' – ':'')+(e.end||'Present')+'</span>':''}</div></div>`).join('')}</div>` : ''}
        ${d.education && d.education.length ? `<div class="resume-sec" style="border:1px solid #dbeafe;border-radius:12px;padding:16px;margin-bottom:16px"><h2 style="color:#2563eb;border-bottom:none;font-size:14px;text-transform:uppercase;letter-spacing:1px">Education</h2>${d.education.filter(e=>e.deg||e.sch).map(e=>`<div class="entry-blk" style="background:#f0f9ff;border-radius:8px;padding:12px;margin-bottom:12px"><h3 style="color:#2563eb;font-size:14px;margin-bottom:2px">${esc(e.deg||'Degree')}</h3><div class="meta" style="font-size:10.5px;color:#1d4ed8;display:flex;gap:10px;flex-wrap:wrap"><span>${esc(e.sch||'Institution')}</span>${e.loc?'<span>·</span><span>'+esc(e.loc)+'</span>':''}${e.start||e.end?'<span>·</span><span>'+esc(e.start||'')+(e.start&&e.end?' – ':'')+(e.end||'Present')+'</span>':''}</div></div>`).join('')}</div>` : ''}
        ${d.skills && d.skills.length ? `<div class="resume-sec" style="border:1px solid #dbeafe;border-radius:12px;padding:16px;margin-bottom:16px"><h2 style="color:#2563eb;border-bottom:none;font-size:14px;text-transform:uppercase;letter-spacing:1px">Skills</h2><ul class="skills" style="list-style:none;padding:0;margin:0">${d.skills.map(s=>`<li style="background:#dbeafe;color:#1d4ed8;padding:3px 11px;border-radius:20px;font-size:10px;font-weight:600;display:inline-block;margin-right:8px;margin-bottom:4px">${esc(s.name||s)}</li>`).join('')}</ul></div>` : ''}`
        break;
      case 'freelancer':
        html = `<div class="resume-head" style="text-align:center;border-bottom:none;padding:24px 0;margin-bottom:24px">
          ${photoHtml(d)}
          ${d.name ? `<div class="resume-name" style="font-size:26px;color:#7c3aed;font-weight:700">${esc(d.name)}</div>` : ''}
          ${d.role ? `<div class="role" style="color:#6b21a8">${esc(d.role)}</div>` : ''}
          ${contactLine(d, true)}
        </div>
        ${d.summary ? `<div class="resume-sec" style="border-left:4px solid #7c3aed;padding-left:20px"><h2 style="color:#7c3aed;border-bottom:none;font-size:14px;text-transform:uppercase;letter-spacing:1px">Summary</h2><p style="color:#5b21b6">${esc(d.summary)}</p></div>` : ''}
        ${d.experience && d.experience.length ? `<div class="resume-sec" style="border-left:4px solid #7c3aed;padding-left:20px"><h2 style="color:#7c3aed;border-bottom:none;font-size:14px;text-transform:uppercase;letter-spacing:1px">Experience</h2>${d.experience.filter(e=>e.job||e.co).map(e=>`<div class="entry-blk" style="background:#faf5ff;border-radius:8px;padding:14px;margin-bottom:14px"><h3 style="color:#4c1d95;font-size:14px;margin-bottom:2px">${esc(e.job||'Position')}</h3><div class="meta" style="font-size:10.5px;color:#5b21b6;display:flex;gap:10px;flex-wrap:wrap"><span>${esc(e.co||'Company')}</span>${e.loc?'<span>·</span><span>'+esc(e.loc)+'</span>':''}${e.start||e.end?'<span>·</span><span>'+esc(e.start||'')+(e.start&&e.end?' – ':'')+(e.end||'Present')+'</span>':''}</div></div>`).join('')}</div>` : ''}
        ${d.education && d.education.length ? `<div class="resume-sec" style="border-left:4px solid #7c3aed;padding-left:20px"><h2 style="color:#7c3aed;border-bottom:none;font-size:14px;text-transform:uppercase;letter-spacing:1px">Education</h2>${d.education.filter(e=>e.deg||e.sch).map(e=>`<div class="entry-blk" style="background:#faf5ff;border-radius:8px;padding:14px;margin-bottom:16px"><h3 style="color:#4c1d95;font-size:14px;margin-bottom:2px">${esc(e.deg||'Degree')}</h3><div class="meta" style="font-size:10.5px;color:#5b21b6;display:flex;gap:10px;flex-wrap:wrap"><span>${esc(e.sch||'Institution')}</span>${e.loc?'<span>·</span><span>'+esc(e.loc)+'</span>':''}${e.start||e.end?'<span>·</span><span>'+esc(e.start||'')+(e.start&&e.end?' – ':'')+(e.end||'Present')+'</span>':''}</div></div>`).join('')}</div>` : ''}
        ${d.skills && d.skills.length ? `<div class="resume-sec" style="border-left:4px solid #7c3aed;padding-left:20px"><h2 style="color:#7c3aed;border-bottom:none;font-size:14px;text-transform:uppercase;letter-spacing:1px">Skills</h2><ul class="skills" style="list-style:none;padding:0;margin:0">${d.skills.map(s=>`<li style="background:#f0f9ff;color:#6b21a8;border:1px solid #c4b5fd;padding:3px 11px;border-radius:20px;font-size:10px;font-weight:600;display:inline-block;margin-right:8px;margin-bottom:4px">${esc(s.name||s)}</li>`).join('')}</ul></div>` : ''}`
        break;
      case 'artist':
        html = `<div class="resume-head" style="background:#fff;color:#111827;padding:24px;border-radius:0;border-bottom:none;margin-bottom:24px;display:flex;flex-wrap:wrap;align-items:center;gap:24px">
          ${photoHtml(d)}
          ${d.name ? `<div class="resume-name" style="font-family:'Playfair Display',serif;font-size:30px;color:#111827;font-weight:700">${esc(d.name)}</div>` : ''}
          ${d.role ? `<div class="role" style="color:#dc2626">${esc(d.role)}</div>` : ''}
          ${contactLine(d, true)}
        </div>
        ${d.summary ? `<div class="resume-sec" style="border-left:4px solid #ef4444;padding-left:20px"><h2 style="color:#ef4444;border-bottom:none;font-size:14px;text-transform:uppercase;letter-spacing:1px">Summary</h2><p style="color:#111827">${esc(d.summary)}</p></div>` : ''}
        ${d.experience && d.experience.length ? `<div class="resume-sec" style="border-left:4px solid #ef4444;padding-left:20px"><h2 style="color:#ef4444;border-bottom:none;font-size:14px;text-transform:uppercase;letter-spacing:1px">Experience</h2>${d.experience.filter(e=>e.job||e.co).map(e=>`<div class="entry-blk" style="background:#fee2e2;border-radius:8px;padding:14px;margin-bottom:14px"><h3 style="color:#dc2626;font-size:14px;margin-bottom:2px">${esc(e.job||'Position')}</h3><div class="meta" style="font-size:10.5px;color:#111827;display:flex;gap:10px;flex-wrap:wrap"><span>${esc(e.co||'Company')}</span>${e.loc?'<span>·</span><span>'+esc(e.loc)+'</span>':''}${e.start||e.end?'<span>·</span><span>'+esc(e.start||'')+(e.start&&e.end?' – ':'')+(e.end||'Present')+'</span>':''}</div></div>`).join('')}</div>` : ''}
        ${d.education && d.education.length ? `<div class="resume-sec" style="border-left:4px solid #ef4444;padding-left:20px"><h2 style="color:#ef4444;border-bottom:none;font-size:14px;text-transform:uppercase;letter-spacing:1px">Education</h2>${d.education.filter(e=>e.deg||e.sch).map(e=>`<div class="entry-blk" style="background:#fee2e2;border-radius:8px;padding:14px;margin-bottom:16px"><h3 style="color:#dc2626;font-size:14px;margin-bottom:2px">${esc(e.deg||'Degree')}</h3><div class="meta" style="font-size:10.5px;color:#111827;display:flex;gap:10px;flex-wrap:wrap"><span>${esc(e.sch||'Institution')}</span>${e.loc?'<span>·</span><span>'+esc(e.loc)+'</span>':''}${e.start||e.end?'<span>·</span><span>'+esc(e.start||'')+(e.start&&e.end?' – ':'')+(e.end||'Present')+'</span>':''}</div></div>`).join('')}</div>` : ''}
        ${d.skills && d.skills.length ? `<div class="resume-sec" style="border-left:4px solid #ef4444;padding-left:20px"><h2 style="color:#ef4444;border-bottom:none;font-size:14px;text-transform:uppercase;letter-spacing:1px">Skills</h2><ul class="skills" style="list-style:none;padding:0;margin:0">${d.skills.map(s=>`<li style="background:#fee2e2;color:#dc2626;padding:3px 11px;border-radius:20px;font-size:10px;font-weight:600;display:inline-block;margin-right:8px;margin-bottom:4px">${esc(s.name||s)}</li>`).join('')}</ul></div>` : ''}`
        break;
      case 'engineer':
        html = `<div class="resume-head" style="border:2px solid #0f172a;border-radius:8px;padding:20px;text-align:center;margin-bottom:24px;background:#f1f5f9">
          ${photoHtml(d)}
          ${d.name ? `<div class="resume-name" style="color:#0f172a;font-size:26px;font-weight:700">${esc(d.name)}</div>` : ''}
          ${d.role ? `<div class="role" style="color:#334155">${esc(d.role)}</div>` : ''}
          ${contactLine(d, true)}
        </div>
        ${d.summary ? `<div class="resume-sec" style="border:1px solid #e2e8f0;border-radius:8px;padding:16px;margin-bottom:16px"><h2 style="color:#0f172a;border-bottom:none;font-size:14px;text-transform:uppercase;letter-spacing:1px">Summary</h2><p style="color:#475569">${esc(d.summary)}</p></div>` : ''}
        ${d.experience && d.experience.length ? `<div class="resume-sec" style="border:1px solid #e2e8f0;border-radius:8px;padding:16px;margin-bottom:16px"><h2 style="color:#0f172a;border-bottom:none;font-size:14px;text-transform:uppercase;letter-spacing:1px">Experience</h2>${d.experience.filter(e=>e.job||e.co).map(e=>`<div class="entry-blk" style="background:#f1f5f9;border-radius:6px;padding:12px;margin-bottom:12px"><h3 style="color:#0f172a;font-size:14px;margin-bottom:2px">${esc(e.job||'Position')}</h3><div class="meta" style="font-size:10.5px;color:#475569;display:flex;gap:10px;flex-wrap:wrap"><span>${esc(e.co||'Company')}</span>${e.loc?'<span>·</span><span>'+esc(e.loc)+'</span>':''}${e.start||e.end?'<span>·</span><span>'+esc(e.start||'')+(e.start&&e.end?' – ':'')+(e.end||'Present')+'</span>':''}</div></div>`).join('')}</div>` : ''}
        ${d.education && d.education.length ? `<div class="resume-sec" style="border:1px solid #e2e8f0;border-radius:8px;padding:16px;margin-bottom:16px"><h2 style="color:#0f172a;border-bottom:none;font-size:14px;text-transform:uppercase;letter-spacing:1px">Education</h2>${d.education.filter(e=>e.deg||e.sch).map(e=>`<div class="entry-blk" style="background:#f1f5f9;border-radius:6px;padding:12px;margin-bottom:16px"><h3 style="color:#0f172a;font-size:14px;margin-bottom:2px">${esc(e.deg||'Degree')}</h3><div class="meta" style="font-size:10.5px;color:#475569;display:flex;gap:10px;flex-wrap:wrap"><span>${esc(e.sch||'Institution')}</span>${e.loc?'<span>·</span><span>'+esc(e.loc)+'</span>':''}${e.start||e.end?'<span>·</span><span>'+esc(e.start||'')+(e.start&&e.end?' – ':'')+(e.end||'Present')+'</span>':''}</div></div>`).join('')}</div>` : ''}
        ${d.skills && d.skills.length ? `<div class="resume-sec" style="border:1px solid #e2e8f0;border-radius:8px;padding:16px;margin-bottom:16px"><h2 style="color:#0f172a;border-bottom:none;font-size:14px;text-transform:uppercase;letter-spacing:1px">Skills</h2><ul class="skills" style="list-style:none;padding:0;margin:0">${d.skills.map(s=>`<li style="background:#e2e8f0;color:#0f172a;border:1px solid #cbd5e1;padding:3px 11px;border-radius:20px;font-size:10px;font-weight:600;display:inline-block;margin-right:8px;margin-bottom:4px">${esc(s.name||s)}</li>`).join('')}</ul></div>` : ''}`
        break;
      default:
    return `<div class="resume-preview theme-${this.id}">${html}</div>`;
    }   // close switch
  };    // close function + end statement
});

// Export for use in other pages (resume-templates.html, resume-builder.html)
if (typeof window !== 'undefined') {
  window.TEMPLATES = TEMPLATES;
  window.SAMPLE_DATA = SAMPLE_DATA;
}
