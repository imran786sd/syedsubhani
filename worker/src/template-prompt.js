/* Detailed original build-prompt generator for every template.
   Deterministic per category / layout / style / animation / colours. */
"use strict";
const HEADS={Hero:["Build something people remember","Your product, beautifully first","Launch louder. Look sharper."],
Landing:["Everything you need, one page","Turn visitors into customers","The simple way to grow"],
Pricing:["Simple pricing, serious value","Pick your plan, start today","Start free. Scale fast."],
FAQ:["Questions, answered","Everything explained","Help centre, zero waiting"],
Testimonials:["Loved by real teams","What customers say","Proof, not promises"],
Features:["Powerful by default","Built for busy teams","More done, less effort"],
CTA:["Ready when you are","Start today, free","Join 10,000+ builders"],
Footer:["Stay in the loop","Explore more","Company, connected"],
Login:["Welcome back","Sign in to continue","Your workspace awaits"],
Dashboard:["Business overview","Today at a glance","Revenue command centre"],
Ecommerce:["New season drop","Shop the bestsellers","Fresh picks for you"],
Portfolio:["Selected work","Design that ships","Case studies that convert"],
Blog:["Stories and guides","From the journal","Learn something new"],
Contact:["Talk to us","Get in touch","We reply fast"],
Gallery:["Visual gallery","Moments in frame","Look closer"],
Stats:["Numbers that matter","Growth, measured","Results in public"],
Team:["Meet the team","People behind it","Small team, big output"],
Newsletter:["One useful email a week","Join the newsletter","Insights, no spam"],
Checkout:["Checkout, securely","Almost yours","Pay in seconds"],
Onboarding:["Get set up in minutes","Welcome aboard","Three steps to live"]};
/* cat: [purpose, primary CTA, sections[[name, exact content, behaviour]...]] */
const CAT={
Hero:["a first-screen hero that explains the offer in five seconds","Get started",[
 ["Eyebrow badge","Small pill above the headline: '✦ New — version 2 is live'.","Pulses once on load, then rests."],
 ["Headline block","Two-line headline (exact copy in STEP 4), second line in the gradient.","Words rise in with a stagger."],
 ["Supporting copy","One sentence, max 18 words, naming who it is for and the outcome.","Fades in after the headline."],
 ["Action row","Primary pill button + secondary ghost button 'See demo'.","Hover lifts 2px; focus ring visible."],
 ["Trust strip","Five stars + 'Loved by 10,000+ builders' + three avatar circles.","Avatars overlap by 10px."],
 ["Hero visual","Gradient scene panel with one large icon and floating stat chips.","Chips drift on the template animation."]]],
Landing:["a complete one-page landing site that converts visitors","Start free",[
 ["Top navigation","Logo left, Features / Pricing / FAQ centre, 'Start free' pill right.","Sticky with blur backdrop."],
 ["Hero","Headline, subcopy, two CTAs and a product visual panel.","Scroll cue arrow bounces gently."],
 ["Logo marquee","'Salon ✦ Gym ✦ Clinic ✦ Kirana ✦ Tuition ✦ Restaurant' scrolling strip.","Pauses on hover; duplicated for a seamless loop."],
 ["Feature trio","Three cards: Fast, Secure, Mobile — icon, title, one-line proof.","Cards lift on hover."],
 ["Pricing teaser","One highlighted plan card with price and 'See all plans' link.","Links to the pricing anchor."],
 ["Final CTA + footer","Email capture row, then a slim footer with copyright.","Submit shows an inline success message."]]],
Pricing:["a pricing section that makes the middle plan the obvious choice","Choose plan",[
 ["Heading + toggle","Headline plus Monthly / Yearly toggle with 'Yearly −20%' label.","Toggle animates every price number."],
 ["Starter card","₹0 per month — 3 projects, community support, basic analytics.","Ghost 'Choose plan' button."],
 ["Pro card (highlighted)","Gradient border, POPULAR pill, unlimited projects, priority support.","Slightly taller; primary filled button."],
 ["Team card","Double the Pro price — 10 seats, admin controls, audit log.","Ghost button."],
 ["Feature ticks","Each card lists 4 ticked features, aligned row by row.","Ticks in the accent colour."],
 ["Reassurance row","'Cancel anytime · No card to start · GST invoice available'.","Small muted text under the cards."]]],
FAQ:["an FAQ accordion that answers objections before checkout","Still stuck? Chat",[
 ["Heading","Headline left, 'Still stuck? Chat with us' link right.","Link opens the contact anchor."],
 ["Question rows","Four questions; first row open by default with its answer visible.","One row open at a time."],
 ["Answers","Two sentences max each: getting started, commercial use, updates, support.","Height animates smoothly, no jump."],
 ["Plus/minus control","Circular accent button at the right of every row.","Rotates 45 degrees when open."],
 ["Search field","Optional filter input above the list: 'Search questions…'.","Filters rows as you type."],
 ["Footer note","'Average reply time: under 2 hours on working days.'","Muted, small."]]],
Testimonials:["social proof that feels specific, not decorative","Join them",[
 ["Heading","Headline plus average rating '4.9 / 5 from 2,300 reviews'.","Stars in amber."],
 ["Review cards","Three cards: five stars, quote, avatar initial, name, role.","Cards stagger in on scroll."],
 ["Quote copy","Priya (salon): 'Bookings doubled in a month.' Arjun (gym): 'Clean, fast, zero fuss.' Meera (creator): 'My page finally looks pro.'","Exact quotes, do not invent more."],
 ["Avatar discs","Gradient circles with the reviewer's initial.","No stock photos."],
 ["Logo strip","Muted text logos row under the cards.","Opacity 0.55, hover 1."],
 ["CTA","'Join them' pill centred under the strip.","Scrolls to signup."]]],
Features:["a feature grid that scans in three seconds","Explore features",[
 ["Heading","Headline + one-line subcopy naming the audience.","Centred or left per layout."],
 ["Six feature tiles","Fast ⚡, Secure 🔒, Mobile 📱, Themes 🎨, Reports 📊, WhatsApp 💬.","Icon, bold title, one-line proof each."],
 ["Tile layout","Three columns desktop, two tablet, one phone; equal heights.","Icon sits in a tinted rounded square."],
 ["Hover state","Border brightens and tile lifts 4px.","Transition 300ms ease."],
 ["Highlight tile","First tile carries the gradient wash to set hierarchy.","Text stays readable on the wash."],
 ["Footer link","'See everything included →' under the grid.","Accent colour, underline on hover."]]],
CTA:["a single focused call-to-action block","Start today",[
 ["Badge","Pill: '✦ LIMITED LAUNCH'.","Accent outline, uppercase, letterspaced."],
 ["Headline","Two lines, largest type on the page.","Second line gradient."],
 ["Email capture","Pill container: email input left, submit button inside right.","Validates email before submit."],
 ["Microcopy","'No card needed · Set up in minutes · Cancel anytime'.","Muted, under the form."],
 ["Success state","Form swaps to '✓ You are in — check your inbox.'","No page reload."],
 ["Background","Radial gradient glows in both template colours.","Slow drift, disabled for reduced motion."]]],
Footer:["a footer that closes the page with navigation and trust","Back to top",[
 ["Brand column","Logo, one-line promise, social icons row.","Icons are inline SVG, 20px."],
 ["Product column","Templates, Dashboards, Tools, Pricing.","Hover underline offset 4px."],
 ["Company column","About, Contact, Privacy, Terms.","Same link treatment."],
 ["Follow column","Instagram, YouTube, Telegram.","External links rel=noopener."],
 ["Newsletter mini-form","Email input + arrow button in the brand column.","Inline success message."],
 ["Bottom bar","'© 2026 Your Brand' left, 'Back to top ↑' right.","Top border hairline."]]],
Login:["a calm sign-in screen with zero distractions","Sign in",[
 ["Card","Centred card, max-width 400px, generous padding, soft shadow.","Enters with a 16px rise."],
 ["Heading","'Welcome back' + 'Sign in to your workspace'.","Centred."],
 ["Email field","Label above, input with mail icon, autocomplete=email.","Focus ring in accent."],
 ["Password field","Label, masked input, show/hide eye toggle.","Toggle is a real button with aria-label."],
 ["Submit + links","Full-width 'Sign in →', then 'Continue with Google · Forgot password?'.","Loading spinner state on submit."],
 ["Error state","Red inline message under the field, never an alert box.","aria-live polite."]]],
Dashboard:["an operations dashboard a small-business owner reads at a glance","View report",[
 ["KPI row","Three cards: Revenue (₹, +18%), Bookings today, On-track %.","Numbers count up on load."],
 ["Revenue chart","Seven animated bars, weekday labels, accent gradient.","Bars grow from baseline, staggered."],
 ["Next customer row","Avatar, name, time, green 'Paid' pill.","Row hover highlights."],
 ["Action list","Dues, expiring plans and follow-ups with WhatsApp buttons.","Each row one tap to act."],
 ["Date switcher","Today / Week / Month segmented control.","Switching re-renders KPIs and chart."],
 ["Empty state","'No bookings yet today' with a 'Add booking' button.","Never a blank panel."]]],
Ecommerce:["a product grid that makes buying feel instant","Add to cart",[
 ["Heading + perks","Headline plus 'Free delivery over ₹999 · Easy returns'.","Perks in muted small text."],
 ["Product cards","Three cards: gradient product visual, emoji/icon, name, price, discount %.","Visual area 4:3, rounded 16px."],
 ["Prices","Running shoes ₹1,499 −40%; Wireless audio ₹2,999 −25%; Smart watch ₹3,499 −30%.","Discount in green, old price struck through."],
 ["Add buttons","Full-width pill 'Add to cart' on every card.","Click increments the cart badge with a pop."],
 ["Cart badge","Header cart icon with live count.","Count persists in localStorage."],
 ["Filter chips","All / Shoes / Audio / Wearables above the grid.","Filtering animates card positions."]]],
Portfolio:["a portfolio gallery that proves taste at a glance","View case study",[
 ["Heading","Headline + 'Selected work, 2023–2026' subcopy.","Left aligned."],
 ["Project tiles","Six gradient tiles with icon, project name and category label.","Varied heights for a masonry feel."],
 ["Hover overlay","Dark gradient rises with 'View case study →'.","Keyboard focus shows the same overlay."],
 ["Filter row","All / Brand / Web / Photo chips.","Filters tiles with fade."],
 ["Case modal","Click opens a large preview with title, role and outcome.","Esc closes; focus returns to tile."],
 ["CTA","'Start a project' pill under the gallery.","Scrolls to contact."]]],
Blog:["a blog index that invites one more click","Read story",[
 ["Heading","Headline + category chips: Growth, Design, SEO.","Chips filter the grid."],
 ["Article cards","Cover visual, title, read time, 'Read story →' link.","Cover gradient per category."],
 ["Featured post","First card spans two columns with a longer excerpt.","Collapses to one column on phone."],
 ["Meta row","Date · read time · author initial avatar.","Muted, 13px."],
 ["Newsletter band","Email capture strip after the grid.","Inline success state."],
 ["Load more","Ghost button revealing the next six posts.","Button hides when exhausted."]]],
Contact:["a contact section that replies feel guaranteed","Send message",[
 ["Left column","Headline, then location, email and WhatsApp lines with icons.","Each line is a tappable link."],
 ["Chat button","'Chat now' pill opening WhatsApp with a prefilled hello.","rel=noopener, new tab."],
 ["Form card","Name, email, message fields with floating labels.","Validate on blur, errors inline."],
 ["Submit","Full-width 'Send message →' with loading state.","Success swaps to a thank-you panel."],
 ["Response promise","'We reply within one working day.' under the form.","Muted small text."],
 ["Map placeholder","Stylised gradient map panel with a location pin.","No third-party map embed."]]],
Gallery:["an image gallery with rhythm, not a uniform grid","Look closer",[
 ["Heading","Headline + filter chips: All, City, Nature, Studio.","Chips filter with fade."],
 ["Masonry tiles","Six gradient tiles, alternating heights, caption bottom-left.","Captions: Brand, Web, Photo, Auto, Nature, Studio."],
 ["Lightbox","Click opens full-screen view with caption and prev/next.","Arrow keys navigate; Esc closes."],
 ["Hover zoom","Tile visual scales 1.06 inside its clipped frame.","Caption slides up 4px."],
 ["Counter","'1 / 6' indicator inside the lightbox.","Updates on navigation."],
 ["CTA","'Book a shoot' pill under the grid.","Scrolls to contact."]]],
Stats:["a results section with numbers people remember","See the proof",[
 ["Heading","Headline + one-line context for the numbers.","Centred."],
 ["Stat cards","122+ Free tools · 100 Dashboards · 500 Templates.","Numbers count up when scrolled into view."],
 ["Chart panel","Seven-bar growth chart under the cards.","Bars animate once, then rest."],
 ["Source note","'Live counts from the product catalogue, updated weekly.'","Muted, honest, no invented claims."],
 ["Comparison row","Before/after mini-table: manual vs automated hours.","Green ticks, grey crosses."],
 ["CTA","'See the proof' pill.","Links to the catalogue."]]],
Team:["a team section that makes a small team feel mighty","Work with us",[
 ["Heading","Headline + 'Small team, big output' subcopy.","Centred."],
 ["Member cards","Three cards: gradient avatar disc with initial, name, role.","Syed — Team Lead; Priya — Designer; Arjun — Developer."],
 ["Bio line","One sentence per member, max 12 words.","Muted text."],
 ["Social icons","LinkedIn / Instagram / Mail icon buttons per card.","44px touch targets."],
 ["Hiring card","Dashed-border card: 'You? We are hiring →'.","Links to contact."],
 ["Hover","Card lifts, avatar ring brightens.","300ms ease."]]],
Newsletter:["a newsletter capture that earns the email address","Subscribe",[
 ["Badge","Pill: '✉ WEEKLY'.","Accent outline."],
 ["Headline","Two lines, second line gradient.","Centred."],
 ["Promise","'Tools, templates and growth ideas. One email, every Monday.'","Muted."],
 ["Capture form","Pill container, email input + Subscribe button inside.","Validates before submit."],
 ["Social proof","'Join 10,000+ builders · Unsubscribe anytime'.","Under the form."],
 ["Success state","'✓ Subscribed — first issue lands Monday.'","No reload."]]],
Checkout:["a checkout that never makes the buyer think twice","Pay securely",[
 ["Cart column","Two line items with thumbnail, name and price; total row bold.","Template Pro ₹100 + Dashboard ₹499 = ₹599."],
 ["Quantity controls","Minus/plus steppers update line and grand totals live.","Totals format as ₹ with commas."],
 ["Payment card","Card/UPI field, name on card, expiry and CVV in a row.","Input masks; autocomplete attributes set."],
 ["Pay button","Full-width 'Pay securely →' with lock icon and amount.","Loading state prevents double submit."],
 ["Trust row","'256-bit encrypted · UPI, cards and netbanking accepted'.","Muted with shield icon."],
 ["Error handling","Inline field errors; failed payment keeps the cart intact.","aria-live announcement."]]],
Onboarding:["a three-step onboarding that feels already finished","Continue",[
 ["Heading","Headline + 'Takes about two minutes' subcopy.","Left aligned."],
 ["Progress segments","Three segment bars; completed segments filled with gradient.","Animates width on step change."],
 ["Step rows","Create account ✓ Done · Pick your style ✓ Done · Publish your page — Next.","Check discs in gradient circles."],
 ["Current step panel","The active step expands with its one input and Continue button.","Only one panel open."],
 ["Skip link","'Skip for now' ghost link beside Continue.","Never traps the user."],
 ["Finish state","Confetti-free success panel: '✓ You are live' + View page button.","Calm, premium, no gimmicks."]]]
};
const STYLE={
Aurora:{fonts:"Inter (headings 800, tight -0.04em tracking) + Inter body",bg:"#0b0b14",panel:"#171724",ink:"#ffffff",sub:"#b8b8c8",radius:"20px cards, 999px pills",note:"Two blurred radial glows in the template colours behind the content; colour comes from the glows and gradient text, surfaces stay near-black."},
Studio:{fonts:"Inter (headings 800, tight -0.04em tracking) + Inter body",bg:"#111111",panel:"#1c1c1c",ink:"#f5f5f5",sub:"#a3a3a3",radius:"20px cards, 999px pills",note:"Charcoal gallery discipline: monochrome surfaces, hairline borders, the two template colours appear only in accents, charts and the hero visual."},
Minimal:{fonts:"Inter (headings 750, -0.03em tracking) + Inter body",bg:"#f6f6f3",panel:"#ffffff",ink:"#161616",sub:"#66665f",radius:"18px cards, 999px pills",note:"Light editorial surface, ink-black buttons, template colours reserved for links, ticks and one gradient headline line. Generous white space."},
Glass:{fonts:"Inter (headings 800, tight -0.04em tracking) + Inter body",bg:"#101828",panel:"rgba(255,255,255,.13)",ink:"#ffffff",sub:"#c7d2e0",radius:"22px cards, 999px pills",note:"Frosted glass panels (backdrop-filter blur 14px saturate 1.3) floating over a deep gradient scene in the template colours."},
Neon:{fonts:"Inter (headings 850, tight -0.04em tracking) + Inter body",bg:"#050510",panel:"#0d0d22",ink:"#ffffff",sub:"#a5b4fc",radius:"18px cards, 999px pills",note:"Near-black canvas, glowing accent borders (box-shadow in colour 1), gradient buttons. Glow is decoration only — text contrast stays AA."},
"3D":{fonts:"Inter + a serif italic accent for room names",bg:"#141433",panel:"rgba(10,10,28,.78)",ink:"#ffffff",sub:"#d8d8ee",radius:"18px panels, 999px pills",note:"Night scene; warmth comes from lit windows and the accent."}};
const LAYOUT={
Split:"Two columns on desktop (copy 55% / visual 45%, gap 48px), visual panel full-height of the section with rounded 24px corners. Tablet keeps two columns until 900px, then stacks visual below copy.",
Centered:"Single centred column, max-width 760px, everything text-centred, action row centred. Works at every width; only type size and padding shrink.",
Grid:"Content sits on a visible graph-paper grid background (34px cells, hairline colour) with cards in a strict 3-column grid, 24px gutters, aligned to the background cells.",
Stacked:"One narrow column, max-width 640px, sections stacked vertically with 32px rhythm; cards full-width. Feels like a focused product page at every size.",
Sidebar:"Fixed left rail 240px (logo, nav items with active pill, settings at bottom) and content area to its right with its own padding. Rail collapses to a top bar under 900px."};
const ANIM={
Float:"Floating motion: the hero visual and stat chips drift up/down 10px over 3.4s ease-in-out infinite alternate, each chip offset by 0.4s phase. Transform-only, will-change on the moving nodes.",
Reveal:"Reveal motion: blocks enter with opacity 0→1 and translateY 24px→0 over 0.7s cubic-bezier(.2,.7,.2,1), staggered 120ms per sibling, triggered by IntersectionObserver at 15% visibility, once only.",
Marquee:"Marquee motion: a seamless scrolling strip (content duplicated once, translateX 0→-50% over 18s linear infinite), pauses on hover and when off-screen.",
Pulse:"Pulse motion: the primary CTA carries a soft expanding ring (scale 1→1.18, opacity .5→0, 1.7s ease-out infinite). The button itself never scales, so text stays crisp.",
Tilt:"Tilt motion: the visual panel tilts toward the pointer (max 5 degrees, perspective 900px, lerped in requestAnimationFrame) and eases back on leave. Disabled on touch and reduced motion."};
function housePrompt(t){
 const L=[];
 const push=(...a)=>a.forEach(x=>L.push(x));
 push(`PROMPT — "Nestpath" scroll-driven 3D home tour (original build)`);
 push(`Template: ${t.title} · Premium · colours ${t.c1} → ${t.c2}`);
 push(``);
 push(`Build ONE self-contained file: index.html. It is a full-screen WebGL`);
 push(`(Three.js) scene of a warm two-storey house at dusk. Scrolling walks`);
 push(`a smooth camera from the street, up the garden path, through the front`);
 push(`door, then room by room: living room → kitchen → study → bathroom →`);
 push(`bedroom. Each room carries one content section for a home-design studio.`);
 push(`Original name, copy, palette and geometry — do not copy any existing`);
 push(`site's branding, text, assets or exact layout values.`);
 push(``);
 push(`────────────────────────────────────────`);
 push(`STEP 1 — Tech stack and assets`);
 push(`────────────────────────────────────────`);
 push(`1. Three.js as ES modules through an import map (pin one version):`);
 push(`   "three": https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js`);
 push(`   "three/addons/": https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/`);
 push(`2. Addons: RoomEnvironment, RoundedBoxGeometry, BufferGeometryUtils`);
 push(`   (mergeGeometries), EffectComposer, RenderPass, UnrealBloomPass,`);
 push(`   OutputPass. Nothing else.`);
 push(`3. One Google Fonts stylesheet: a geometric sans for UI/headings and`);
 push(`   an italic serif used only for room names inside headlines.`);
 push(`4. No image files, no SVG artwork, no video. Every object is Three.js`);
 push(`   geometry; every texture (floorboards, tiles, rug, wall art, sky,`);
 push(`   book spines, clock face) is drawn at load on Canvas 2D and used as`);
 push(`   a CanvasTexture with sRGB colour space and anisotropy 8.`);
 push(`5. All randomness from one seeded PRNG (mulberry32, seed 7) so the`);
 push(`   scene is identical on every load.`);
 push(`6. Wait for fonts before drawing text textures, max 2.5s timeout.`);
 push(`7. Title: "Nestpath — homes designed room by room". Viewport meta`);
 push(`   width=device-width, initial-scale=1. Meta description included.`);
 push(`8. WebGL fallback: if context creation fails, show a static gradient`);
 push(`   hero with the same copy and a note; never a blank page.`);
 push(``);
 push(`────────────────────────────────────────`);
 push(`STEP 2 — Design tokens (CSS)`);
 push(`────────────────────────────────────────`);
 push(`:root`);
 push(`- --acc: #ffb86b (warm window-light accent)`);
 push(`- --cream: #fdf6ea; --ink sections defined per room below`);
 push(`- --sans / --serif / --mono font stacks; --ease: cubic-bezier(.2,.7,.2,1)`);
 push(`- html,body margin 0, background #141433 (dusk indigo), cream text,`);
 push(`  antialiased, overflow-x clip.`);
 push(`- Canvas #gl fixed inset 0, 100vw×100vh, opacity 0 → .ready opacity 1`);
 push(`  over 1.4s; add .ready on the first rendered frame.`);
 push(`- #track empty div, height 1200vh, pointer-events none — creates the`);
 push(`  scroll length the camera path is mapped onto.`);
 push(`- Layer order: canvas → text backdrop → markers → sections → form`);
 push(`  panel → header/progress rail → bottom dock.`);
 push(`- prefers-reduced-motion: camera jumps between room keyframes without`);
 push(`  smoothing, all CSS animation off.`);
 push(``);
 push(`────────────────────────────────────────`);
 push(`STEP 3 — Header, dock, progress`);
 push(`────────────────────────────────────────`);
 push(`- Fixed header 68px: logo "nestpath" + accent dot left; centre mono`);
 push(`  tag "Home design studio / Bengaluru HH:MM" with a live clock`);
 push(`  (Intl.DateTimeFormat, Asia/Kolkata, refresh 10s); right pill button`);
 push(`  "Book a visit" scrolling to Contact.`);
 push(`- Bottom dock: five room buttons (Living, Kitchen, Study, Bath,`);
 push(`  Bedroom) each with its own accent colour; active button fills with`);
 push(`  its colour based on scroll progress ranges.`);
 push(`- Right progress rail: five thin bars filling per section progress.`);
 push(`- Dock/rail clicks smooth-scroll to that room's progress fraction.`);
 push(`- Left text backdrop: fixed gradient panel whose colour cross-fades`);
 push(`  per room so copy stays readable over the 3D scene.`);
 push(``);
 push(`────────────────────────────────────────`);
 push(`STEP 4 — Sections and exact copy`);
 push(`────────────────────────────────────────`);
 push(`Sections are fixed-position text blocks, one visible at a time,`);
 push(`fading/sliding with scroll progress. Headline serif-italic word in`);
 push(`the room accent. Copy (write exactly this, it is original):`);
 push(`HERO (street): label "(Home design studio · Bengaluru · Est. 2019)"`);
 push(`  H1 "We design the rooms you come home to." — serif on "come home to."`);
 push(`  Lead "Interiors, furniture and lighting from one studio.`);
 push(`  Scroll to step inside." Buttons: "Book a visit" + scroll hint.`);
 push(`01 LIVING: label "(01) The studio" H2 "One team, one drawing."`);
 push(`  Facts row: 7 years · 58 homes delivered · 9 makers in-house.`);
 push(`02 KITCHEN: label "(02) Kitchens" H2 "Cook, gather, linger."`);
 push(`  List: Island kitchens / Pantry walls / Breakfast nooks / Lighting.`);
 push(`03 STUDY: label "(03) Work from home" H2 "A desk with a view."`);
 push(`  List of four recent projects with year meta; hovering a row lifts`);
 push(`  the matching framed print on the 3D desk.`);
 push(`04 BATHROOM: label "(04) Bathrooms" H2 "Spa calm, daily."`);
 push(`  Services list with one-line descriptions.`);
 push(`05 BEDROOM + CONTACT: label "(05) Booking from spring 2027"`);
 push(`  H2 "Let's design your next room." Badges: Studio visits Tue–Thu ·`);
 push(`  Indiranagar, Bengaluru · Projects from ₹8 lakh. Plus brief form.`);
 push(`- Numbered hotspot markers project from 3D points (sofa, island,`);
 push(`  desk, tub, bed): accent dot + label pill, shown only in their`);
 push(`  section range and inside a safe screen area.`);
 push(`- Brief form panel bottom-right at Contact: name, project type chips`);
 push(`  (Room / Kitchen / Whole home), message, send button; submit is`);
 push(`  client-only and swaps to a thank-you state for 3.2s.`);
 push(``);
 push(`────────────────────────────────────────`);
 push(`STEP 5 — 3D scene and camera path`);
 push(`────────────────────────────────────────`);
 push(`- Renderer: antialias, pixelRatio min(devicePixelRatio,1.5), sRGB,`);
 push(`  ACES tone mapping exposure ~1.15, PCFSoft shadows rendered once`);
 push(`  (static scene), FogExp2 dusk colour, PMREM RoomEnvironment with`);
 push(`  low envMapIntensity so night lighting dominates.`);
 push(`- Post: EffectComposer (HalfFloat, samples 4) → RenderPass →`);
 push(`  UnrealBloom (strength ~0.45, threshold ~1.0, windows/lamps glow) →`);
 push(`  OutputPass.`);
 push(`- House: two-storey shell from boxes with panel-textured walls,`);
 push(`  pitched roof, glowing windows with mullions, front door that opens`);
 push(`  as the camera approaches, garden path, low fence, trees (cones +`);
 push(`  spheres), street lamp, stars and moon in a canvas sky.`);
 push(`- Interiors per room built from primitives: sofa + rug + pendant`);
 push(`  (living), island + stools + cabinets (kitchen), desk + prints +`);
 push(`  shelves (study), tub + vanity + backlit mirror (bath), bed +`);
 push(`  wardrobe + bedside lamps (bedroom). Warm point lights per room,`);
 push(`  one cool moon directional light with shadows.`);
 push(`- Camera: keyframe path (position + lookAt + fov) for street → path`);
 push(`  → door → each room; scroll progress p in [0,1] interpolates with`);
 push(`  smoothstep easing between keyframes; current camera lerps toward`);
 push(`  the target each frame (damping ~0.06) for a walking feel; subtle`);
 push(`  head-bob only while p is changing.`);
 push(`- Door, pendant sway and lamp flicker are tiny time-based motions;`);
 push(`  everything else is static so shadows render once.`);
 push(``);
 push(`────────────────────────────────────────`);
 push(`STEP 6 — 3D / animated scene specification`);
 push(`────────────────────────────────────────`);
 push(`- Behind/inside the hero visual, build a lightweight animated 3D`);
 push(`  scene (Three.js WebGL if available, else layered CSS 3D`);
 push(`  transforms with perspective 1000px — same composition either way).`);
 push(`- Scene subject: a stylised ${t.cat.toLowerCase()} tableau — floating`);
 push(`  panels/cards for each STEP 4 block, one hero object centre,`);
 push(`  orbiting accent shapes (torus, spheres, rounded boxes) in`);
 push(`  ${t.c1} → ${t.c2}, soft radial glows, subtle grid floor.`);
 push(`- Camera: slow orbital drift (±6 degrees, 12s ease-in-out`);
 push(`  alternate) plus pointer parallax (±3 degrees, lerped); on`);
 push(`  scroll the camera dollies forward slightly and panels part.`);
 push(`- Objects idle-float with staggered phase; the hero object carries`);
 push(`  the signature ${t.anim} motion from STEP 5; stat chips pop in`);
 push(`  sequence. Transform/opacity only; pause off-screen/hidden tab.`);
 push(`- Lighting feel: gradient key light from top-left, rim glow in`);
 push(`  --c2, contact shadow ellipse under the hero object; no harsh`);
 push(`  black shadows. Materials: glassy panels (backdrop blur), matte`);
 push(`  solids, one emissive accent.`);
 push(`- Depth order: backdrop glow → grid floor → orbiting shapes →`);
 push(`  floating panels → hero object → foreground chips; text content`);
 push(`  always above the scene and readable without it.`);
 push(`- Fallbacks: no WebGL → CSS 3D version; reduced motion → static`);
 push(`  composed scene; save-data → gradient panel only. Never blank.`);
 push(`- Performance: pixelRatio capped 1.5, geometry merged/instanced,`);
 push(`  textures procedural canvas only, dispose on pagehide.`);
 push(``);
 push(`────────────────────────────────────────`);
 push(`STEP 7 — Responsive behaviour`);
 push(`────────────────────────────────────────`);
 push(`- Desktop >900px: text column left (max 470px), form bottom-right,`);
 push(`  dock bottom-centre, rail right, markers with labels.`);
 push(`- Mobile ≤900px: header tag and rail hidden, text becomes a bottom`);
 push(`  sheet over a gradient backdrop, dock shows numbers only, marker`);
 push(`  labels hidden (dots only), form full-width above the dock.`);
 push(`- Camera framing adapts: widen fov on narrow aspect (cap 85°) and`);
 push(`  use setViewOffset in portrait so the room sits above the text.`);
 push(`- Resize recomputes renderer, composer, fov and sky cover-fit.`);
 push(`- Touch scrolling must stay native: no scroll-jacking libraries.`);
 push(``);
 push(`────────────────────────────────────────`);
 push(`STEP 7 — Accessibility, performance, verification`);
 push(`────────────────────────────────────────`);
 push(`- Real headings order, buttons are <button>, form labels tied to`);
 push(`  inputs, focus-visible rings, aria-labels on dock/rail controls.`);
 push(`- Sections hidden from AT when not active (aria-hidden + inert).`);
 push(`- Contrast: body copy over the backdrop panel meets WCAG AA.`);
 push(`- Performance: merged static geometry where easy, texture sizes`);
 push(`  capped at 1024, pixel ratio capped, pause rendering when tab hidden.`);
 push(`- Verify: scroll top→bottom with no camera clipping through walls;`);
 push(`  each section/marker/dock state matches its room; form thank-you`);
 push(`  state; mobile 390×844 and desktop 1440×900 screenshots; reduced`);
 push(`  motion; WebGL-off fallback; console clean.`);
 push(``);
 push(`Deliverable: the single index.html only. No copied branding, copy,`);
 push(`assets or exact values from any existing website — this is an original`);
 push(`design in the scroll-driven 3D walkthrough genre.`);
 return L.join("\n");
}
function businessPrompt(t){
 const b=t.biz,L=[],push=(...a)=>a.forEach(x=>L.push(x));
 const svc=b.services, money=n=>n>0?"₹"+Number(n).toLocaleString("en-IN"):"Free / on request";
 const zones=["Entrance & reception",svc[0][0]+" zone",svc[1][0]+" zone","Offers & proof wall",b.booking+" desk","Checkout & goodbye"];
 const props=[["Storefront sign with the business name in raised 3D letters","extruded text / rounded box","gentle glow pulse"],["Glass frontage with mullions and a sliding door","transparent physical material","door slides as camera nears"],["Reception counter with logo disc and bell","rounded box + cylinder","bell rings on marker hover"],["Waiting bench with cushions","boxes + capsules","cushions squash subtly"],["Feature wall with framed service posters","planes + canvas textures","posters tilt toward camera"],["Pendant lights row","cones + emissive spheres","warm flicker, bloom"],["Floor with procedural pattern","plane + canvas texture","reflection sheen"],["Ceiling beams and duct","boxes + cylinders","static"],["Plants in pots at corners","cylinders + cone/sphere foliage","leaves sway"],["Price board with the five services","plane + canvas texture","rows highlight in sequence"],["Booking desk with tablet stand","box + tilted plane","screen shows live slots"],["Card/UPI payment terminal","rounded box + emissive screen","screen cycles QR → tick"],["Shelving / display units","merged boxes","items bob in stagger"],["Wall clock with moving hands","cylinder + thin boxes","real local time"],["Window decals with offers","transparent planes","fade with section"],["Rug / floor mat with logo","circle geometry + canvas","static"],["Queue tokens / numbered discs","cylinders","next token lifts and glows"],["Staff avatar figures (stylised, no faces)","capsules + spheres","idle bob, wave at contact"],["Customer avatar figures","capsules + spheres","walk a short loop path"],["Ambient particles (dust / sparkles)","Points geometry","slow drift upward"],["Exterior pavement and road","planes + canvas texture","static"],["Street lamp and signpost","cylinder + emissive sphere","lamp glow at hero"],["Parked scooter / bicycle prop","torus wheels + boxes","wheel slow spin"],["Trees / planters outside","cones + spheres","sway in breeze"],["Sky dome with gradient + clouds","sphere + canvas texture","clouds drift"],["Offer banner arch over entrance","torus segment + canvas","banner waves"],["Service station A ("+svc[0][0]+")","sector props from STEP 6 table","signature motion loop"],["Service station B ("+svc[1][0]+")","sector props from STEP 6 table","signature motion loop"],["Service station C ("+svc[2][0]+")","sector props from STEP 6 table","signature motion loop"],["Service station D ("+svc[3][0]+")","sector props from STEP 6 table","signature motion loop"],["Service station E ("+svc[4][0]+")","sector props from STEP 6 table","signature motion loop"],["Proof wall: rating stars and review cards","planes + canvas textures","stars pop in sequence"],["Stats counter totem","box + canvas texture","numbers count up"],["Map pin hologram over the building","cone + sphere, additive","pin bounces, ring expands"],["Confetti burst at booking success","instanced planes","burst once on submit"]];
 push(`PROMPT — "${b.name} in 3D" scroll-driven animated business website (original build)`);
 push(`Sector: ${b.name} (${b.category}) · ${t.free?"FREE sample":"Premium"} · accent ${t.c1} → ${t.c2}`);
 push(``);
 push(`Build ONE self-contained file: index.html. It is a full-screen`);
 push(`WebGL (Three.js) animated 3D scene of a ${b.name.toLowerCase()} business.`);
 push(`Scrolling moves a smooth camera from the street, through the`);
 push(`entrance, then zone by zone: ${zones.join(" → ")}.`);
 push(`Each zone carries one content section. The goal: a visitor feels`);
 push(`they walked inside the business, understands the services and`);
 push(`prices, and ends at a booking form. Original name, copy, palette`);
 push(`and geometry — do not copy any existing site's branding, text,`);
 push(`assets, prompts or exact layout values.`);
 push(``);
 const step=(n,title)=>{push(`────────────────────────────────────────`,`STEP ${n} — ${title}`,`────────────────────────────────────────`)};
 step(1,"Tech stack and assets");
 push(`1. Three.js as ES modules through an import map (pin one version):`);
 push(`   "three": https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js`);
 push(`   "three/addons/": https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/`);
 push(`2. Addons: RoomEnvironment, RoundedBoxGeometry, BufferGeometryUtils`);
 push(`   (mergeGeometries), EffectComposer, RenderPass, UnrealBloomPass,`);
 push(`   OutputPass. No other libraries, no build step.`);
 push(`3. One Google Fonts stylesheet (preconnect both font hosts): a`);
 push(`   geometric sans for UI/headings, a mono for labels/prices, and`);
 push(`   an italic serif used only for one word in each headline.`);
 push(`4. No image files, no video, no stock photos. Every 3D object is`);
 push(`   Three.js geometry. Every texture (floor, wall panels, posters,`);
 push(`   price board, rug, sky, screen UI, clock, review cards) is drawn`);
 push(`   at load on Canvas 2D → CanvasTexture, sRGB, anisotropy 8.`);
 push(`5. All randomness from one seeded PRNG (mulberry32, seed ${t.id}) so`);
 push(`   the scene is identical on every load and device.`);
 push(`6. Wait for fonts before drawing text textures (max 2.5s timeout),`);
 push(`   so canvas lettering uses the real fonts, not fallbacks.`);
 push(`7. Title: "${b.name} — ${b.tagline}" Viewport meta`);
 push(`   width=device-width, initial-scale=1. Meta description + OG tags.`);
 push(`8. Fallbacks are mandatory (STEP 11): no WebGL, weak GPU, reduced`);
 push(`   motion and save-data each get a designed alternative, never a`);
 push(`   blank or broken page.`);
 push(``);
 step(2,"Design tokens (CSS)");
 push(`:root`);
 push(`- --acc: ${t.c1} (sector accent); --acc2: ${t.c2} (gradient partner)`);
 push(`- --cream: #fdf8ef; --ink: #171321; per-section ink/sub tokens`);
 push(`  defined in STEP 5 so copy contrasts with each zone's lighting.`);
 push(`- --sans / --serif / --mono font stacks; --ease: cubic-bezier(.2,.7,.2,1)`);
 push(`- html,body margin 0, background #100d24, cream text, antialiased,`);
 push(`  overflow-x clip. em = serif italic in the section accent.`);
 push(`- Canvas #gl fixed inset 0, 100vw×100vh, opacity 0 → .ready 1 over`);
 push(`  1.4s; add .ready on the first rendered frame.`);
 push(`- #track empty div height 1400vh, pointer-events none: this scroll`);
 push(`  length is what the camera journey maps onto.`);
 push(`- Left text backdrop #col: fixed gradient panel, colour cross-fades`);
 push(`  per zone (deep tint of --acc), mask fades to transparent right.`);
 push(`- Layer order: canvas → backdrop → markers → sections → form`);
 push(`  panel → header/progress rail → bottom dock → toast.`);
 push(`- Buttons: pill 48px, weight 700; primary filled --acc, ghost`);
 push(`  1px cream/30 border. Focus-visible 2px outline, offset 3px.`);
 push(`- Type: h1 clamp(44px,5vw,80px) lh .98 ls -.045em; h2`);
 push(`  clamp(38px,3.8vw,62px); lead 18px lh 1.5 max 400px; mono`);
 push(`  labels 11px ls .16em uppercase in the section accent.`);
 push(``);
 step(3,"Header, dock, progress rail");
 push(`- Fixed header 68px: logo "${b.name.toLowerCase().replace(/[^a-z0-9]+/g,"")}" + accent dot left;`);
 push(`  centre mono tag "${b.category} / India HH:MM" with a live clock`);
 push(`  (Intl.DateTimeFormat en-IN, Asia/Kolkata, refresh every 10s);`);
 push(`  right pill button "Book now" smooth-scrolls to the booking zone.`);
 push(`- Bottom dock: ${zones.length} zone buttons (${zones.map((z,i)=>"0"+(i+1)).join(" ")}) with short`);
 push(`  labels (Visit, ${svc[0][0].split(" ")[0]}, ${svc[1][0].split(" ")[0]}, Offers, Book, Done), each with its own`);
 push(`  accent; active button fills based on scroll-progress ranges.`);
 push(`- Right progress rail: ${zones.length} thin bars filling per zone progress.`);
 push(`- Dock/rail/logo clicks smooth-scroll to that zone's progress`);
 push(`  fraction (logo → 0, zones evenly spaced, Book → 1).`);
 push(`- Mobile: centre tag + rail hidden, dock shows numbers only.`);
 push(``);
 step(4,"Sections and exact copy");
 push(`Sections are fixed text blocks, one visible at a time, fading and`);
 push(`sliding with scroll progress. Write exactly this original copy:`);
 push(`HERO (street): label "(${b.category} · Open today · Walk-ins welcome)"`);
 push(`  H1: "Step inside. ${b.name}, in 3D." (serif italic on "in 3D.")`);
 push(`  Lead: "${b.tagline} Scroll to walk in."`);
 push(`  Buttons: "Book now" + animated "Scroll to enter" hint line.`);
 zones.slice(1,5).forEach((z,i)=>{
  push(`0${i+1} ${z.toUpperCase()}: label "(0${i+1}) ${z}"`);
  push(`  H2 names the benefit, serif word in accent; lead one sentence.`);
  if(i<2){push(`  Service rows (exact): ${svc[i][0]} — ${money(svc[i][1])};`);
   push(`  hovering/tapping a row lifts and glows the matching 3D station.`);}
  if(i===2)push(`  Facts row: 4.9 rating · ${b.customer} served daily · same-day ${b.booking.toLowerCase()}.`);
  if(i===3)push(`  ${b.booking} list: pick a service, pick a slot, confirm — three rows.`);
 });
 push(`05 BOOKING + CONTACT: label "(05) Book your visit"`);
 push(`  H2: "Your slot is waiting." Badges: Open 9 AM–9 PM ·`);
 push(`  WhatsApp replies · UPI & cards accepted. Plus booking form.`);
 push(`- Numbered hotspot markers (STEP 8) label key objects per zone.`);
 push(`- Booking form panel bottom-right in the final zone: name, phone,`);
 push(`  service chips (${svc.map(s=>s[0]).join(" / ")}),`);
 push(`  preferred time, submit "Confirm booking →". Client-only submit:`);
 push(`  validate phone (10 digits), then success state with a token`);
 push(`  number, confetti burst in 3D, restore after 4s. No network call`);
 push(`  unless the owner wires their own endpoint (comment where).`);
 push(``);
 step(5,"Per-zone colour and lighting mood");
 zones.forEach((z,i)=>{push(`- Zone ${i} ${z}: backdrop tint deepens toward --acc;`);
  push(`  key light warms/cools by zone; section accent rotates hue`);
  push(`  slightly so each stop feels like a new room, not a new site.`);});
 push(`- Transitions between moods take 1.2s and track scroll, never snap.`);
 push(``);
 step(6,"3D scene objects (build every one)");
 push(`Build the ${b.name.toLowerCase()} interior/exterior from primitives. For each`);
 push(`object: geometry, material (MeshStandardMaterial, envMapIntensity`);
 push(`~0.12), position in the zone, and its idle motion. Merge static`);
 push(`geometry per material where easy; keep draw calls under ~180.`);
 props.forEach((p,i)=>{push(`${i+1}. ${p[0]}`);
  push(`   Geometry/material: ${p[1]}; accent-tinted where branded.`);
  push(`   Motion: ${p[2]}; pause when its zone is off-screen.`);});
 if(b.inventory){push(`${props.length+1}. Stock shelves with labelled ${b.item.toLowerCase()}`);
  push(`   Geometry/material: merged boxes + canvas labels; low-stock`);
  push(`   items carry a red dot. Motion: restock crate slides in loop.`);
  push(`${props.length+2}. Supplier crates and delivery trolley by the door`);
  push(`   Geometry/material: boxes + cylinder wheels. Motion: trolley`);
  push(`   rolls a short path when the offers zone is active.`);}
 else{push(`${props.length+1}. ${b.booking} board with today's schedule grid`);
  push(`   Geometry/material: plane + canvas texture, accent now-line.`);
  push(`   Motion: now-line sweeps; next slot pulses.`);}
 push(`Sector signature props: model the tools of the trade for`);
 push(`${b.name} at stations A–E (the five services above) so a visitor`);
 push(`recognises the business from the scene alone, without labels.`);
 push(``);
 step(7,"Camera journey (scroll = walking)");
 push(`- Scroll progress p ∈ [0,1] from #track; camera keyframes below`);
 push(`  give position, lookAt target and fov per stop. Interpolate with`);
 push(`  smoothstep between keyframes; damp current → target each frame`);
 push(`  (lerp ~0.06) for a walking feel; subtle head-bob only while p`);
 push(`  is changing; never clip through walls, door frames or furniture.`);
 zones.forEach((z,i)=>{push(`Keyframe ${i} — ${z}:`);
  push(`  Camera at zone entrance height 1.6m, lookAt the zone's hero`);
  push(`  object; fov ${i===0?42:38}°; section ${i===0?"HERO":"0"+i} visible in this range.`);
  push(`  Entry move: dolly in + slight arc; exit move: turn toward the`);
  push(`  next zone so the visitor always knows where they are heading.`);});
 push(`- Door opens as p crosses the entrance range; pendant sway, clock`);
 push(`  hands, particles and avatar idle loops run on elapsed time.`);
 push(`- Pointer parallax: ±2° camera offset toward pointer on desktop,`);
 push(`  lerped, disabled on touch and reduced motion.`);
 push(``);
 step(8,"Hotspot markers");
 push(`- Numbered markers project from 3D anchor points each frame:`);
 svc.forEach((s,i)=>{push(`  ${i+1}. "${s[0]} — ${money(s[1])}" anchored at station ${"ABCDE"[i]}.`);});
 push(`  6. "Book in 30 seconds" at the booking desk.`);
 push(`  7. "UPI & cards" at the payment terminal.`);
 push(`- Marker = accent dot (26px, pulsing ring) + label pill (blur`);
 push(`  backdrop). Show only in its zone range, in front of camera, and`);
 push(`  inside the safe area (right of the text column on desktop; top`);
 push(`  40% on mobile, labels hidden, dots only).`);
 push(`- Tapping a marker scrolls to its zone and highlights the object.`);
 push(``);
 step(9,"Lighting, post-processing, procedural textures");
 push(`- Renderer: antialias, pixelRatio min(devicePixelRatio,1.5), sRGB,`);
 push(`  ACESFilmic exposure ~1.15, PCFSoft shadows (static map rendered`);
 push(`  once; moving objects use blob shadows), FogExp2 in bg colour.`);
 push(`- Environment: PMREM RoomEnvironment, low intensity so practical`);
 push(`  lights (pendants, sign, screens) carry the mood.`);
 push(`- Lights: hemisphere fill, one directional key with shadows, warm`);
 push(`  point light per zone, emissive sign/screens for bloom.`);
 push(`- Post: EffectComposer (HalfFloat, samples 4) → RenderPass →`);
 push(`  UnrealBloom (strength ~0.45, radius .5, threshold ~1.0) →`);
 push(`  OutputPass. Disable bloom automatically if fps < 30 for 3s.`);
 ["Floor pattern (planks/tiles in sector colours, grout/gap lines, noise speckle)","Wall panels (seam every 1.2m, tinted per zone)","Price board (five services + prices, mono type, accent header)","Service posters (one per service: big emoji-free icon shape + name)","Review cards (stars, short quote, first name)","Rug/mat (concentric pattern + logo initial)","Sky (gradient, sun/moon disc, soft clouds, stars if dusk)","Tablet/terminal screens (booking slots UI; QR → success tick)","Clock face (ticks + numerals; hands are geometry)","Offer banner (bold text on accent, slight wave in geometry)"].forEach((x,i)=>{
  push(`Texture ${i+1}: ${x}.`);
  push(`   Canvas 512–1024px, seeded noise, sRGB, anisotropy 8,`);
  push(`   repeat wrapping only where the surface tiles.`);});
 push(``);
 step(10,"Responsive behaviour");
 push(`- Desktop >900px: text left (max 470px), form bottom-right, dock`);
 push(`  bottom-centre, rail right, markers labelled.`);
 push(`- Tablet 641–900px: text bottom-left sheet, dock labels shrink,`);
 push(`  camera fov widens (cap 85°) to keep zones framed.`);
 push(`- Mobile ≤640px: bottom-sheet text over gradient backdrop, dock`);
 push(`  numbers only, marker dots only, form full-width above dock,`);
 push(`  header tag hidden, tap targets ≥44px, no horizontal scroll.`);
 push(`- Portrait framing: camera.setViewOffset so the subject sits in`);
 push(`  the upper half above the text; clear it in landscape. Recompute`);
 push(`  renderer/composer/fov/sky cover-fit on resize (debounced).`);
 push(`- Native touch scrolling only — no scroll-jacking libraries.`);
 push(``);
 step(11,"Fallbacks, accessibility, performance");
 push(`- No WebGL / context lost: static gradient hero + all sections as`);
 push(`  a normal stacked page with the same copy, prices and form.`);
 push(`- prefers-reduced-motion: camera jumps between keyframes, idle`);
 push(`  motions off, markers static, confetti off.`);
 push(`- Save-data / slow device: pixelRatio 1, bloom off, particles off.`);
 push(`- Pause rendering when tab hidden or canvas off-screen; resume`);
 push(`  cleanly. Dispose geometries/textures on pagehide.`);
 push(`- A11y: real headings in order, sections aria-hidden + inert when`);
 push(`  inactive, dock/markers are buttons with aria-labels, form labels`);
 push(`  tied to inputs, AA contrast over the backdrop, focus rings.`);
 push(`- Performance budget: single file, textures ≤1024, merged statics,`);
 push(`  instancing for repeated items, target 60fps mid-range Android.`);
 push(``);
 step(12,"Verification checklist");
 ["Scroll top→bottom: camera never clips walls/furniture; door opens","Each zone: section, dock active state, rail fill, markers match","Prices on board, markers, chips and copy all agree exactly","Booking form: validation error, success token, confetti, restore","Mobile 390×844 + desktop 1440×900 screenshots per zone","Reduced motion, WebGL-off fallback, keyboard-only pass","Resize/rotate mid-scroll: framing stays correct, no stretch","Console clean; no external requests besides fonts + Three.js CDN","No copied branding/copy/assets; all names and numbers original"].forEach(x=>push(`  □ ${x}`));
 push(``);
 push(`Deliverable: the single index.html only, commented by STEP number`);
 push(`so the owner can rebrand (name, colours, services, prices, phone)`);
 push(`from the token/copy blocks without touching scene code.`);
 return L.join("\n");
}
function buildPromptRaw(t){
 if(t.cat==="Business 3D")return businessPrompt(t)+"\n"+deepBusiness(t);
 if(t.slug==="scroll-3d-house-walkthrough")return housePrompt(t)+"\n"+deepRegular(t);
 const cat=CAT[t.cat]||CAT.Hero, sty=STYLE[t.style]||STYLE.Aurora;
 const head=(HEADS[t.cat]||HEADS.Hero)[t.id%3];
 const L=[],push=(...a)=>a.forEach(x=>L.push(x));
 const base=299+(t.id%5)*100;
 push(`PROMPT — "${t.title}" ${t.cat.toLowerCase()} template (original build)`);
 push(`Style: ${t.style} · Layout: ${t.layout} · Animation: ${t.anim} · Colours: ${t.c1} → ${t.c2}`);
 push(``);
 push(`Build ONE self-contained file: index.html — ${cat[0]}.`);
 push(`Follow every step exactly. All copy, names and numbers below are the`);
 push(`content to use; do not invent testimonials, ratings or claims beyond`);
 push(`what is written here. Original design: no copied branding, text,`);
 push(`images or assets from any existing website or template library.`);
 push(``);
 push(`────────────────────────────────────────`);
 push(`STEP 1 — Tech stack and assets`);
 push(`────────────────────────────────────────`);
 push(`1. Plain HTML + CSS + vanilla JavaScript in the single file. No`);
 push(`   framework, no build step, no external JS libraries.`);
 push(`2. One Google Fonts stylesheet link (with preconnect): ${sty.fonts}.`);
 push(`   font-display: swap so text never blocks on the font.`);
 push(`3. No image files. Visuals are CSS gradients, inline SVG icons`);
 push(`   (stroke style, 1.8px, round caps) and emoji-free icon discs.`);
 push(`   The hero visual is a gradient scene panel, not a photo.`);
 push(`4. Icons needed for this template: check, arrow-right, star, plus,`);
 push(`   menu, close — draw them as small inline SVGs, currentColor.`);
 push(`5. Semantic landmarks: header/nav, main, section with aria-labelledby,`);
 push(`   footer. One h1 only; section headings are h2.`);
 push(`6. Meta: charset, viewport width=device-width initial-scale=1, title`);
 push(`   "${t.title} — ${t.cat}", description under 155 characters,`);
 push(`   Open Graph title/description/type.`);
 push(`7. All interactive state (toggle, accordion, cart, form) is vanilla`);
 push(`   JS at the end of body, wrapped in an IIFE, 'use strict'.`);
 push(`8. Persist only what the spec names (e.g. cart count) in`);
 push(`   localStorage with a namespaced key; wrap in try/catch.`);
 push(``);
 push(`────────────────────────────────────────`);
 push(`STEP 2 — Design tokens (CSS)`);
 push(`────────────────────────────────────────`);
 push(`:root {`);
 push(`  --c1: ${t.c1};            /* template colour 1 */`);
 push(`  --c2: ${t.c2};            /* template colour 2 */`);
 push(`  --grad: linear-gradient(120deg, var(--c1), var(--c2));`);
 push(`  --bg: ${sty.bg};`);
 push(`  --panel: ${sty.panel};`);
 push(`  --ink: ${sty.ink};`);
 push(`  --sub: ${sty.sub};`);
 push(`  --line: ${t.style==="Minimal"?"#e2e2da":"rgba(255,255,255,.14)"};`);
 push(`  --radius: ${sty.radius.split(",")[0]};`);
 push(`  --ease: cubic-bezier(.2,.7,.2,1);`);
 push(`}`);
 push(`- ${sty.note}`);
 push(`- Type scale: h1 clamp(40px,6vw,72px) lh 1.02 ls -0.04em;`);
 push(`  h2 clamp(30px,4vw,44px); body 16px lh 1.6; small 13px;`);
 push(`  eyebrow 12px uppercase ls .14em in var(--c1).`);
 push(`- Buttons: pill, height 48px, padding 0 26px, weight 700; primary`);
 push(`  is ${t.style==="Neon"?"the gradient":"ink on light / white on dark per tokens"}; ghost is transparent with 1px var(--line) border.`);
 push(`- Spacing rhythm: section padding 72px desktop / 44px mobile;`);
 push(`  card padding 24px; grid gutters 24px; max content width 1180px.`);
 push(`- Shadows: one soft elevation only (0 18px 42px rgba(0,0,0,.28));`);
 push(`  borders do most of the separation work.`);
 push(`- Focus-visible: 2px outline var(--c1), offset 3px, on every`);
 push(`  interactive element. Never remove outlines without replacement.`);
 push(``);
 push(`────────────────────────────────────────`);
 push(`STEP 3 — Header / navigation`);
 push(`────────────────────────────────────────`);
 push(`- Sticky top bar, height 68px, backdrop blur 12px over a translucent`);
 push(`  version of --bg, hairline bottom border.`);
 push(`- Left: logo mark (gradient disc with ✦) + wordmark "Your Brand",`);
 push(`  weight 800, letter-spacing -0.03em.`);
 push(`- Centre/right links: Features, Pricing, FAQ (14px, --sub, hover --ink).`);
 push(`- Right: primary pill button "${cat[1]}".`);
 push(`- Under 900px links collapse behind a hamburger that opens a`);
 push(`  full-width dropdown panel; the CTA stays visible. Menu button`);
 push(`  has aria-expanded and closes on Esc / link click.`);
 push(`- ${t.layout==="Sidebar"?"Because this is the Sidebar layout, the header merges into the left rail on desktop (logo top, nav vertical, CTA at rail bottom) and becomes the sticky top bar under 900px.":"Header stays a top bar in this layout at every width."}`);
 push(``);
 push(`────────────────────────────────────────`);
 push(`STEP 4 — Layout and sections (exact content)`);
 push(`────────────────────────────────────────`);
 push(`Layout system — ${t.layout}: ${LAYOUT[t.layout]}`);
 push(`Headline (exact): "${head}" — set the final phrase in the gradient.`);
 push(`Primary CTA label (exact): "${cat[1]}".`);
 push(`Build these blocks in order:`);
 cat[2].forEach((s,i)=>{
  push(`${i+1}. ${s[0]}`);
  push(`   Content: ${s[1]}`);
  push(`   Behaviour: ${s[2]}`);
 });
 if(t.cat==="Pricing")push(`   Price ladder for this variant: Starter ₹0 · Pro ₹${base}/mo · Team ₹${base*2}/mo; yearly = monthly × 0.8, rounded to whole rupees.`);
 push(`- Section background: --bg with the ${t.style} treatment from STEP 2;`);
 push(`  alternate panels use --panel so blocks read as cards, not stripes.`);
 push(`- Every number, name and quote above is final copy. Where a brand`);
 push(`  name is needed use "Your Brand"; where an email is needed use`);
 push(`  hello@example.com. Do not add lorem ipsum anywhere.`);
 push(`- Alt/aria text for every icon-only control; decorative gradients`);
 push(`  aria-hidden.`);
 push(``);
 push(`────────────────────────────────────────`);
 push(`STEP 5 — Animation and interactions`);
 push(`────────────────────────────────────────`);
 push(`- Signature animation — ${t.anim}: ${ANIM[t.anim]}`);
 push(`- Hover: cards translateY(-4px) with border brightening, 300ms`);
 push(`  var(--ease); buttons translateY(-1px); links underline offset.`);
 push(`- Scroll reveal: IntersectionObserver adds .in at 15% visibility;`);
 push(`  .in transitions opacity/transform over .7s with 120ms stagger`);
 push(`  via transition-delay on nth-child. Reveal once, then unobserve.`);
 push(`- Counters (if the section has numbers) animate from 0 to target`);
 push(`  over 900ms ease-out when first visible, formatting ₹ and commas`);
 push(`  with toLocaleString('en-IN').`);
 push(`- Forms: validate on submit and blur; inline error text under the`);
 push(`  field in #f87171; success replaces the form content in place;`);
 push(`  submit button shows a spinner and disables while 'sending' (600ms`);
 push(`  simulated, no network call).`);
 push(`- Keyboard: accordion/tabs use real buttons with aria-expanded /`);
 push(`  aria-selected; Esc closes menus and modals; focus returns to the`);
 push(`  opener after a modal closes.`);
 push(`- prefers-reduced-motion: reduce → all keyframe animation off,`);
 push(`  transitions 0.01ms, marquee static, tilt disabled, counters set`);
 push(`  final values immediately.`);
 push(``);
 push(`────────────────────────────────────────`);
 push(`STEP 6 — Responsive behaviour`);
 push(`────────────────────────────────────────`);
 push(`- Desktop ≥1025px: ${t.layout==="Sidebar"?"240px rail + content, ":""}max-width 1180px centred, 3-column grids,`);
 push(`  section padding 72px, headline at full clamp size.`);
 push(`- Tablet 641–1024px: grids drop to 2 columns, ${t.layout==="Split"?"split columns stay until 900px then stack,":""}padding 56px,`);
 push(`  header links remain, cards keep equal heights per row.`);
 push(`- Mobile ≤640px: single column everywhere, padding 44px 20px,`);
 push(`  headline clamp floor, action buttons full-width stacked with`);
 push(`  12px gap, tap targets minimum 44px, no horizontal scroll.`);
 push(`- Images/visual panels keep aspect-ratio (4:3 cards, 16:10 hero)`);
 push(`  so layout never shifts while gradients paint.`);
 push(`- Test widths: 1440, 1024, 768, 390, 360. At 360px nothing may`);
 push(`  overflow, clip text, or overlap the sticky header.`);
 push(`- Long words and ₹ amounts must wrap or shrink (min-width:0 on`);
 push(`  grid children) instead of forcing overflow.`);
 push(``);
 push(`────────────────────────────────────────`);
 push(`STEP 8 — Accessibility, performance, verification`);
 push(`────────────────────────────────────────`);
 push(`- Contrast: body text on --bg and --panel meets WCAG AA (4.5:1);`);
 push(`  gradient text only for large headline words.`);
 push(`- Landmarks, heading order, labels on every input, autocomplete`);
 push(`  attributes (name/email/current-password as appropriate).`);
 push(`- Colour is never the only signal: ticks, labels and text carry`);
 push(`  meaning alongside accent colour.`);
 push(`- Performance: single file, no webfont beyond the one stylesheet,`);
 push(`  transform/opacity-only animation, will-change used sparingly and`);
 push(`  removed after entrance. Target: instant first paint, CLS ~0.`);
 push(`- No console errors; no external requests besides Google Fonts.`);
 push(`- Verify before delivering:`);
 push(`  □ Headline, CTA and every STEP 4 block present with exact copy`);
 push(`  □ ${t.anim} animation visible and reduced-motion safe`);
 push(`  □ ${t.layout} layout correct at 1440 / 768 / 390`);
 push(`  □ Keyboard-only pass: tab order, focus rings, Esc behaviour`);
 push(`  □ Form/toggle/accordion states: idle, error, success`);
 push(`  □ No lorem ipsum, no invented stats, no copied assets`);
 push(``);
 push(`Deliverable: the single index.html only, ready to open in a browser`);
 push(`or paste into any AI builder. Keep the code commented by STEP number`);
 push(`so the owner can find and edit each part quickly.`);
 return L.join("\n")+"\n"+deepRegular(t);
}
/* ---- Deep bespoke blueprint (server-side only) ---- */
const SECTOR_OBJECTS={
"Beauty":["mirror station with bulb frame","hydraulic styling chair","wash basin with recliner","trolley with colour bowls","hair dryer on wall arm","shelf of labelled bottles","towel warmer cabinet","ring light on tripod","scissor and comb stand","waiting sofa with magazines","reception price arch","steam facial machine"],
"Fitness":["power rack with barbell","adjustable bench","dumbbell rack graded by weight","treadmill with console screen","cable crossover station","kettlebell shelf","yoga mat stack","battle ropes coiled on floor","mirror wall with logo","locker bank with benches","protein counter with shakers","body-composition scale"],
"Health":["consultation desk with monitor","examination couch with paper roll","vitals trolley with BP cuff","wall chart of services","token display board","pharmacy counter with shelves","lab sample fridge","wheelchair by the ramp","hand-sanitiser stand","privacy curtain on rail","weighing scale and stadiometer","waiting chairs with armrests"],
"Food":["counter with display case","menu board with prices","four-top tables with chairs","pendant lamps over tables","kitchen pass window","steam rising from serving bowls","billing counter with QR stand","water station with steel glasses","wall frames of signature dishes","takeaway shelf with bags","ceiling fan / AC unit","hand-wash basin corner"],
"Retail":["gondola shelves with price strips","billing counter with weighing scale","glass display cabinet","stacked crates of stock","hanging sign boards per aisle","freezer / cooler unit","shopping baskets stack","UPI QR stand at till","offer bin with discount tags","storefront shutter half-open","ceiling tube lights","delivery scooter outside"],
"Education":["whiteboard with lesson title","rows of desks and chairs","teacher desk with register","bookshelf with labelled spines","wall clock and timetable","projector screen","notice board with results","water cooler corner","shoe rack at entrance","ceiling fans","student backpack hooks","trophy shelf"],
"Repair":["workbench with anti-static mat","tool pegboard wall","parts organiser drawers","diagnostic monitor","soldering station with lamp","queue of tagged devices","spare-parts shelf","customer counter with job cards","magnifier lamp","cable spools","test bench with power supply","delivery shelf with finished jobs"],
"Home":["tool bag open on floor","ladder against wall","sample board of finishes","measurement tape and level","material sacks stacked","work light on tripod","before/after photo frames","service van outside","protective floor sheets","paint / fitting samples","booking tablet on stand","safety cone pair"],
"Property":["scale model of the building","floor-plan board","key cabinet with tags","site map table","brochure rack","sofa consultation corner","window with skyline view","document desk with stamp","planters at entrance","parking bay markings","lift lobby doors","notice board with listings"],
"Professional":["consultation table with files","bookshelf of reference volumes","framed certificates wall","desk with dual monitors","document scanner","waiting bench","glass cabin partition","clock and calendar board","filing cabinets","name plate on desk","meeting chairs","printer corner"],
"Finance":["consultation desk with calculator","rate chart board","document checklist stand","safe / locker unit","queue token display","brochure wall of plans","computer with dashboard screen","waiting chairs","security camera dome","glass counter","form-filling table","stamp and seal tray"],
"Creative":["camera on tripod","softbox lights on stands","backdrop rolls on wall","prop shelf","editing desk with monitor","sample album table","ring light","lens case open","posing stool","gallery frames wall","colour gel set","client viewing sofa"],
"Events":["stage with backdrop arch","round tables with centrepieces","lighting truss with spots","speaker stacks","welcome sign board","buffet counters","photo booth frame","dance floor tiles","gift / registration desk","flower arrangements","ceiling drapes","confetti cannon pair"],
"Automotive":["vehicle on service ramp","tool trolley with wrenches","tyre stack","oil drum with pump","diagnostic scanner stand","parts shelf with boxes","wash bay with foam cannon","waiting cabin with glass","job-card board","air compressor","battery charger","floor markings and cones"],
"Logistics":["parcel sorting table","stacked cartons with labels","hand trolley / pallet jack","weighing scale platform","racking with pallets","dispatch counter","route map board","barcode scanner stand","loading dock shutter","delivery van outside","tape and label station","queue of parcels by city"],
"Agriculture":["seed / feed sacks stacked","weighing scale","sample trays of produce","irrigation pipes bundle","tool wall (spade, sickle)","notice board with mandi rates","water tank","crate stacks","shade net canopy","tractor / cart outside","soil sample jars","billing counter"],
"Pets":["examination table","grooming tub","cage / kennel row","shelf of pet food bags","leash and collar display","weighing scale for pets","toy basket","wash station with hose","waiting bench with paw prints","vaccination chart board","treat jar counter","play pen corner"],
"Hospitality":["reception desk with bell","key / card rack","luggage trolley","lounge sofas","room door with number plate","bed with folded towels","breakfast buffet counter","lift doors","planters and lamps","tariff board","housekeeping cart","balcony with chairs"],
"Travel":["route map wall","destination poster frames","consultation desk with globe","brochure rack of packages","model aeroplane / train","luggage stack","ticket printer","waiting chairs","clock row of time zones","offer board","computer with booking screen","souvenir shelf"],
"Services":["service counter with bell","job board with tokens","shelf of supplies","work table","waiting bench","price list board","equipment rack","customer chairs","wall clock","notice board","billing terminal","storage cabinets"]};
function sectorObjects(b){
 const key=Object.keys(SECTOR_OBJECTS).find(k=>(b.category+" "+b.name).toLowerCase().includes(k.toLowerCase().split(" ")[0]))||"Services";
 return SECTOR_OBJECTS[key];
}
function hashN(s){let h=0;for(const c of s)h=(h*31+c.charCodeAt(0))>>>0;return h}
function deepBusiness(t){
 const b=t.biz,svc=b.services,L=[],push=(...a)=>a.forEach(x=>L.push(x));
 const money=n=>n>0?"₹"+Number(n).toLocaleString("en-IN"):"Free / on request";
 const objs=sectorObjects(b);
 const zones=[
  ["Street & facade","visitor decides in 3 seconds this is the right place","Come in, we are open"],
  ["Entrance & threshold","door opens, bell/light cue, first price proof visible","Walk-ins welcome"],
  ["Reception & "+b.booking.toLowerCase(),"greeting, token/queue, "+b.customer.toLowerCase()+" check-in","Booked in 30 seconds"],
  [svc[0][0]+" zone","hero service station, staff avatar at work","Our signature: "+svc[0][0]],
  [svc[1][0]+" zone","second station, tools of the trade in motion","Also loved: "+svc[1][0]],
  [svc[2][0]+" / "+svc[3][0]+" gallery","remaining services as lit display stations","More ways we help"],
  ["Offers & proof wall","ratings, reviews, stats, offer banner","Trusted by your neighbours"],
  [b.booking+" desk & checkout","form panel, payment terminal, goodbye confetti","Your slot is waiting"]];
 push(``,`────────────────────────────────────────`,`STEP 13 — Bespoke zone blueprint for ${b.name} (exact)`,`────────────────────────────────────────`);
 push(`World units are metres. Building shell: 12m wide (x -6..6),`);
 push(`18m deep (z -2 street .. 16 back wall), ceiling 3.4m. Zones run`);
 push(`front→back so the camera never turns more than 35° between stops.`);
 zones.forEach((z,i)=>{
  const z0=-2+i*2.25, hue=(hashN(b.slug+z[0])%40)-20;
  push(`Zone ${i} — ${z[0]} (z ${z0.toFixed(2)} .. ${(z0+2.25).toFixed(2)}m):`);
  push(`  Purpose: ${z[1]}.`);
  push(`  Floor: procedural ${i%2?"pale tile":"herringbone plank"} tinted ${t.c1}, repeat ${(2+i%3)}×${(2+(i+1)%3)}, roughness .${55+i*3}.`);
  push(`  Walls: panel texture, seam every 1.2m, zone tint hue-shift ${hue}° from ${t.c2}; skirting 90mm dark.`);
  push(`  Hero object: ${objs[i%objs.length]} centred x=${(i%2?1.8:-1.8).toFixed(1)}, z=${(z0+1.4).toFixed(2)}, facing camera path.`);
  push(`  Supporting props: ${objs[(i+3)%objs.length]}; ${objs[(i+6)%objs.length]}; plant pot at x=${i%2?-4.6:4.6}.`);
  push(`  Exact overlay copy — eyebrow "(0${i}) ${z[0]}", H2 "${z[2]}",`);
  push(`    lead naming ${b.customer.toLowerCase()}, ${svc[i%5][0]} at ${money(svc[i%5][1])}, and one next action.`);
  push(`  Lighting: key PointLight (${i<2?"warm 3200K feel":"neutral 4000K feel"}) at (0,3.0,${(z0+1.1).toFixed(2)}), intensity ${18+i*2}, distance 9, decay 2;`);
  push(`    accent strip emissive ${i%2?t.c2:t.c1} intensity 1.6 along ceiling edge; backdrop tint cross-fades 1.2s.`);
  push(`  Motion: hero object idle loop ${2.4+i*.3}s; particles ${40+i*10} points drifting up 0.05m/s; marker ${i+1} pulses.`);
  push(`  Mobile: text bottom sheet, hero object framed in top 42% via view offset, marker dot only.`);
  push(`  ${b.name} story beat: ${b.customer} arrive for ${svc[i%5][0]} (${money(svc[i%5][1])}), see ${objs[(i+1)%objs.length]},`);
  push(`    and understand "${b.tagline}" without reading a paragraph.`);
  push(`  Staff action: avatar gestures toward ${svc[(i+1)%5][0]} station; ${b.booking} status pill updates.`);
  push(`  Sound-off cue: caption chip "${z[2]}" + price, readable muted on mobile.`);
  push(`  Exit cue: light spill + floor path dashes lead eye to zone ${Math.min(i+1,7)}.`);
 });
 push(``,`────────────────────────────────────────`,`STEP 14 — Object inventory: 68 named objects (build every one)`,`────────────────────────────────────────`);
 push(`Geometry key: RB=RoundedBox, Cyl=Cylinder, Sph=Sphere, Tor=Torus,`);
 push(`Cone, Plane, Capsule. Materials MeshStandardMaterial unless noted;`);
 push(`envMapIntensity .12; castShadow only hero objects, blob shadows else.`);
 const arch=["storefront sign letters","glass frontage + sliding door","pavement + kerb","street lamp","signpost with arrow","parked scooter","planter pair","sky dome","cloud sprites","offer arch banner","ceiling beams","pendant light row","wall panel system","floor slab","rug with logo initial","reception counter","waiting bench","price board","poster frames ×5","wall clock","queue token discs","payment terminal","tablet booking stand","shelf/display units"];
 const all=[];
 svc.forEach((s,i)=>{["station base","hero tool/prop","price placard","staff/customer avatar"].forEach((part,j)=>{
  all.push(`${s[0]} — ${part}`)})});
 objs.forEach(o=>all.push(o)); arch.forEach(o=>all.push(o));
 all.slice(0,68).forEach((name,i)=>{
  const h=hashN(b.slug+name), zone=zones[i%8][0];
  const geo=["RB","Cyl","Sph","Tor","Cone","Plane","Capsule"][h%7];
  const w=(0.3+(h%140)/100).toFixed(2), d=(0.3+((h>>3)%110)/100).toFixed(2), ht=(0.4+((h>>5)%220)/100).toFixed(2);
  const x=(-4.8+((h>>2)%96)/10).toFixed(1), z=(-1+((h>>4)%160)/10).toFixed(1);
  push(`${i+1}. ${name} [${zone}]`);
  push(`   ${b.name} geometry ${geo} size ${w}×${ht}×${d}m at (${x}, ${(ht/2).toFixed(2)}, ${z}), rotationY ${((h%60)-30)}°.`);
  push(`   ${b.name} material: ${i%5===0?"emissive accent "+t.c1:i%5===1?"matte cream, roughness .8":i%5===2?"dark walnut grain texture":i%5===3?"brushed metal, metalness .7 roughness .35":"glass physical, transmission .6"}; canvas label where text appears.`);
  push(`   ${b.name} motion: ${["gentle bob ±0.03m, 3s sine","slow rotateY 12s loop","glow pulse 2.4s","sway ±2° on breeze","highlight sweep when its marker is tapped","static (merged geometry)"][h%6]}; pause off-zone.`);
 });
 push(``,`────────────────────────────────────────`,`STEP 15 — Camera keyframes (scroll % → exact pose)`,`────────────────────────────────────────`);
 push(`p = scrollY / (trackHeight - viewportHeight). Interpolate pos +`);
 push(`lookAt with smoothstep; damp factor 0.06/frame at 60fps, scaled by`);
 push(`dt so 30/120Hz feel identical. Head-bob amplitude 0.015m, 1.6Hz,`);
 push(`only while |dp/dt| > 0.0005. FOV below is vertical, desktop 16:9.`);
 for(let i=0;i<=16;i++){
  const p=i/16, zone=zones[Math.min(7,Math.floor(p*8))][0];
  const cx=(Math.sin(p*Math.PI*2.2)*1.6).toFixed(2), cy=(1.55+Math.sin(p*Math.PI)*0.25).toFixed(2), cz=(-7+p*20).toFixed(2);
  const lx=(Math.sin(p*Math.PI*2.2+0.7)*2.2).toFixed(2), lz=(-2+p*20+3).toFixed(2);
  push(`K${i} p=${p.toFixed(4)} (${Math.round(p*100)}%) — ${zone}:`);
  push(`   camera (${cx}, ${cy}, ${cz}) lookAt (${lx}, 1.35, ${lz}) fov ${i===0?46:i===16?38:40+(i%3)}°.`);
  push(`   Visible section: ${p<0.08?"HERO":p>0.92?"BOOKING":"zone "+Math.min(7,Math.floor(p*8))}; dock active index ${Math.min(7,Math.floor(p*8))}; rail fill ${(p*100).toFixed(0)}%.`);
  push(`   Door/marker state: ${p<0.12?"door closed→opening":p>0.85?"booking markers + form visible":"zone markers visible, form hidden"}.`);
  push(`   Collision guard: keep camera x within ±3.2, z path clear of hero objects listed in STEP 14.`);
 }
 push(``,`────────────────────────────────────────`,`STEP 16 — Procedural textures (canvas, exact recipes)`,`────────────────────────────────────────`);
 const tex=[["floor planks/tiles","1024²","bands + grain strokes + 40k noise dots"],["wall panels","512²","seam + highlight + 9k noise"],["price board","1024×640","five services + prices, mono, accent header"],["service posters ×5","512×640 each","icon shape + name + price, one per service"],["review cards","512×320","stars, quote, first name"],["rug","1024×680","border bands, medallion, corner roundels"],["sky","1024×512","gradient, sun/moon, clouds, stars if dusk"],["tablet screen","512×640","booking slots grid, today highlighted"],["terminal screen","256×320","QR pattern → green tick states"],["clock face","256²","ticks + numerals, hands are geometry"],["offer banner","1024×256","bold offer text, accent ground"],["sign letters","1024×256","business name, raised-look shading"],["floor path dashes","256²","accent dashes, alpha fade"],["avatar clothing","256²","two-tone staff/customer colours"],["window decals","512²","hours + services, transparent"],["proof wall stats","1024×512","rating, counts, badges"]];
 tex.forEach((x,i)=>{
  push(`Texture ${i+1} ${x[0]} — canvas ${x[1]}:`);
  push(`   Draw for ${b.name}: ${x[2]}; seeded PRNG seed ${t.id*10+i}; fonts loaded first (2.5s cap).`);
  push(`   ${b.name} colour: base cream/ink with ${t.c1} accents and ${t.c2} secondary; text contrast ≥4.5:1 at final size.`);
  push(`   ${b.name} texture setup: CanvasTexture, colorSpace SRGB, anisotropy 8, generateMipmaps true, repeat only if tiling.`);
  push(`   ${b.name} fallback: if canvas 2D fails, flat material colour ${t.c1} — scene must still read.`);
 });
 push(``,`────────────────────────────────────────`,`STEP 17 — Markers, form, dock (exact data)`,`────────────────────────────────────────`);
 svc.forEach((s,i)=>{
  push(`Marker ${i+1}: "${s[0]} — ${money(s[1])}" anchor (${(-3+i*1.5).toFixed(1)}, ${(1.1+i*.18).toFixed(2)}, ${(2+i*2.4).toFixed(1)}), zone ${3+Math.min(i,4)}, tap → scroll p=${(0.34+i*0.11).toFixed(2)} + object glow 1.8s.`);
 });
 push(`Marker 6: "Book in 30 seconds" anchor (2.6, 1.25, 14.6), tap → p=1, focus name field.`);
 push(`Marker 7: "UPI & cards accepted" anchor (3.4, 1.05, 15.2), tap → payment row highlight.`);
 push(`Marker 8: "Open today 9 AM–9 PM" anchor (-3.8, 2.2, 0.4), hero/entrance only.`);
 push(`Safe area: desktop x>40% width, x<width-260, y 80..height-110;`);
 push(`mobile y<40% height, dots only. Hide if projected z≥1 or zone inactive.`);
 const fields=[["Your name","text","name","e.g. Priya Sharma","required, min 2 chars"],["Phone (WhatsApp)","tel","tel","10-digit mobile","required, /^[6-9]\\d{9}$/ after stripping +91"],["Service","chips","—",svc.map(s=>s[0]).join(" / "),"exactly one selected, first preselected"],["Preferred day","date","—","today .. +30 days","not in the past"],["Preferred time","select","—","9 AM .. 8 PM hourly","disable past slots today"],["Notes (optional)","textarea","—","Anything we should know?","max 240 chars, counter shown"],["Submit","button","—","Confirm booking →","spinner 600ms, then success token"],["Success","panel","—","✓ Booked — token #A-1042","confetti burst, WhatsApp deep-link button, restore 4s"]];
 fields.forEach((f,i)=>{
  push(`Form field ${i+1} ${f[0]}: type ${f[1]}, autocomplete ${f[2]}, placeholder/options "${f[3]}".`);
  push(`   Validation: ${f[4]}; error text inline #f87171, aria-describedby, never alert().`);
 });
 push(`Dock buttons: ${zones.map((z,i)=>"0"+i+" "+z[0].split(" ")[0]).join(" · ")}; click scrolls to p=${zones.map((z,i)=>(i/7).toFixed(2)).join(", ")} smooth.`);
 push(`Rail: 8 bars, fill = clamp((p - zoneStart + .04)/zoneSpan) per zone, colour rotates ${t.c1}→${t.c2}.`);
 push(``,`────────────────────────────────────────`,`STEP 18 — Responsive camera math + fallbacks`,`────────────────────────────────────────`);
 [[1440,900],[1024,768],[768,1024],[540,1170],[390,844],[360,740]].forEach(([w,h])=>{
  const a=w/h, fov=Math.min(85,Math.round(2*Math.atan(Math.tan(20*Math.PI/180)*Math.max(1,1.455/a))*180/Math.PI));
  push(`Viewport ${w}×${h} aspect ${a.toFixed(2)}: fov ${fov}°, ${a<1?"portrait viewOffset height×1.45, y offset height×.45, subject top 42%":"no viewOffset, text left 470px"}, dock ${w<=900?"numbers only":"labelled"}, markers ${w<=900?"dots":"labelled"}.`);
 });
 push(`FOV rule: tan(fov/2)=tan(keyframeFov/2)×max(1,1.455/aspect), cap 85°.`);
 push(`Sky cover-fit: aspect>1 repeat(1,1/aspect) offsetY (1-1/aspect)/2;`);
 push(`else repeat(aspect,1) offsetX (1-aspect)/2. Recompute on resize (debounce 120ms).`);
 push(`Pixel ratio min(dpr,1.5); if fps<30 for 3s: bloom off, particles`);
 push(`halved, pixelRatio 1.25; if still <24: static poster + stacked page.`);
 push(`No WebGL/context lost: gradient hero + all copy/prices/form stacked,`);
 push(`same order as zones. Reduced motion: jump between keyframes, no idle`);
 push(`motion/confetti. Save-data: poster image (canvas snapshot) + stacked.`);
 push(`Touch: native scroll only, no scroll-jacking; tap targets ≥44px.`);
 push(``,`────────────────────────────────────────`,`STEP 19 — Verification (all must pass)`,`────────────────────────────────────────`);
 const checks=["scroll 0→100% slowly: no wall/furniture clipping at any K pose","scroll fast fling: damping settles, no overshoot past back wall","each zone section/dock/rail/markers agree at p midpoints","prices identical on board, markers, chips, copy: "+svc.map(s=>s[0]+" "+money(s[1])).join("; "),"door opens p .08–.14 and closes on scroll back","form: empty submit errors, bad phone error, valid success token","confetti fires once on success, not on re-render","marker tap scrolls + glows correct object","keyboard: dock, markers, form fully operable, focus visible","screen reader: inactive sections aria-hidden + inert","390×844: text sheet never covers hero object centre","360×740: no horizontal scroll, dock fits","1440×900: text column + scene balanced, markers in safe area","resize/rotate mid-scroll keeps p and framing","reduced motion: static composed scenes, form works","WebGL off: stacked fallback complete with prices + form","save-data: poster + stacked, no Three.js download","fps ≥50 desktop, ≥30 mid Android; bloom auto-off path tested","console clean; network only fonts + Three.js CDN","textures: no blurry text at final size, fonts loaded before draw","colours: AA contrast for all overlay copy over backdrop","no copied branding/copy/assets; names/prices are the owner's to edit","single index.html, commented by STEP, tokens at top for rebrand","owner edit test: change name/colour/price in tokens only, scene updates"];
 checks.forEach(c=>push(`  □ ${c}`));
 push(``,`End of bespoke blueprint for ${b.name}. Build exactly this;`);
 push(`where a value is given, use it — do not substitute generic filler.`);
 return L.join("\n");
}
function deepRegular(t){
 const cat=CAT[t.cat]||CAT.Hero,L=[],push=(...a)=>a.forEach(x=>L.push(x));
 const head=(HEADS[t.cat]||HEADS.Hero)[t.id%3];
 push(``,`────────────────────────────────────────`,`STEP 9 — Component inventory (build every piece)`,`────────────────────────────────────────`);
 push(`Canvas/coordinate system: design at 1440×900, content max 1180px,`);
 push(`12-col grid, 24px gutters, section padding 72px. ${t.layout} layout,`);
 push(`${t.style} style (${t.c1} → ${t.c2}), ${t.anim} signature motion.`);
 const comps=[];
 cat[2].forEach(s=>{comps.push(s[0]+" — container");comps.push(s[0]+" — text stack");comps.push(s[0]+" — action/visual")});
 ["sticky header","logo mark","nav links","primary CTA","ghost CTA","eyebrow badge","headline","subcopy","trust row","visual panel","floating chip A","floating chip B","card shell","icon disc","price/number block","tick list","form field","error text","success panel","footer bar","scroll cue","focus ring","skeleton state","empty state"].forEach(c=>comps.push(c));
 comps.slice(0,42).forEach((c,i)=>{
  const h=hashN(t.slug+c);
  push(`${i+1}. ${c}:`);
  push(`   Size/position: ${["full content width","span 6 cols","span 4 cols","span 3 cols","auto, min 44px tall"][h%5]}, radius ${[12,16,18,24,999][h%5]}px, padding ${[12,16,20,24][h%4]}px.`);
  push(`   Style: ${t.style} tokens; ${i%4===0?"gradient "+t.c1+"→"+t.c2:i%4===1?"panel surface, hairline border":i%4===2?"ink text on bg, accent detail":"accent-tinted wash"}; shadow only on raised cards.`);
  push(`   Motion/state: ${t.anim} entrance stagger ${(i%6)*90}ms; hover lift 2–4px where clickable; focus-visible ring; reduced-motion static.`);
 });
 push(``,`────────────────────────────────────────`,`STEP 10 — Exact layout grid per breakpoint`,`────────────────────────────────────────`);
 [[1440,"12 cols, headline 72px, cards 3-across, visual right/centre per "+t.layout],[1180,"content max reached, side padding 48px, cards 3-across"],[1024,"8 cols, padding 40px, cards 2–3 across, headline 54px"],[768,"6 cols, padding 28px, cards 2-across, nav condensed"],[540,"4 cols, padding 20px, single column cards, CTA full-width"],[390,"4 cols, padding 18px, headline 38px, tap targets ≥44px"],[360,"padding 16px, no overflow, long words wrap, prices shrink"]].forEach(([w,note])=>{
  push(`Width ${w}px: ${note}.`);
  push(`   Header ${w<=900?"hamburger + CTA visible":"full nav"}; grid gap ${w<=640?16:24}px; section padding ${w<=640?44:w<=1024?56:72}px.`);
  push(`   Visual aspect ${w<=640?"4:3":"16:10"} preserved; text max ${w<=640?"100%":"560px"}; buttons ${w<=640?"stacked full-width":"inline row"}.`);
 });
 push(``,`────────────────────────────────────────`,`STEP 11 — Animation timeline (${t.anim}, exact)`,`────────────────────────────────────────`);
 for(let i=0;i<12;i++){
  push(`t=${(i*0.18).toFixed(2)}s: ${["eyebrow fades in","headline line 1 rises 18px","headline line 2 (gradient) rises","subcopy fades","CTA row pops scale .96→1","visual panel reveals clip-path","floating chip A drifts in","floating chip B drifts in","first card staggers up","remaining cards stagger 90ms","trust row fades","scroll cue starts loop"][i]}; easing cubic-bezier(.2,.7,.2,1), transform/opacity only.`);
 }
 push(`Signature ${t.anim}: ${ANIM[t.anim]}`);
 push(`Scroll reveal threshold 15%, once only, unobserve after .in.`);
 push(`Parallax: pointer ±3° on visual (desktop), lerp .08, off on touch.`);
 push(`Pause all loops off-screen (IntersectionObserver) and tab hidden.`);
 push(`Reduced motion: final states immediately, no loops, no parallax.`);
 push(``,`────────────────────────────────────────`,`STEP 12 — States, copy deck, edge cases`,`────────────────────────────────────────`);
 push(`Headline exact: "${head}". Primary CTA exact: "${cat[1]}".`);
 cat[2].forEach((s,i)=>{
  push(`Block ${i+1} ${s[0]} — copy: ${s[1]}`);
  push(`   Behaviour: ${s[2]} States: idle / hover / focus / active / disabled where relevant.`);
 });
 ["loading skeleton (shimmer, aria-busy)","empty state with next action","error state inline, retry button","success state replaces form","offline: cached copy still readable","long name/price overflow wraps, never clips","₹ formatting en-IN with commas","keyboard-only full pass, Esc closes overlays","screen-reader order = visual order","contrast AA on bg, panel and gradient (large text only)"].forEach((x,i)=>{
  push(`Edge ${i+1}: ${x}.`);
 });
 push(``,`────────────────────────────────────────`,`STEP 13 — Verification (all must pass)`,`────────────────────────────────────────`);
 ["1440/1024/768/540/390/360 screenshots, no overlap or clipping","headline + CTA exact copy, gradient final phrase","every STEP 4 block present in order","animation visible, pauses off-screen, reduced-motion safe","hover/focus/active states on every interactive element","form/toggle/accordion idle-error-success states","counters format ₹ en-IN and land on exact values","no lorem ipsum, no invented stats/testimonials","console clean, only Google Fonts external request","single index.html commented by STEP, tokens editable at top"].forEach(c=>push(`  □ ${c}`));
 push(``,`End of deep blueprint for "${t.title}". Use given values exactly.`);
 return L.join("\n");
}

