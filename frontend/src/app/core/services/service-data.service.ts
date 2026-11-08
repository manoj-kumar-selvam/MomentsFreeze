import { Injectable } from '@angular/core';
import { ServiceItem, CreativeCategory, ShortFilmSample, PhotoshootStyle } from '../models/service.model';

@Injectable({
  providedIn: 'root'
})
export class ServiceDataService {
  /**
   * Three Main Creative Categories (GEMINI.md Section 9)
   * 1. Digital Marketing
   * 2. Short Films
   * 3. Photoshoot
   */
  private readonly categories: CreativeCategory[] = [
    {
      id: 'cat-digital-marketing',
      slug: 'digital-marketing',
      title: 'Digital Marketing',
      tagline: 'Hyper-Local Performance & Full-Funnel Dominance',
      shortDesc: 'Drive predictable footfall, high-intent phone calls, and revenue growth with SEO, PPC, and paid social campaigns.',
      fullDesc: 'We build end-to-end customer acquisition engines for regional champions. From Google Maps dominance and targeted Meta ad funnels to high-retention lifecycle email sequences and brand identity, we engineer measurable business growth.',
      imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
      targetSectionId: 'service-digital-marketing',
      highlights: ['Local Map Pack Dominance', 'Google & Meta Paid Funnels', '6 Core Sub-Service Capabilities'],
      clientWork: [
        {
          clientName: 'Lumina Dining & Lounge',
          industry: 'Hospitality & Fine Dining',
          projectTitle: 'Local Footfall Accelerator & Meta Ad Funnels',
          metric: '+240%',
          metricLabel: 'Weekend Table Reservations in 60 Days',
          description: 'Engineered a hyper-local customer acquisition engine combining Google Business Profile domination with cinematic food reels on Instagram Ads.',
          imageUrl: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80',
          deliverables: ['Google Map Pack #1 Ranking', 'Meta Paid Acquisition Funnel', 'High-Converting Reservation Landing Page']
        },
        {
          clientName: 'Haven Luxury Real Estate',
          industry: 'Real Estate & Developments',
          projectTitle: 'High-Intent High-Net-Worth PPC Search Campaign',
          metric: '$14.2M',
          metricLabel: 'Closed Property Sales in 30 Days',
          description: 'Targeted affluent out-of-market buyers using precision Google Search Ads paired with instant lead-qualification SMS sequences.',
          imageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
          deliverables: ['Google Search PPC Architecture', 'Interactive Virtual Tour Landing Page', 'Automated Broker Lead Routing']
        },
        {
          clientName: 'Aurora Handcrafted Goods',
          industry: 'Luxury Retail & Jewelry',
          projectTitle: 'E-Commerce Growth & Customer Lifecycle Automation',
          metric: '4.8x',
          metricLabel: 'Verified ROAS & 12,500 VIP Subscribers',
          description: 'Elevated brand perception with prestige creative assets, segmented email automations, and targeted retargeting loops across Meta and TikTok.',
          imageUrl: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80',
          deliverables: ['Klaviyo Customer Retention Workflows', 'Prestige Lookbook Ads', 'High-Conversion Checkout Optimization']
        }
      ]
    },
    {
      id: 'cat-short-films',
      slug: 'short-films',
      title: 'Short Films',
      tagline: 'Cinema-Grade Visual Storytelling with Emotional Resonance',
      shortDesc: '4K brand commercials, founder mini-documentaries, and cinematic short reels tailored for modern digital audiences.',
      fullDesc: 'Every exceptional business has moments worth freezing. Our dedicated cinema crew visits your location with 4K cameras, anamorphic lenses, studio lighting, and aerial drone rigs to craft breathtaking films that stop scrollers in their tracks and build brand prestige.',
      imageUrl: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=1200&q=80',
      targetSectionId: 'service-short-films',
      highlights: ['4K RAW Cinema Cameras & Drones', 'In-House Sound Design & Color Grade', '16:9 Cinema & 9:16 Vertical Cuts'],
      clientWork: [
        {
          clientName: 'Velour Boutique Hotel & Spa',
          industry: 'Hospitality',
          projectTitle: 'Heritage Origin 4K Cinema Commercial',
          metric: '480K+',
          metricLabel: 'Organic Views & 42% Booking Surge',
          description: 'A 2-minute visual feast capturing the morning mist, architectural symmetry, and artisan hospitality of a countryside luxury retreat.',
          imageUrl: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80',
          deliverables: ['4K Master Cinema Cut (16:9)', '5 Social Reel Cutdowns (9:16)', 'Custom Soundscape & Color Grade']
        },
        {
          clientName: 'Artisan Chronometry Studio',
          industry: 'Luxury Watchmaking',
          projectTitle: 'Master Craftsman Founder Documentary',
          metric: '500%',
          metricLabel: 'Increase in Custom Commission Inquiries',
          description: 'An intimate portrait of master horologists assembling tourbillon timepieces under macro cinema glass with tactile Foley sound design.',
          imageUrl: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80',
          deliverables: ['Macro Cinema Filming', 'Founder Story Arc & Scriptwriting', 'High-Impact Social Video Hooks']
        },
        {
          clientName: 'Verdant Living Developments',
          industry: 'Architecture & Modern Living',
          projectTitle: 'Architectural Symphony & Sunset Drone Tour',
          metric: '100%',
          metricLabel: 'Phase 1 Residences Reserved Pre-Construction',
          description: 'Sunset aerial cinematography showcasing geometric glass facades, biophilic courtyards, and community lifestyle in 60 FPS RAW.',
          imageUrl: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80',
          deliverables: ['Licensed 4K Drone Operations', 'FPV Fly-Through Sequences', 'Multi-Language Voiceover Masters']
        }
      ]
    },
    {
      id: 'cat-photoshoot',
      slug: 'photoshoot',
      title: 'Photoshoot',
      tagline: 'Editorial, Commercial & Architectural Photography',
      shortDesc: 'Pristine product photography, venue interiors, executive portraits, and lifestyle captures that elevate perceived brand value.',
      fullDesc: 'Visual perfection engineered for conversions. We produce high-resolution commercial photography collections tailored for your website, digital ad creatives, print editorial, and social media showcase.',
      imageUrl: 'https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&w=1200&q=80',
      targetSectionId: 'service-photoshoot',
      highlights: ['Commercial Product & Food', 'Architectural Spaces & Interiors', 'Executive & Editorial Portraits'],
      clientWork: [
        {
          clientName: 'Maison Gourmet Patisserie',
          industry: 'Artisan Culinary & Retail',
          projectTitle: 'Signature Culinary & Packaging Still Life',
          metric: '180+',
          metricLabel: 'Commercial High-Res Assets Delivered',
          description: 'Editorial food photography utilizing diffused natural daylight, marble textures, and gold cutlery to present artisanal desserts like fine art.',
          imageUrl: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80',
          deliverables: ['E-Commerce Hero Assets', 'Print Menu Collection', 'Social Grid Aesthetic System']
        },
        {
          clientName: 'The Glass Pavilion Residence',
          industry: 'Luxury Architecture',
          projectTitle: 'Day-to-Twilight Architectural Portfolio',
          metric: 'Cover Story',
          metricLabel: 'Featured in Architectural Living Magazine',
          description: 'Precision architectural photography capturing geometric sightlines, reflections, and ambient twilight glow across an award-winning modern residence.',
          imageUrl: 'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=800&q=80',
          deliverables: ['Interior Perspective Corrections', 'Twilight Exposure Bracketing', 'Fine-Art Print Masters']
        },
        {
          clientName: 'Apex Advisory Partners',
          industry: 'Private Equity & Law',
          projectTitle: 'Executive Leadership Studio Portrait Series',
          metric: '100%',
          metricLabel: 'Uniform Corporate Brand Transformation',
          description: 'Charismatic, high-contrast black-and-white and warm color executive headshots that inspire instant trust and partner confidence.',
          imageUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80',
          deliverables: ['On-Site Mobile Studio Setup', 'Color & Monochrome Masters', 'LinkedIn & Press Pack Formats']
        }
      ]
    }
  ];

