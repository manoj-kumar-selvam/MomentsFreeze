# Moments Freeze — Project Rules & Guidelines

## 1. Project Overview
- **Name**: Moments Freeze — Digital Marketing Agency website (client-facing, premium luxury look).
- **Tagline**: "Freeze your golden moments".
- **Brand Identity & Logo**: Official monochrome camera + film reel & strip logo integrated across the header, mobile drawer, initial splash loader, footer lockup, and favicon/touch icons (`frontend/public/assets/photos/logo-mark.png`, `logo-full.png`, `favicon.png`, `apple-touch-icon.png`).
- **Assets**: Web-optimized 1080p MP4 reels (`H.264 High@4.1`, ~3 Mbps capped bitrate, `+faststart`), extracted poster stills, studio BTS photography, original service visuals (`frontend/public/assets/photos/services/`), and official transparent PNG brand logos stored locally in `frontend/public/assets/` (original 4K masters backed up in `media-backup-4k/`, gitignored).

---

## 2. Technology Stack
- **Frontend**: Angular (latest stable 19+), standalone components, SCSS, zero third-party UI libraries (pure frontend SPA).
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
1. **Home (`#home`)**: Hero section with sliding headline, value proposition, Watch Our Work CTA (`#results`), and an authentic atmospheric Behind-The-Scenes (BTS) cinema rig backdrop with enhanced 0.62 visibility, warm gold duotone grading, gentle Ken Burns float, and 9:16 social reel framing overlay.
2. **Services (`#services`)**: Six clickable Service cards in a responsive grid on desktop and horizontal swipe carousel on mobile, each paired with a custom inline SVG icon badge (`iconSvg` on `CreativeCategory`, zero external dependencies):
   - *Digital Marketing & Ads* (`/services/digital-marketing`)
   - *Reels & Brand Videos* (`/services/reels-and-videos`, showcasing all 9 real playable videos)
   - *Commercial Photoshoot* (`/services/photoshoot`)
   - *SEO & Google Maps* (`/services/seo`)
   - *Social Media Management* (`/services/social-media`)
   - *Web Design & Web Applications* (`/services/web-design-development`)
3. **Results (`#results`)**: Separated category-wise showcase sections and filter tabs (`All`, `College`, `Model`, `Photoshoot`, `Cafe`, `Lifestyle`) with a shared buffering-aware HTML5 `<video>` modal player (`VideoPlayerComponent`, `9:16` vertical and `16:9` widescreen support, loading spinner, native browser fullscreen control without redundant overlay button, `--mf-video-max-height` framing safeguard, mobile tap-to-play fallback, retry state, and immediate decoder teardown on close).
4. **Why Us (`#why-us`)**: Agency overview titled **Moments Freeze** introducing the on-location 4K production and digital marketing approach, 4 core trust highlights, and client/project counters (`25+ Clients Served`, `50+ Reels & Films Delivered`, `5 Industries Covered`, `100% Original Shoots`) via `StatCounterComponent`.

---

## 5. Dedicated Service Pages (`/services/:slug`)
Clicking any service card from `#services` opens its dedicated `/services/:slug` page:

1. **Digital Marketing & Ads (`/services/digital-marketing`)**: Core digital disciplines + real client showcases featuring Olive Cafe, Ice Cream Shop, and McKingston Salon with full-clarity video playback.
2. **Reels & Brand Videos (`/services/reels-and-videos`)**: 4-Stage Production Roadmap + interactive 9-video showcase covering College films/reels, Olive Cafe, Ice Cream Shop, McKingston Salon, and Model Reels with full-clarity modal playback.
3. **Commercial Photoshoot (`/services/photoshoot`)**: 4 Photography Packages + Olive Cafe & Dessert Bar, McKingston Salon, and Model Reel photography showcases.
4. **SEO & Google Maps (`/services/seo`)**, **Social Media Management (`/services/social-media`)**, and **Web Design & Web Applications (`/services/web-design-development`)**: Full deliverables breakdown and 4-stage execution roadmap.

---

## 6. Mobile Experience & Interactions
- **Horizontal Swipe Carousel + 2.5s Auto-Slide**: On mobile phones & tablets (< 1024px), the 6 service pillar cards format into a horizontal swipeable carousel (`scroll-snap-type: x mandatory`, `scroll-snap-align: center`, `touch-action: pan-x pan-y`) that supports both manual finger swiping and automatic 2500ms sliding (pausing on touch and resuming on `touchend` / `touchcancel`), while preserving the 3-column grid on desktop (>= 1024px).
- **Peek Preview**: Cards show an 84% width with peek preview so visitors naturally swipe left & right.
- **Indicators**: Clean interactive gold pagination dots below the mobile Services carousel (no cluttering text hint or arrow buttons).
- **Results Mobile Category Rows**: On mobile (`< 640px`), category filter tabs scroll horizontally in one row; when `All` is selected, each category renders as a compact left-to-right horizontal swipe row (`84%` peek cards, `scroll-snap-type: x mandatory`, `touch-action: pan-x pan-y`) with an always-visible `▶ Play` pill on video thumbnails, while single-category tabs stack cleanly and desktop (`>= 640px` / `>= 1024px`) preserves the 2–3 column grid.
- **Mobile-Native Polish**: Includes `viewport-fit=cover` + `env(safe-area-inset-*)` padding, `-webkit-tap-highlight-color: transparent`, `touch-action: manipulation` & `user-select: none` on controls, `16px` form inputs (preventing iOS Safari auto-zoom), `@media (hover: hover) and (pointer: fine)` hover gating with `:active` press feedback, `touch-action: pan-x pan-y` on carousels, and `overscroll-behavior: contain` on drawers/modals.
- **Mobile Navigation Drawer**: Opens smoothly with high-contrast `#171717` typography and gold active states (`Services`, `Results`, `Why Us`) plus a **Contact Us** section (`Instagram`, `WhatsApp`, `Email`, `Call`).