/* Canonical STEP order matching the reference structure (original content):
   1 tech · 2 tokens · 3 header · 4 backdrop · 5 text system · 6 exact
   content · 7 markers · 8 form · 9 dock/rail · 10 responsive ·
   11 renderer/lighting · 12 textures · 13 objects/camera · 14+ extras */
function canonicalizePrompt(t,raw){
 const sep="────────────────────────────────────────";
 const lines=raw.split("\n");
 const blocks=[];let pre=[],cur=null;
 for(let i=0;i<lines.length;i++){
  if(lines[i]===sep&&/^STEP \d+ — /.test(lines[i+1]||"")){
   cur={title:lines[i+1].replace(/^STEP \d+ — /,""),body:[]};blocks.push(cur);i+=2;continue;}
  if(cur)cur.body.push(lines[i]);else pre.push(lines[i]);
 }
 const slotOf=title=>{
  const x=title.toLowerCase();
  if(/tech stack/.test(x))return 1;
  if(/design tokens/.test(x))return 2;
  if(/header/.test(x))return 3;
  if(/backdrop/.test(x))return 4;
  if(/text system/.test(x))return 5;
  if(/markers|hotspot/.test(x)&&!/form|dock/.test(x))return 7;
  if(/form panel|brief form|booking form/.test(x))return 8;
  if(/dock|progress rail/.test(x))return 9;
  if(/responsive|camera math|layout grid/.test(x))return 10;
  if(/renderer|lighting|post-processing/.test(x))return 11;
  if(/textures/.test(x))return 12;
  if(/scene|camera|object|zone blueprint|animation timeline|3d/.test(x))return 13;
  if(/sections|exact copy|layout and sections|content/.test(x))return 6;
  return 99;
 };
 const slots={};const extras=[];
 blocks.forEach(b=>{let n=slotOf(b.title);
  if(n===99){extras.push(b);return}
  (slots[n]=slots[n]||[]).push(b);});
 const biz=t.biz, svc=biz?biz.services:[];
 const money=n=>n>0?"₹"+Number(n).toLocaleString("en-IN"):"Free / on request";
 const name=biz?biz.name:t.title;
 const inject={
 4:[`- #col: fixed left 0 top 0 bottom 0, width min(760px,100vw), z-index 8,`,
    `  pointer-events none, background rgb(var(--bg-rgb)) cross-fading 1.2s.`,
    `- Mask: linear-gradient(90deg,#000 0%,rgba(0,0,0,.86) 40%,`,
    `  rgba(0,0,0,.4) 70%,transparent 100%) (+ -webkit- prefix).`,
    `- Opacity 0 → .on opacity 1, transition .9s cubic-bezier(.2,.7,.2,1).`,
    `- Per-section backdrop triplets (derive from ${t.c1} → ${t.c2}, darken`,
    `  to 12–22% lightness): hero, then one per section/zone, listed as`,
    `  --bg-rgb values in code so copy contrast stays ≥4.5:1.`,
    `- Mobile ≤900px: #col becomes bottom sheet, height 72vh, mask`,
    `  linear-gradient(0deg,#000 0%,rgba(0,0,0,.85) 55%,transparent 100%);`,
    `  contact state .full height 100vh with top+bottom darkening.`],
 5:[`- .hero/.sec: fixed, left 56px, top 50%, z-index 10; .sec width`,
    `  min(470px,calc(100vw - 112px)), .hero min(620px,calc(100vw - 112px)).`,
    `- Hidden: opacity 0, translateY(calc(-50% + 24px)), pointer-events`,
    `  none. Visible .on: opacity 1, translateY(-50%), pointer-events auto.`,
    `  Transition opacity .8s / transform .9s cubic-bezier(.2,.7,.2,1).`,
    `- Per-section tokens --c (accent), --ink (heading), --sub (secondary):`,
    `  hero --c ${t.c1}; rotate toward ${t.c2} per section; --ink near-white`,
    `  on dark zones / near-black on light; --sub = --ink at 78–82% alpha.`,
    `- Eyebrow .eb: mono 11.5px, letter-spacing .16em, uppercase, var(--c).`,
    `- H1 clamp(46px,4.5vw,82px) lh .98 ls -.05em weight 500; H2`,
    `  clamp(42px,3.7vw,66px) lh .98 ls -.048em; <em> serif italic var(--c).`,
    `- .lead 18px lh 1.5 var(--sub) max-width 400px. .acts flex gap 22px`,
    `  margin-top 30px. .btn height 46px padding 0 20px radius 999px`,
    `  background var(--c), ink text, 15px/500, hover translateY(-1px).`,
    `- .facts: 3 columns gap 18px, border-top 1px rgba(255,255,255,.18),`,
    `  number 46px/500 ls -.05em, caption 13px var(--sub).`,
    `- .list/.item rows: grid 34px|1fr|auto, min-height 48px, hairline`,
    `  borders, hover padding-left 8px + soft gradient wash.`,
    `- .badges: pill spans height 34px, 6px accent dot ::before.`],
 7:biz?svc.map((sv,i)=>`- Marker ${i+1}: "${sv[0]} — ${money(sv[1])}" at the ${sv[0]} station;`)
    .concat([`- Marker ${svc.length+1}: "Book in 30 seconds" at the booking desk.`,
    `- Dot 26×26px circle, background var(--c), mono 11px ink number,`,
    `  ring ::after inset -6px, animation ring 2.4s ease-out infinite`,
    `  (scale .8 opacity .9 → scale 1.9 opacity 0). Label pill: padding`,
    `  7px 11px radius 999px rgba(16,11,40,.78) blur 8px, 13px nowrap.`,
    `- Show only in section range [start+.01, end-.012], projected z<1,`,
    `  safe area desktop x>40% width, x<width-260, y 80..height-110;`,
    `  mobile dots only, y<40% height. Tap scrolls to its section + glows.`])
   :[`- Numbered hotspot markers project from scene/section anchor points:`,
    `  26×26px accent dot, mono 11px number, expanding ring 2.4s, label`,
    `  pill rgba(16,11,40,.78) blur 8px padding 7px 11px radius 999px.`,
    `- One marker per STEP 6 block (label = block name + key value).`,
    `- Show only while its section is active and inside the safe area:`,
    `  desktop x>40% width, x<width-260, y 80..height-110; mobile dots`,
    `  only, y<40% height. Tap scrolls to the block and highlights it.`],
 8:[`- .panel: fixed z-index 12 radius 18px background rgba(22,14,50,.62)`,
    `  border 1px rgba(255,255,255,.16) backdrop blur(18px) saturate(1.3);`,
    `  hidden opacity 0 translateY(16px); .on opacity 1 transform none;`,
    `  transition .8s cubic-bezier(.2,.7,.2,1).`,
    `- Form panel: right 48px bottom 108px width 360px padding 22px 20px`,
    `  18px; visible when scroll progress p>.84 (or contact in view).`,
    `- Title mono 10.5px ls .16em accent. Labels mono 10px ls .12em`,
    `  uppercase. Inputs: transparent, bottom border 1px`,
    `  rgba(255,255,255,.22), padding 9px 0 10px, 16px, focus border .6.`,
    biz?`- Fields: name, phone (WhatsApp, 10-digit), service chips (${svc.map(x=>x[0]).join(" / ")}), day, time, notes.`
       :`- Fields: name, choice chips (multi-select pills height 32px),`,
    `  message. Chips .on fill accent, ink text.`,
    `- Send button: full width height 48px radius 12px accent background,`,
    `  label left + "→" right, hover brightness(1.08). Submit is`,
    `  client-only: preventDefault, success state "Thanks, {first name} —`,
    `  brief drafted" + "✓" for 3200ms, then restore. Validate inline.`],
 9:[`- Dock: fixed left 50% bottom 20px translateX(-50%) z-index 30, flex`,
    `  gap 4px padding 6px radius 16px rgba(20,14,46,.62) border 1px`,
    `  rgba(255,255,255,.14) backdrop blur 16px. Buttons height 40px`,
    `  padding 0 14px radius 11px, mono number + label, each with its own`,
    `  --c; active .on fills var(--c) with ink text.`,
    `- Progress rail: fixed right 30px, vertically centred, column gap`,
    `  10px, bars 3×26px radius 3px rgba(255,255,255,.2), fill from top`,
    `  in section colour, height clamp((p-start+.04)/(end-start),0,1).`,
    `- Active rule by scroll progress p with explicit thresholds per`,
    `  section; nav clicks smooth-scrollTo fraction of max scroll`,
    `  (logo 0, sections evenly spaced, contact/CTA 1).`,
    `- Mobile: rail hidden, dock numbers only, labels hidden.`],
 11:[`- Renderer: WebGLRenderer antialias true, powerPreference`,
    `  'high-performance', pixelRatio min(devicePixelRatio,1.5),`,
    `  outputColorSpace SRGB, ACESFilmicToneMapping exposure 1.15–1.2.`,
    `- Shadows PCFSoft, autoUpdate false, needsUpdate once on first frame`,
    `  (static scene). Fog FogExp2(scene dusk colour, .0125).`,
    `- Camera PerspectiveCamera fov 40 start, near .05, far 600.`,
    `- Environment PMREM RoomEnvironment, envMapIntensity .12 on every`,
    `  MeshStandardMaterial so practical lights dominate.`,
    `- Lighting: one cool directional key with shadows, warm point light`,
    `  per zone/room (intensity/distance/decay specified in STEP 13),`,
    `  emissive accents ${t.c1}/${t.c2} for signs, lamps, screens.`,
    `- Post: EffectComposer HalfFloat render target samples 4 →`,
    `  RenderPass → UnrealBloomPass(strength .5, radius .5, threshold`,
    `  1.05) → OutputPass. Composer pixel ratio = renderer pixel ratio.`,
    `- Non-WebGL templates: same lighting feel via layered gradients,`,
    `  glass panels and contact shadows; never a flat blank panel.`],
 12:[`- Helper ctex(w,h,draw,repeat): canvas → CanvasTexture, SRGB,`,
    `  anisotropy 8, optional RepeatWrapping. Helper noise(n,alpha,`,
    `  colours): n 1px dots (10% 2px) at alpha×rnd(). Seeded PRNG only.`,
    `- Wait for fonts before drawing text textures (max 2.5s).`,
    `- Floor: chevron/herringbone or tile canvas 1024², plank/tile hues`,
    `  derived from ${t.c1}, gap stroke 2px, noise 40000 at .12, repeat 2×2`,
    `  per 6m room. Wall panels 256², seam every 1.2m (world-size UVs`,
    `  u=metres/1.2, v=metres/1.5), tinted per zone by material colour.`,
    `- Rug 1024×680: framed bands, border squares, field diamonds,`,
    `  central medallion, corner roundels, noise 70000 at .2.`,
    `- Signs/posters/price boards/screens/clock: canvas textures with`,
    `  exact STEP 6 copy and prices, text contrast ≥4.5:1 at final size.`,
    `- Sky backdrop canvas: gradient + sun/moon + clouds, cover-fitted`,
    `  (see STEP 10). No external image files anywhere.`]
 };
 const titles={1:"Tech stack and assets",2:"Design tokens (CSS) — global",
  3:"Header (fixed, all sections)",4:"Left text backdrop (#col)",
  5:"Section text system (shared styles)",6:"Section content (exact copy)",
  7:"3D scene markers (numbered hotspots)",8:"Form panel (contact / booking)",
  9:"Bottom dock + right progress rail",
  10:"Responsive: desktop, tablet, mobile",
  11:"Renderer, lighting model, post-processing",
  12:"Procedural canvas textures (exact)",
  13:"Objects, zones and camera path (exact values)"};
 const fixRefs=x=>x.replace(/STEP 4 blocks?/g,"STEP 6 blocks")
   .replace(/STEP 14/g,"STEP 13").replace(/STEP 6 table/g,"STEP 13 table")
   .replace(/STEP 13 — Bespoke/g,"Bespoke");
 const out=[...pre];
 for(let n=1;n<=13;n++){
  out.push(sep,`STEP ${n} — ${titles[n]}`,sep);
  if(inject[n])out.push(...inject[n],``);
  (slots[n]||[]).forEach(b=>{out.push(...b.body.map(fixRefs));});
  if(!slots[n]&&!inject[n])out.push(`- Build this layer exactly as specified for ${name}; values in STEP 2/6 govern.`,``);
 }
 extras.forEach((b,i)=>{
  out.push(sep,`STEP ${14+i} — ${b.title}`,sep,...b.body.map(fixRefs));
 });
 return out.join("\n").replace(/\n{4,}/g,"\n\n\n");
}
function buildPrompt(t){return canonicalizePrompt(t,buildPromptRaw(t));}

