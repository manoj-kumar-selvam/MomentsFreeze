import { Injectable } from '@angular/core';
import { ServiceItem } from '../models/service.model';

@Injectable({
  providedIn: 'root'
})
export class ServiceDataService {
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
      roiHighlight: 'Average 180% surge in Google Maps discovery clicks within 90 days.',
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
      roiHighlight: 'Up to 340% increase in profile visits and direct message inquiries.',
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
      roiHighlight: 'Average return on ad spend (ROAS) of 4.2x within 60 days.',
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
      roiHighlight: '5x higher video completion rates and 70% higher trust factor among prospective clients.',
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
      roiHighlight: 'Consistent \$38+ return for every \$1 spent on lifecycle retention.',
      deliverables: [
        { title: 'Automated Lifecycle Sequences', description: 'Welcome series, cart recovery, post-visit feedback, and re-engagement campaigns.' },
        { title: 'Bespoke HTML Email Design', description: 'Mobile-responsive luxury templates matching your dark & gold brand identity.' },
        { title: 'List Segmentation & Hygiene', description: 'Targeting customers by purchase frequency, interests, and activity levels.' },
        { title: 'Deliverability & Domain Protection', description: 'SPF, DKIM, DMARC alignment ensuring 99%+ inbox placement.' },
        { title: 'Revenue Attribution Reporting', description: 'Transparent monthly reporting showing exact dollars generated per send.' }
      ],
      process: [
        { step: 1, title: 'List Audit & Hygiene', description: 'We clean outdated contacts and verify sending domain authentication.' },
        { step: 2, title: 'Template Crafting', description: 'We design custom responsive templates that look stunning in dark mode.' },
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
      roiHighlight: 'Immediate 40%+ increase in perceived value, supporting higher pricing and premium customer acquisition.',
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

  getAllServices(): ServiceItem[] {
    return this.services;
  }

  getServiceBySlug(slug: string): ServiceItem | undefined {
    return this.services.find(s => s.slug === slug);
  }
}