  /**
   * Sample Work for Short Films Section
   */
  private readonly shortFilms: ShortFilmSample[] = [
    {
      title: 'The Golden Harvest — Heritage Artisan Story',
      client: 'Sample Client A (placeholder)',
      duration: '2:15 min',
      category: 'Brand Commercial',
      thumbnailUrl: 'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=800&q=80',
      description: 'A cinema-grade commercial exploring the authentic craft behind farm-to-table culinary artistry.'
    },
    {
      title: 'Architects of the Horizon — Luxury Living',
      client: 'Sample Client B (placeholder)',
      duration: '1:45 min',
      category: 'Real Estate Cinema',
      thumbnailUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
      description: '4K aerial drone and interior walkthrough capturing coastal architectural brilliance.'
    },
    {
      title: 'Precision in Motion — Founder Journey',
      client: 'Sample Client C (placeholder)',
      duration: '2:30 min',
      category: 'Founder Documentary',
      thumbnailUrl: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80',
      description: 'Emotional documentary highlighting patient transformations and surgical precision.'
    }
  ];

  /**
   * Photography Styles & Packages for Photoshoot Section
   */
  private readonly photoshootStyles: PhotoshootStyle[] = [
    {
      title: 'Commercial Product & Editorial',
      subtitle: 'Tabletop, Studio Lighting & Macro Detail',
      description: 'Meticulously lit product photography designed to make e-commerce catalogs and luxury retail packaging stand out.',
      imageUrl: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80',
      deliverables: ['High-res e-commerce cutouts', 'Stylized mood tabletop sets', 'Color-matched retouching']
    },
    {
      title: 'Architectural & Interior Spaces',
      subtitle: 'Hotels, Dining & Commercial Properties',
      description: 'Wide-angle, perspective-corrected interior photography capturing ambience, texture, and physical scale.',
      imageUrl: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80',
      deliverables: ['HDR ambient lighting balance', 'Detail and architectural hero shots', 'High-res web & print optimization']
    },
    {
      title: 'Executive & Team Portraits',
      subtitle: 'Editorial Headshots & In-Action Candids',
      description: 'Approachable, warm, and prestigious portraiture that builds trust with prospective high-ticket clients.',
      imageUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80',
      deliverables: ['On-site mobile studio lighting', 'Natural environmental executive portraits', 'Consistent social & press team formats']
    },
    {
      title: 'Brand Campaign & Lifestyle',
      subtitle: 'Real People, Emotional Golden Moments',
      description: 'Vibrant, authentic on-location lifestyle photography that showcases your service being enjoyed in the real world.',
      imageUrl: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=800&q=80',
      deliverables: ['Multi-scenario lifestyle captures', 'Action & candid interaction frames', 'Full commercial licensing library']
    }
  ];

