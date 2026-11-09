# Moments Freeze — Project Rules & Guidelines

## 1. Project Overview
- **Name**: Moments Freeze — Digital Marketing Agency website (client-facing, premium luxury look).
- **Tagline**: "Freeze your golden moments".
- **Assets**: Use placeholder images and dummy text until real client assets are provided.

---

## 2. Technology Stack
- **Frontend**: Angular (latest stable 19+), standalone components, SCSS, zero third-party UI libraries.
- **Backend**: ASP.NET Core Web API on .NET 10, Entity Framework Core.
- **Database**: SQL Server.
- **Libraries**: No extra libraries without explicit approval; rely on native browser APIs (e.g. `IntersectionObserver`).

---

## 3. Design System & Typography
- **Color Palette**:
  - Main background: Warm luxury alabaster canvas (`#FAF9F6`)
  - Headings: Solid near-black (`#171717`)
  - Normal text: Charcoal body (`#444444`)
  - Highlighted words & accents: Rich champagne gold (`#C5A15A`)
  - Buttons: Solid near-black luxury buttons (`#171717`) transitioning to gold (`#C5A15A`) on hover
  - Cards: Crisp elevated pure white (`#FFFFFF`) with refined borders (`#D6D0C5`)
  - Alternate sections: Warm stone / champagne (`#EAE5DC`)
  - Form fields: Clean pure white (`#FFFFFF`) with warm sand borders (`#D6D0C5`) and gold focus rings (`#C5A15A`)
- **Typography**:
  - Headings: **Playfair Display** (high-contrast luxury serif)
  - Body Text & UI: **Inter** (clean, readable sans-serif)
- **Aesthetic**: Premium boutique creative agency look with generous whitespace, clear hierarchy, refined imagery, and fluid motion.
- **Responsiveness**: Fully responsive across desktop, tablet, and mobile devices.
- **Architecture**: Reusable components, CSS variables for colors, fonts, spacing, animation durations, and easing curves.
- **Spacing System**: Streamlined luxury proportions (`4.25rem` desktop, `3.25rem` mobile section padding) preventing empty gaps while maintaining boutique elegance.
- **Form Readability**: High-contrast `#171717` typography with clean `#FFFFFF` surfaces, warm gold focus borders (`#B89552`), and WebKit autofill text overrides for crystal-clear input readability and seamless editing.

---

## 4. Public Website Structure
The public website combines a continuous single-page home overview with dedicated deep-dive pillar pages:

### Main Home Sections (Strict Order)
1. **Home (`#home`)**: Hero section with sliding headline, value proposition, consultation CTA, Digital Marketing & growth performance showcase, and an authentic atmospheric Behind-The-Scenes (BTS) Cafe Food & Reel shoot backdrop with enhanced 0.62 visibility, warm gold duotone grading, gentle Ken Burns float, and 9:16 social reel framing overlay.
2. **Portfolio (`#portfolio`)**: Unified showcase merging creative capabilities with real-world case studies:
   - **Horizontal Carousel on Mobile**: Touch-friendly swipeable carousel (cards slide from right and left with peek, gold dots, and arrows).
   - **Clickable Cards**: Entire card, image, and title navigate directly to the dedicated pillar page.
   - **Three Creative Pillars**:
     - *Digital Marketing* (with client milestone: Lumina Dining +240% footfall)
     - *Short Films* (with client milestone: Velour Hotel 480K views)
     - *Photoshoot* (with client milestone: Maison Gourmet 180+ assets)
   - **Curated Case Studies Gallery**: Industry filter tabs (All, Hospitality, Real Estate, Retail, Healthcare, Education) with full-screen lightbox modal.
3. **Client Feedback (`#feedback`)**: Interactive review & feedback submission form with 5-star rating selector.
4. **Contact (`#contact`)**: Free growth consultation form with business intake and budget selection.

---

