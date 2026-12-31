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
function buildPrompt(t){
 if(t.cat==="Business 3D")return businessPrompt(t);
 if(t.slug==="scroll-3d-house-walkthrough")return housePrompt(t);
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
 return L.join("\n");
}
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