  /**
   * The 6 Digital Marketing Sub-Services (Preserved from GEMINI.md)
   */
  private readonly services: ServiceItem[] = [
    {
      id: 'srv-seo',
      slug: 'seo',
      title: 'Search Engine Optimization (SEO)',
      shortDescription: 'Dominate local Google search and map packs to capture high-intent customers right when they are ready to buy.',
      fullDescription: 'Our Search Engine Optimization strategy is specifically engineered for local businesses and regional service providers. We optimize your Google Business Profile, target high-intent local search keywords, build authoritative regional citations, and improve on-page technical performance so you rank above local competitors.',
      iconSvg: 'M12 2a10 10 0 100 20 10 10 0 000-20zm1 14.93V17a1 1 0 11-2 0v-.07A7.003 7.003 0 015.07 11H5a1 1 0 110-2h.07A7.003 7.003 0 0111 3.07V3a1 1 0 112 0v.07A7.003 7.003 0 0118.93 9H19a1 1 0 110 2h-.07A7.003 7.003 0 0113 16.93zM12 7a4 4 0 100 8 4 4 0 000-8z',
      heroImage: 'https://images.unsplash.com/photo-1572021335469-31706a17aaef?auto=format&fit=crop&w=1200&q=80',
      targetAudience: 'Local retail shops, medical clinics, legal practices, real estate firms, and hospitality venues wanting high foot traffic.',
      roiHighlight: 'Placeholder outcome — replace with a real result when available.',
      deliverables: [
        { title: 'Google Business Profile Mastery', description: 'Complete optimization of categories, attributes, products, geotagged photos, and review strategies.' },
        { title: 'Local Map Pack Dominance', description: 'Hyper-local citation building, schema markup, and neighborhood-level landing pages.' },
        { title: 'Technical Speed & Core Web Vitals', description: 'Zero-bloat code audit, mobile speed tuning, and indexing fixes.' },
        { title: 'Keyword & Competitor Intelligence', description: 'Identification of low-competition, high-buying-intent search queries in your zip codes.' },
        { title: 'Monthly Transparent Rank Tracking', description: 'Clear rank dashboards, phone call tracking, and foot-traffic attribution.' }
      ],
      process: [
        { step: 1, title: 'Local SEO Audit', description: 'We analyze your website health, Google Business Profile ranking signals, and competitor territory.' },
        { step: 2, title: 'On-Page & Schema Optimization', description: 'We implement local business schema, title tags, and localized conversion-focused landing pages.' },
        { step: 3, title: 'Citation & Authority Building', description: 'We clean up NAP inconsistencies across all major business directories and local aggregators.' },
        { step: 4, title: 'Continuous Review & Growth', description: 'Ongoing localized content creation, review acceleration, and rank tracking.' }
      ]
    },
    {
      id: 'srv-social',
      slug: 'social-media',
      title: 'Social Media Management',
      shortDescription: 'Build an engaged, loyal local community with cinematic micro-content, trending reels, and community interaction.',
      fullDescription: 'We turn passive social scrollers into loyal, recurring patrons. By capturing aesthetic in-house photography and short-form video on-site, we curate an irresistible Instagram, Facebook, and LinkedIn feed that communicates prestige and authenticity.',
      iconSvg: 'M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3V2z',
      heroImage: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&w=1200&q=80',
      targetAudience: 'Restaurants, boutique hotels, lifestyle retailers, fitness centers, and aesthetic clinics.',
      roiHighlight: 'Placeholder outcome — replace with a real result when available.',
      deliverables: [
        { title: 'Monthly On-Site Content Shoots', description: 'Our creative team visits your premises to record high-resolution reels, product shots, and customer moments.' },
        { title: 'Strategic Content Calendar', description: 'A structured, pre-approved schedule of 12-20 bespoke monthly posts, reels, and stories.' },
        { title: 'Community & DM Engagement', description: 'Prompt responses to comments, tagged stories, customer inquiries, and booking requests.' },
        { title: 'Influencer & Local Collaborations', description: 'Partnering with regional creators and community champions for authentic reach.' },
        { title: 'Growth Analytics & Follower Quality', description: 'Detailed breakdowns of regional reach, follower demographics, and engagement rates.' }
      ],
      process: [
        { step: 1, title: 'Visual Brand Audit', description: 'We assess your current social tone, competitors, and target local demographics.' },
        { step: 2, title: 'Creative Production Shoot', description: 'Our crew records monthly high-definition video clips, reels, and photo assets.' },
        { step: 3, title: 'Curation & Scheduling', description: 'We write compelling copy, add trending audio, and schedule posts at peak local hours.' },
        { step: 4, title: 'Engagement & Amplification', description: 'We actively monitor conversations, respond to customers, and boost top-performing assets.' }
      ]
    },
    {
      id: 'srv-ads',
      slug: 'google-ads-ppc',
      title: 'Google Ads & Paid Advertising',
      shortDescription: 'High-conversion paid search, Google Display, and Meta Ads engineered to produce profitable, trackable customer leads.',
      fullDescription: 'Stop burning money on generic ad boosts. We engineer tightly targeted Google Search campaigns and Meta (Facebook/Instagram) advertising funnels that convert clicks into verified phone calls, booked appointments, and in-store visits with strict cost-per-acquisition control.',
      iconSvg: 'M3 3v18h18M7 16l4-4 4 4 5-6',
      heroImage: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
      targetAudience: 'Contractors, real estate agencies, private clinics, specialty retail, and professional service providers.',
      roiHighlight: 'Placeholder outcome — replace with a real result when available.',
      deliverables: [
        { title: 'Google Search & Local Services Ads', description: 'Bidding only on high-intent transactional keywords with negative keyword protection.' },
        { title: 'Meta Ads Retargeting Funnel', description: 'Re-engaging website visitors and social engagers with video testimonials and special offers.' },
        { title: 'High-Conversion Landing Page Design', description: 'Fast, clutter-free mobile landing pages built strictly to capture customer contact info.' },
        { title: 'Call & Form Lead Attribution', description: 'End-to-end tracking connecting ad clicks to real phone recordings and closed deals.' },
        { title: 'Weekly Budget & Bid Tuning', description: 'Aggressive bid optimization to eliminate waste and lower your cost-per-lead.' }
      ],
      process: [
        { step: 1, title: 'Funnel & Tracking Setup', description: 'We configure Google Tag Manager, conversion events, and GA4 tracking.' },
        { step: 2, title: 'Audience & Search Intent Research', description: 'We pinpoint exact local zip codes, demographics, and search terms.' },
        { step: 3, title: 'Ad Creative & Copy Production', description: 'We craft compelling headlines, cinematic imagery, and persuasive offers.' },
        { step: 4, title: 'A/B Testing & Scaling', description: 'We test ad variants and scale winners to maximize your profit margins.' }
      ]
    },
    {
      id: 'srv-content',
      slug: 'content-marketing',
      title: 'Content & Visual Production',
      shortDescription: 'Cinematic commercial photography, 4K promotional videos, and brand storytelling that make local businesses look world-class.',
      fullDescription: 'Moments Freeze was founded on the belief that visual excellence is the ultimate differentiator. Our in-house production crew handles everything from scripting, lighting, and 4K cinema cameras to color grading and sound design—freezing your golden moments in unforgettable media.',
      iconSvg: 'M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z',
      heroImage: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=1200&q=80',
      targetAudience: 'Hospitality properties, upscale dining, luxury real estate, architecture, and premium lifestyle brands.',
      roiHighlight: 'Placeholder outcome — replace with a real result when available.',
      deliverables: [
        { title: 'Commercial 4K Video Production', description: 'Brand films, product showcases, founder spotlights, and customer story mini-documentaries.' },
        { title: 'Architectural & Interior Photography', description: 'Pristine wide-angle and detail photography for venues, showrooms, and properties.' },
        { title: 'Social Short-Form Reels & Shorts', description: 'High-tempo vertical videos tailored for TikTok, Instagram Reels, and YouTube Shorts.' },
        { title: 'Editorial & Team Portraits', description: 'Approachable, warm executive headshots and behind-the-scenes candid team moments.' },
        { title: 'Full Licensing & Asset Library', description: 'Unlimited commercial use rights to all raw and graded assets for your marketing.' }
      ],
      process: [
        { step: 1, title: 'Storyboarding & Concept', description: 'We develop the narrative, shot list, mood boards, and logistics.' },
        { step: 2, title: 'Production Day', description: 'Full cinema camera, professional lighting, and audio equipment on location.' },
        { step: 3, title: 'Post-Production & Grading', description: 'Color correction, custom typography, sound design, and pacing.' },
        { step: 4, title: 'Multi-Format Delivery', description: 'Delivery of 16:9 widescreen and 9:16 vertical cuts optimized for web and social.' }
      ]
    },
    {
      id: 'srv-email',
      slug: 'email-marketing',
      title: 'Email & Lifecycle Marketing',
      shortDescription: 'Turn one-time patrons into lifelong brand advocates through automated nurture flows and VIP newsletters.',
      fullDescription: 'Email remains the highest ROI channel in digital marketing. We build automated customer journeys—welcome series, birthday treats, seasonal promotions, and VIP retention offers—that consistently drive repeat revenue without needing ad spend.',
      iconSvg: 'M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z',
      heroImage: 'https://images.unsplash.com/photo-1596526131083-e8c633c948d2?auto=format&fit=crop&w=1200&q=80',
      targetAudience: 'Retail stores, restaurants, wellness studios, and membership-based organizations.',
      roiHighlight: 'Placeholder outcome — replace with a real result when available.',
      deliverables: [
        { title: 'Automated Lifecycle Sequences', description: 'Welcome series, cart recovery, post-visit feedback, and re-engagement campaigns.' },
        { title: 'Bespoke HTML Email Design', description: 'Mobile-responsive luxury templates matching your clean white & gold brand identity.' },
        { title: 'List Segmentation & Hygiene', description: 'Targeting customers by purchase frequency, interests, and activity levels.' },
        { title: 'Deliverability & Domain Protection', description: 'SPF, DKIM, DMARC alignment ensuring 99%+ inbox placement.' },
        { title: 'Revenue Attribution Reporting', description: 'Transparent monthly reporting showing exact dollars generated per send.' }
      ],
      process: [
        { step: 1, title: 'List Audit & Hygiene', description: 'We clean outdated contacts and verify sending domain authentication.' },
        { step: 2, title: 'Template Crafting', description: 'We design custom responsive templates that look stunning in light and dark mode.' },
        { step: 3, title: 'Automation Deployment', description: 'We set up behavioral triggers that fire based on customer actions.' },
        { step: 4, title: 'A/B Testing & Optimization', description: 'Continuous testing of subject lines, send times, and discount incentives.' }
      ]
    },
    {
      id: 'srv-branding',
      slug: 'branding',
      title: 'Brand Strategy & Identity',
      shortDescription: 'Craft a memorable, cohesive brand identity with signature logos, color systems, and tone-of-voice guidelines.',
      fullDescription: 'Before you scale your marketing, your brand needs a soul. We help local businesses elevate their identity into something unmistakable—defining your brand positioning, typography rules, primary and secondary logos, and consistent visual voice across all customer touchpoints.',
      iconSvg: 'M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01',
      heroImage: 'https://images.unsplash.com/photo-1600132806370-bf17e65e942f?auto=format&fit=crop&w=1200&q=80',
      targetAudience: 'New businesses launching, or established local brands ready for a premium modern makeover.',
      roiHighlight: 'Placeholder outcome — replace with a real result when available.',
      deliverables: [
        { title: 'Complete Brand Identity Suite', description: 'Primary logo, wordmark, badge, icon, and monochrome variations.' },
        { title: 'Color Palette & Typography System', description: 'Defined hierarchy, accessibility contrast rules, and digital web font pairings.' },
        { title: 'Tone of Voice & Messaging Guide', description: 'Clear principles for brand copy, elevator pitch, and customer service tone.' },
        { title: 'Print & Digital Collateral', description: 'Business cards, packaging guidelines, signage specs, and social media templates.' },
        { title: 'Brand Guidelines Playbook', description: 'A comprehensive PDF handbook empowering your internal team and partners.' }
      ],
      process: [
        { step: 1, title: 'Discovery & Positioning', description: 'We uncover your core strengths, local rivals, and audience emotional triggers.' },
        { step: 2, title: 'Visual Concept Exploration', description: 'We present 3 unique design directions with mood boards and logo concepts.' },
        { step: 3, title: 'Refinement & Asset Generation', description: 'We refine the winning concept and generate production-ready vector assets.' },
        { step: 4, title: 'Brand Book Delivery', description: 'We package all assets, guidelines, and templates for effortless implementation.' }
      ]
    }
  ];

  getCategories(): CreativeCategory[] {
    return this.categories;
  }

  getCategoryBySlug(slug: string): CreativeCategory | undefined {
    return this.categories.find(c => c.slug === slug);
  }

  getShortFilmSamples(): ShortFilmSample[] {
    return this.shortFilms;
  }

  getPhotoshootStyles(): PhotoshootStyle[] {
    return this.photoshootStyles;
  }

  getAllServices(): ServiceItem[] {
    return this.services;
  }

  getServiceBySlug(slug: string): ServiceItem | undefined {
    return this.services.find(s => s.slug === slug);
  }
}