## 5. Dedicated Pillar Pages (`/services/:slug`)
Clicking any creative pillar from the home showcase opens a dedicated, elaborate page detailing the offering and concrete client results, each featuring a tailored, transparent thematic backdrop (Digital Marketing analytics, 4K filmmaking cinema rig, or commercial studio photography):

1. **Digital Marketing (`/services/digital-marketing`)**:
   - Detailed breakdown of all **6 Core Sub-Services**:
     1. Local SEO & Google Business Profile Optimization
     2. High-ROI Paid Advertising (Google & Meta Ads)
     3. Social Media Growth & Viral Content Loops
     4. Cinematic Content Marketing & Scriptwriting
     5. Conversion-Focused Email Marketing & Retention
     6. Brand Strategy, Identity & Conversion Websites
   - **"Our Works" Action**: Direct same-page smooth scroll to the client results showcase (`#what-we-did`).
   - **"What We Did For Our Clients"**: Featured case studies with verifiable metrics (e.g. Lumina Dining +240% footfall, Haven Estates $14.2M sales, Aurora Handcrafted 4.8x ROAS).
   - **Client Reviews & Endorsements (`#client-reviews`)**: Verified 5-star testimonials with quotes, avatars, client details, and link to share feedback.
   - Dedicated consultation booking action.

2. **Short Films (`/services/short-films`)**:
   - 4K cinema gear (RED, Sony FX, anamorphic glass, aerial drones, 60 FPS).
   - **4-Stage Cinema Production Roadmap**:
     - Stage 01: Pre-Production & Storyboarding
     - Stage 02: 4K Cinema Shoot On-Location
     - Stage 03: DaVinci Grading & Foley Sound Design
     - Stage 04: Omnichannel Master Delivery (16:9 Cinema & 9:16 Social Cuts)
   - **"What We Did For Our Clients"**: Film showcases (Velour Boutique Hotel, Artisan Chronometry, Verdant Living Estates).
   - Dedicated cinema booking action.

3. **Photoshoot (`/services/photoshoot`)**:
   - **4 Specialized Commercial Photography Packages**:
     - Commercial Product & Food Still Life
     - Architectural & Interior Design Spaces
     - Executive Leadership & Founder Portraits
     - Editorial Lifestyle & Brand Atmosphere
   - **"What We Did For Our Clients"**: Lookbooks and client galleries (Maison Gourmet Patisserie, Glass Pavilion Residence, Apex Advisory Partners).
   - Dedicated photoshoot inquiry action.

---

## 6. Mobile Experience & Interactions
- **Horizontal Swipe Carousel**: On mobile phones (< 640px / < 1024px), the pillar cards no longer stack 1-by-1 vertically. Instead, they format into a horizontal swipeable carousel (`scroll-snap-type: x mandatory`).
- **Peek Preview**: Cards show an 85vw width with right-side peek so visitors instinctively swipe left & right.
- **Controls & Indicators**: Swipe guidance hint ("⟵ Swipe left & right to explore pillars ⟶"), interactive gold pagination dots (1, 2, 3), and next/prev buttons.
- **Mobile Navigation Drawer**: Opens smoothly with high-contrast `#171717` typography and gold active states (`Home`, `Portfolio`, `Feedback`, `Contact`, `Admin Portal`).

---

## 7. Client Feedback & Lead System (`#feedback` & `#contact`)
- **Consultation Form**: Intake for client name, phone, email, service requested, and message brief.
- **Direct Serverless Email Gateway (Option 2)**: Uses Web3Forms (`c5c21acd-d629-42e3-a5c3-cda09275d390`) to dispatch leads directly to `smanojkumarselvam@gmail.com` with zero database or backend server hosting costs.
- **Interactive Star Rating**: 1 to 5 glowing gold stars with real-time hover and click states.
- **Input Fields**: Client Full Name, Company / Brand, Service Category selector, Suggestions / Review Message, and Recommendation toggle.
- **Confirmation State**: Replaces the form with an animated gold confirmation card upon submission.
- **Local Persistence & Admin Portal**: Backed up to browser `localStorage` so the Admin Portal (`/admin/dashboard`) and case studies continue to operate offline/online seamlessly.
- **One-Click Static Deployment**: Includes `public/_redirects` (Netlify) and `vercel.json` (Vercel) for 100% free hosting with custom domain and SSL.