---

## 7. Direct Navigation & Contact Us Channels
- **Header Contact Us Dropdown & Channels**: Desktop navigation includes a **Contact Us** dropdown (`Instagram`, `WhatsApp`, `Email`, `Call`) alongside `Services`, `Results`, and `Why Us` that opens cleanly on **hover** (with a short close grace delay + hover bridge on pointer devices), **click**, and keyboard (**ArrowDown** / **Escape** / `focusout` close); the hero keeps only **Watch Our Work**; the footer provides direct Instagram, WhatsApp, Email, and Call actions; and the floating bottom-right button provides one-tap direct calling (`tel:+919962684482`) with `phone-icon.png` and zero contact forms or backend dependencies.

---

## 8. Local Development & Pure Frontend Architecture
- **Local Dev Mode (Primary Active Setup)**: Frontend runs locally on `http://localhost:4200/` (`ng serve`) serving web-optimized 1080p `+faststart` reels (~3 Mbps, ~132 MB total across 9 demos) and extracted posters directly from `frontend/public/assets/`, with a shared `VideoPlayerComponent` (`preload="auto"`, buffering indicator, and immediate abort/cleanup on modal close) for smooth mobile playback.
- **Environment Management**: Angular environment file swapping (`src/environments/environment.ts` for localhost vs `environment.prod.ts` for production CDN `mediaBaseUrl` when ready to host later).
- **SEO Heading Hierarchy (`H1`–`H3`) & Accessibility**: Semantic non-skipping `H1 → H2 → H3 → H4` heading structure across Home (`#home`, `#services`, `#results`, `#why-us`), `/services/:slug`, and `<footer>`; `<app-root>` static semantic fallback (`<header>`, `<nav>`, `<main>`, `<footer>`, `H1`–`H3`, ~800+ words, internal/WhatsApp links, and alt-tagged images) in `frontend/src/index.html`; single fixed WCAG AA skip-to-content link (`.skip-link`); WCAG AA contrast-hardened gold/muted/active-filter tokens (`#7A5C20`, `#595959`, `#171717` on `#C5A15A`); keyboard-accessible portfolio, film, and work cards (`role="button"`, `tabindex="0"`, `Enter`/`Space`, `:focus-visible`); modal `Escape` close (exiting video fullscreen first), focus trapping, focus restoration, and body scroll lock; GitHub Pages canonical URLs across `index.html`, `SeoService`, `robots.txt`, and `sitemap.xml` (`https://manoj-kumar-selvam.github.io/MomentsFreeze/`); canonical `replaceUrl` redirect from `/services/short-films` to `/services/reels-and-videos`; and static route `index.html` generation in `.github/workflows/deploy.yml` covering all `/services/:slug` routes so direct navigation returns HTTP 200.

---

## 9. Premium Fluid Animations
- **Page Loading**: Elegant initial monogram splash screen with curtain-up transition.
- **Hero Entrance**: Left-sliding headline and copy paired with right-sliding camera viewfinder.
- **Scroll-Spy & Navigation Sync**: Real-time viewport position tracking using a passive `scroll` listener throttled via `requestAnimationFrame` and route transitions, dynamically animating the warm gold active underline indicator across Services, Why Us, and Results alongside a live GPU `scaleX` champagne-gold scroll-progress bar along the bottom edge of the sticky header.
- **Scroll Reveals, Parallax & Replaying Gold Card Glow**: Native `ScrollRevealDirective` using `IntersectionObserver` with smooth flowing staggered wave reveals (`up`, `left`, `right`, `scale`, `fade`), parent-driven carousel reveals so off-screen horizontal swipe cards never stay hidden, upper-78% initial-load guard so below-the-fold sections animate when scrolled to, replaying champagne gold arrival glow (`cardRevealGlow` / `.glow-pulse`) across service, portfolio, trust, and stat cards, and subtle `requestAnimationFrame` hero backdrop scroll parallax.
- **Reload Flash Safeguard**: Tiny inline `mf-js` class script in `frontend/src/index.html` hides the raw `<app-root>` SEO fallback HTML on JS-enabled browsers during boot (keeping full semantic markup intact for non-JS crawlers).
- **Footer Link Clarity**: Subtle resting champagne underline with a smooth animated gold underline on hover/focus (zero horizontal text shift).
- **Card Hover & Tilt**: Native `TiltDirective` for hardware-accelerated 3D perspective mouse tilt with mobile touch guard.
- **Button Sheen**: Satin gold buttons with animated light sweeps on hover.
- **Background Ambiance**: Lightweight soft radial-gradient gold aurora orbs (no heavy `blur(100px)` filter repaint cost) and gentle floating particles.
- **Accessibility**: Full `@media (prefers-reduced-motion: reduce)` support.

---

## 9. Working Rules
- **Plan First**: Always plan first, wait for user approval, and then code.
- **Pure Frontend Scope**: Keep the project strictly frontend-only with local assets and browser state.
- **Code Preservation**: Do not rewrite or delete existing code unless explicitly asked.
- **Change Log**: After each task, list the files changed and explain what changed.
- **Code Quality**: Keep code simple and thoroughly commented so a beginner can maintain it.
- **Standards**: Include accessibility (a11y) and SEO basics.
- **Debugging**: Investigate the root cause of errors; do not apply random fixes.
- **Originality**: Do not copy text, images, or layouts from other websites.
- **Dependencies**: Do not add libraries, packages, or services without asking the user first.
- **Continuous Documentation & Git Sync**: Keep `GEMINI.md` updated whenever changes are made and push updates to Git alongside feature commits.