function previewPrompt(t){
 const full=buildPrompt(t),lines=full.split("\n");
 /* deterministic structured preview: first 2 content lines per STEP */
 const res=[lines[0],lines[1],"",lines[3],lines[4],lines[5],""];
 let cur=null,count=0;
 for(const l of lines){
  if(/^STEP \d/.test(l)){cur=l;count=0;res.push("────────────────────────────────────────",l,"────────────────────────────────────────");continue;}
  if(cur&&l.trim()&&count<2){res.push(l);count++;}
  else if(cur&&count===2){res.push("   … full detail unlocks with Premium ₹100 …");count=3;}
 }
 res.push("","────────────────────────────────────────",
  `Full prompt: ${lines.length} lines · ${full.length.toLocaleString("en-IN")} characters.`,
  "Unlock Premium (₹100 one-time) to view, copy and download the complete prompt for this and every premium template.");
 return res.join("\n");
}
export {buildPrompt,previewPrompt};

export function buildTemplateHTML(t){
 return `<!DOCTYPE html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${t.title}</title><style>body{margin:0;font-family:system-ui;background:#070707;color:#fff}.hero{min-height:92vh;display:grid;place-items:center;text-align:center;padding:40px;background:radial-gradient(circle at 20% 20%,${t.c1}66,transparent 45%),radial-gradient(circle at 80% 80%,${t.c2}66,transparent 45%),#070707}h1{font-size:clamp(40px,8vw,84px);letter-spacing:-.04em;line-height:1.02;max-width:900px}p{color:#a3a3a3;max-width:620px;margin:20px auto;line-height:1.6}a{display:inline-block;background:#fff;color:#000;padding:14px 28px;border-radius:999px;text-decoration:none;font-weight:700}.card{animation:up .8s both}@keyframes up{from{opacity:0;transform:translateY(24px)}}</style></head><body><section class="hero"><div class="card"><small>${t.cat.toUpperCase()} · ${t.style.toUpperCase()}</small><h1>Your headline here.</h1><p>${t.desc} Replace this text with your product story.</p><a href="#">Get started</a></div></section></body></html>`;
}