---

## 8. Backend & Production Deployment Architecture
- **Netlify Serverless Email Gateway (Primary Production)**: High-speed serverless function (`frontend/netlify/functions/consultations.js`) using `nodemailer` on port 587 (unblocked by Netlify) dispatching parallel dual emails (client confirmation + admin alert to `smanojkumarselvam@gmail.com`) in under 1.5 seconds with zero server hosting costs and 125,000 free executions/month.
- **Active Email Gateway (.NET 10 LTS)**: Resilient API (`MomentsFreeze.Api`) with MailKit SMTP dispatching dual emails with zero database dependency and smart cloud host detection skipping localhost SQL timeouts.
- **Production Free Hosting**:
  - **Frontend (Netlify)**: Automated 1-click CI/CD via `netlify.toml` with global edge CDN, custom domain support, and SSL.
  - **Backend (Render)**: Containerized web service via `backend/Dockerfile` with automatic port detection and environment variables.
- **API Routing & SPA Fallback**: Clean rewrites (`/api/* -> /.netlify/functions/:splat`) in `netlify.toml` and `_redirects` avoiding CORS preflights and ensuring seamless single-page routing (`/* -> /index.html`).
- **Environment Management**: Angular environment file swapping (`src/environments/environment.ts` for localhost vs `environment.prod.ts` pointing to `/api` for same-origin production dispatching).
- **Admin Lead Inspection**: Real-time "View Details" modal in the Admin Dashboard with full client brief, click-to-email (`mailto:`), click-to-call (`tel:`), status workflow (`New`, `InProgress`, `Contacted`, `Closed`), and staff notes.

---

## 9. Premium Fluid Animations
- **Page Loading**: Elegant initial monogram splash screen with curtain-up transition.
- **Hero Entrance**: Left-sliding headline and copy paired with right-sliding camera viewfinder.
- **Scroll-Spy & Navigation Sync**: Real-time viewport position tracking on `window:scroll` and route transitions, dynamically animating the warm gold active underline indicator across Home, Portfolio, Feedback, and Contact.
- **Scroll Reveals**: Native `ScrollRevealDirective` using `IntersectionObserver` with staggered reveals (`up`, `left`, `right`, `scale`, `fade`).
- **Card Hover & Tilt**: Native `TiltDirective` for hardware-accelerated 3D perspective mouse tilt with mobile touch guard.
- **Button Sheen**: Satin gold buttons with animated light sweeps on hover.
- **Background Ambiance**: Subtle floating gold gradient orbs and gentle floating particles.
- **Accessibility**: Full `@media (prefers-reduced-motion: reduce)` support.

---

## 9. Working Rules
- **Plan First**: Always plan first, wait for user approval, and then code.
- **Phasing**: Build the frontend first with dummy data; build the backend later.
- **Code Preservation**: Do not rewrite or delete existing code unless explicitly asked.
- **Change Log**: After each task, list the files changed and explain what changed.
- **Code Quality**: Keep code simple and thoroughly commented so a beginner can maintain it.
- **Standards**: Include accessibility (a11y) and SEO basics.
- **Debugging**: Investigate the root cause of errors; do not apply random fixes.
- **Originality**: Do not copy text, images, or layouts from other websites.
- **Dependencies**: Do not add libraries, packages, or services without asking the user first.
- **Admin Isolation**: Keep the `/admin` portal routes and authentication guard separate from public pages.
- **Continuous Documentation & Git Sync**: Keep `GEMINI.md` updated whenever changes are made and push updates to Git alongside feature commits.
