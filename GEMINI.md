Moments Freeze — Project Rules & Guidelines
Project
- Name: Moments Freeze — Digital Marketing Agency website (client-facing, premium look).
- Tagline: "Freeze your golden moments".
- Assets: Use placeholder images and dummy text until real content is provided.
Stack
- Frontend: Angular (latest stable), standalone components, SCSS, no UI library.
- Backend: ASP.NET Core Web API on .NET 10, Entity Framework Core.
- Database: SQL Server.
- Libraries: No extra libraries unless there is a clear benefit; ask user first.
Design
- Color palette: Clean white background (#FFFFFF), near-black typography (#171717), and warm elegant gold accents (#B89552).
- Typography: Premium serif headings paired with clean, readable sans-serif body text. Suggested direction: Playfair Display for headings and Inter for body text; do not add font packages without approval.
- Aesthetic: Original, premium creative-agency look with generous whitespace, clear hierarchy, refined imagery, and fluid motion.
- Responsiveness: Fully responsive across desktop, tablet, and mobile.
- Architecture: Reusable components, CSS variables for colors, fonts, spacing, animation durations, and easing.
Public Website Structure — Single Page
The public-facing website should be one continuous, scrollable page. The main navigation must move visitors to sections on this same page rather than opening separate public pages.
Main Sections
- Home: Short, clear introduction and hero content. Keep the copy concise.
- About: Agency introduction, approach, and key strengths.
- Services: Three main creative categories:
  1. Digital Marketing
  2. Short Films
  3. Photoshoot
- Portfolio / Case Studies: Showcase selected work with filters or categories where appropriate.
- Feedback / Testimonials: Client feedback and testimonials.
- Contact: Contact details and a clear enquiry action.
Service Details
- Each of the three main service categories must have a clearly identifiable section on the same page.
- Clicking a service card or heading should smoothly navigate to that service's detailed section.
- Each detailed service section should explain the offering fully using appropriate headings, concise copy, imagery, examples, and a relevant contact/enquiry action.
- Preserve the existing six digital-marketing offerings (SEO, Social Media, Google Ads/PPC, Content, Email, and Branding) as sub-services under Digital Marketing unless the user explicitly approves a different structure.
- Use placeholder images and dummy text until real content is provided.
Navigation Behaviour
- Keep the main navigation visible while scrolling (sticky navigation).
- Clicking a navigation item should smoothly scroll to its matching section.
- Automatically update the active navigation item as the visitor scrolls through the page.
- Animate the active indicator/underline smoothly.
- Account for the sticky header when scrolling so section headings are not hidden.
- Keep the Admin area separate from the public single-page navigation and preserve its existing access/routing behaviour.
Working Rules
- Plan First: Always plan first, wait for user approval, and then code.
- Phasing: Build the frontend first with dummy data; build the backend later.
- Code Preservation: Do not rewrite or delete existing code unless explicitly asked.
- Change Log: After each task, list the files changed and explain what changed.
- Code Quality: Keep code simple and thoroughly commented so a beginner can maintain it.
- Standards: Include accessibility (a11y) and SEO basics.
- Debugging: Investigate the root cause of errors; do not apply random fixes.
- Originality: Do not copy text, images, or layouts from other websites.
- Dependencies: Do not add libraries, packages, or services without asking the user first.
8. Premium Fluid Animations (Very Important)
The entire website should feel alive with smooth, premium, fluid animations. Do not limit animations to simple fade-in effects. Create a complete animated experience throughout the website.
Page Loading
- Add a smooth initial page-loading animation.
- Animate the logo and hero content into view.
- Use elegant transitions when the website first loads.
Hero Section
- Text should smoothly slide in from the left.
- Images or visual elements should enter from the right.
- Add subtle floating animations to decorative elements.
- Add animated gold highlights.
Scroll Animations
- Every section should reveal itself smoothly as the user scrolls.
- Use a combination of slide-up, slide-left, slide-right, scale, and fade animations.
- Animate elements with staggered timing instead of showing everything simultaneously.
- Add smooth transitions between sections.
- Avoid sudden jumps or jerky movements.
Navigation
- Use smooth scrolling between all sections.
- Animate the active navigation indicator smoothly.
- Add an elegant animated underline for navigation links.
Portfolio
- Give project cards smooth entrance animations.
- Add subtle 3D tilt effects on hover.
- Apply a gentle zoom effect to images.
- Make cards lift smoothly when hovered.
- Use staggered animations for project cards.
Buttons and Interactions
- Add smooth hover and click animations.
- Give gold buttons elegant animated transitions.
- Use subtle scale and movement effects.
Background Effects
- Add subtle animated gold gradient elements.
- Use gentle floating shapes or particles where appropriate.
- Keep the white background clean and uncluttered.
Animation Technology
- Use Framer Motion (Motion for React) if the project uses React.
- Use GSAP only where advanced scroll-based animation is genuinely needed.
- Use Intersection Observer for scroll-triggered animations where appropriate.
- Use SCSS transitions for simple hover effects.
- Maintain 60 FPS performance wherever possible.
- Do not add animation libraries or other dependencies without asking the user first, in accordance with the Dependencies rule.
Important Animation Rules
- All animations must feel fluid, natural, and consistent.
- Use appropriate easing curves and smooth durations.
- Avoid excessive bouncing, flashing, and distracting effects.
- Prevent layout shifts during animations.
- Support reduced-motion accessibility preferences.
- Ensure animations work smoothly on mobile devices.
The final result should feel like a premium, professionally designed portfolio website with fluid animations throughout, not a basic static template.
9. Single-Page Service Showcase & Interaction Requirements
Home Service Showcase
- Near the beginning of the Home section, show three prominent service headings/cards: Digital Marketing, Short Films, and Photoshoot.
- Present the three services as a premium horizontal showcase inspired by the ease of browsing streaming/catalogue interfaces, while keeping the visual design original.
- Each service item should include a suitable image or visual, a clear title, and a restrained call to action.
- Animate the service items into view with a smooth horizontal slide/reveal and staggered timing.
- On smaller screens, adapt the showcase to a touch-friendly horizontal carousel or a responsive stacked layout; do not cause horizontal page overflow.
- Clicking or tapping a service item should smoothly navigate to the corresponding detailed service section on the same page.
- Ensure the items remain keyboard accessible and have clear focus states.
Detailed Service Sections
- Digital Marketing: Explain the agency's digital-marketing offering and present SEO, Social Media, Google Ads/PPC, Content, Email, and Branding as sub-services.
- Short Films: Explain the short-film offering, creative approach, production process, and showcase sample work using placeholder content until real assets are supplied.
- Photoshoot: Explain the photoshoot offering, photography styles or packages where relevant, and showcase sample work using placeholder content until real assets are supplied.
- Do not invent real client names, results, testimonials, prices, or case-study metrics. Use clearly identifiable dummy content until the user supplies real information.
Single-Page Behaviour
- Keep all public sections in the same page document and preserve smooth, natural scroll behaviour.
- Use section IDs and a consistent navigation/scroll approach.
- Update active navigation state based on the section currently in view.
- Avoid abrupt route changes for public navigation.
- Preserve existing application functionality and avoid removing routes or components until their current usage has been checked.
Design Approval Note
- The three-category structure is the current requested direction.
- Keeping the six existing digital-marketing offerings nested under Digital Marketing is the recommended interpretation; do not delete or replace those offerings without explicit user approval.