/**
 * Purpose: Supplies the 3 main Creative Pillars, 6 digital marketing sub-services, 9 Short Films video samples, and 4 Photoshoot packages.
 * Impact if changed: Editing slugs, images, or video lists changes the Home pillar cards and /services/:slug pages (ServiceDetailComponent, ServicesListComponent).
 */
import { Injectable } from '@angular/core';
import { ServiceItem, CreativeCategory, ShortFilmSample, PhotoshootStyle } from '../models/service.model';

@Injectable({
  providedIn: 'root'
})
export class ServiceDataService {
  /**
   * Six Core Services displayed in Home (#services) and routed via /services/:slug
   */
  private readonly categories: CreativeCategory[] = [
    {
      id: 'cat-digital-marketing',
      slug: 'digital-marketing',
      title: 'Digital Marketing & Ads',
      tagline: 'Clear Strategy, Google & Meta Ads & Local Growth',
      shortDesc: 'Bring more local visitors, enquiries, and steady sales through SEO, Google and Meta ads, and engaging social reels.',
      fullDesc: 'We help local businesses get discovered online and turn views into real visits. From setting up your Google Business Profile and running targeted ads to creating scroll-stopping reels, every campaign is built in simple, measurable steps.',
      iconSvg: 'M3 3v18h18M7 16l4-4 4 4 5-6M17 10h3v3',
      imageUrl: 'assets/photos/services/digital-marketing.jpg',
      targetSectionId: 'service-digital-marketing',
      highlights: ['Google & Meta Paid Ads', 'Google Maps & Local SEO', 'Full-Funnel Growth Strategy'],
      clientWork: [
        {
          clientName: 'Olive Cafe',
          industry: 'Cafe & Dining',
          projectTitle: 'Cafe Promo Reel & Social Marketing Content',
          metric: '4K Reel',
          metricLabel: '9:16 Social Ad & Instagram Cut (0:41)',
          description: 'Created a fresh kitchen and food promo reel designed to grab attention on Instagram Reels and bring nearby cafe visitors through local ads.',
          imageUrl: 'assets/photos/posters/olive-cafe.jpg',
          videoUrl: 'assets/videos/demos/CAFE/Olive cafe.mp4',
          aspectRatio: '9:16',
          deliverables: ['4K Vertical Reel', 'Food & Kitchen Clips', 'Instagram Ad Ready']
        },
        {
          clientName: 'Ice Cream Shop',
          industry: 'Ice Cream & Food',
          projectTitle: 'Presenter Store Video & Menu Showcase',
          metric: '4K Cut',
          metricLabel: 'Engaging 1:31 Vertical Store Reel',
          description: 'Produced an easy-to-watch presenter reel introducing top ice cream flavours and friendly service so local viewers feel confident dropping in.',
          imageUrl: 'assets/photos/posters/ice-cream-shop.jpg',
          videoUrl: 'assets/videos/demos/ICE CREAM SHOPS/final content ice.mp4',
          aspectRatio: '9:16',
          deliverables: ['Presenter Script & Audio', 'Close-Up Dessert Shots', 'Social Feed Ready']
        },
        {
          clientName: 'McKingston Salon',
          industry: 'Salon & Beauty',
          projectTitle: 'Local Grooming Brand Film & Reel Package',
          metric: '4K Reel',
          metricLabel: 'Precision Cut & Shop Tour (0:45)',
          description: 'Highlighted real haircuts, clean grooming setups, and shop atmosphere in crisp 4K video built for Instagram discovery and Google Business updates.',
          imageUrl: 'assets/photos/posters/mckinston-salon.jpg',
          videoUrl: 'assets/videos/demos/SALOONS/mckinston.mp4',
          aspectRatio: '9:16',
          deliverables: ['4K Haircut Action Reel', 'Shop Interior Shots', 'Local Ad Creatives']
        }
      ]
    },
    {
      id: 'cat-reels-videos',
      slug: 'reels-and-videos',
      title: 'Reels & Brand Videos',
      tagline: 'Crisp Video Storytelling That Connects',
      shortDesc: 'Brand promo videos, campus showcases, and full-clarity vertical reels shot on location for websites and social media.',
      fullDesc: 'Great businesses deserve real, honest video that shows what makes them special. Our crew comes to your space with cinema cameras, lighting, and clean audio gear to produce widescreen brand videos and vertical social reels with zero quality loss.',
      iconSvg: 'M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z',
      imageUrl: 'assets/photos/posters/college-landscape.jpg',
      targetSectionId: 'service-reels-videos',
      highlights: ['Full-Clarity Master Exports', 'Clean Sound & Colour Grade', '16:9 Brand Videos & 9:16 Reels'],
      clientWork: [
        {
          clientName: 'College',
          industry: 'Education',
          projectTitle: 'College Campus Showcase Film',
          metric: '4K 16:9',
          metricLabel: '0:45 Widescreen Campus Film',
          description: 'Filmed everyday classroom focus, campus architecture, and student life in full 4K landscape resolution for the college website and admissions.',
          imageUrl: 'assets/photos/posters/college-landscape.jpg',
          videoUrl: 'assets/videos/demos/COLLEGE KCS/Colllege landscape.mp4',
          aspectRatio: '16:9',
          deliverables: ['4K Widescreen Master', 'Classroom & Campus B-Roll', 'Smooth Pacing & Grading']
        },
        {
          clientName: 'College',
          industry: 'Education',
          projectTitle: 'Orientation Day & Student Event Reels',
          metric: '2 Reels',
          metricLabel: '4K Orientation (0:31) + Split Grid (0:40)',
          description: 'Captured student energy during orientation sessions and edited both a clean event recap and a fast split-grid social reel.',
          imageUrl: 'assets/photos/posters/college-orientation.jpg',
          videoUrl: 'assets/videos/demos/COLLEGE KCS/orientations.mp4',
          aspectRatio: '9:16',
          deliverables: ['Event Coverage Shoot', 'Split-Screen Student Cut', 'Instagram & WhatsApp Formats']
        },
        {
          clientName: 'Model Reel',
          industry: 'Fashion & Talent',
          projectTitle: 'Outdoor & Creative Model Reel Series',
          metric: '3 Cuts',
          metricLabel: '4K Portrait Reel + Collage + 16:9 Cut',
          description: 'Produced both natural golden-hour portrait reels and stylized mixed-media collage edits for personal talent portfolios.',
          imageUrl: 'assets/photos/posters/model-reel-1.jpg',
          videoUrl: 'assets/videos/demos/MODEL REEL/finalswe_1.mp4',
          aspectRatio: '9:16',
          deliverables: ['Natural Light Portraits', 'Stylized Motion Collage', 'Widescreen Showreel Cut']
        }
      ]
    },
    {
      id: 'cat-photoshoot',
      slug: 'photoshoot',
      title: 'Commercial Photoshoot',
      tagline: 'Clean Food, Interior & Portrait Photography',
      shortDesc: 'Sharp product photos, welcoming store interiors, and natural portraits that make your business look trustworthy online.',
      fullDesc: 'Good photos build instant trust before a customer even calls you. We shoot high-resolution photos tailored for your website, Google Business listing, menus, and social posts.',
      iconSvg: 'M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2zM12 17a4 4 0 100-8 4 4 0 000 8z',
      imageUrl: 'assets/photos/posters/model-reel-kavi.jpg',
      targetSectionId: 'service-photoshoot',
      highlights: ['Food & Cafe Photography', 'Shop & Campus Spaces', 'Model & Team Portraits'],
      clientWork: [
        {
          clientName: 'Olive Cafe & Dessert Bar',
          industry: 'Cafe & Dining',
          projectTitle: 'Food, Kitchen & Sundae Visuals',
          metric: 'Full Set',
          metricLabel: 'High-Resolution Menu & Social Frames',
          description: 'Close-up kitchen cooking frames and appetizing sundae shots designed for menus, food delivery apps, and local Instagram ads.',
          imageUrl: 'assets/photos/posters/olive-cafe-alt.jpg',
          deliverables: ['Close-Up Dish Shots', 'Warm Cafe Mood Frames', 'Social Media Sizes']
        },
        {
          clientName: 'McKingston Salon',
          industry: 'Salon & Beauty',
          projectTitle: 'Salon Interior & Barber Action Frames',
          metric: 'On-Site',
          metricLabel: 'Sharp Haircut & Interior Captures',
          description: 'Warm brick-wall salon lighting, tidy grooming counters, and close-up barber action shots ready for Google Maps and flyers.',
          imageUrl: 'assets/photos/posters/mckinston-salon-alt.jpg',
          deliverables: ['Salon Station Photos', 'Grooming Action Shots', 'Web & Print Files']
        },
        {
          clientName: 'Model Reel',
          industry: 'Fashion & Talent',
          projectTitle: 'Outdoor & Editorial Model Lookbook',
          metric: 'Lookbook',
          metricLabel: 'Outdoor Daylight & Studio Collage',
          description: 'Natural location portraits paired with creative monochrome collage treatments built for talent portfolios and personal branding.',
          imageUrl: 'assets/photos/posters/model-reel-kavi.jpg',
          deliverables: ['Outdoor Location Stills', 'Styled Wardrobe Portraits', 'High-Res Digital Masters']
        }
      ]
    },
    {
      id: 'cat-seo',
      slug: 'seo',
      title: 'SEO & Google Maps',
      tagline: 'Rank Higher When Nearby Customers Search',
      shortDesc: 'Show up higher on Google Search and Google Maps with clean local SEO, Google Business updates, and keyword structure.',
      fullDesc: 'We optimize your Google Business Profile, website headings, and local keywords so nearby customers discover and call you first.',
      iconSvg: 'M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0zM12 13a3 3 0 100-6 3 3 0 000 6z',
      imageUrl: 'assets/photos/services/seo.jpg',
      targetSectionId: 'service-seo',
      highlights: ['Google Business Profile Setup', 'Local Search Keywords', 'Technical Site Health']
    },
    {
      id: 'cat-social-media',
      slug: 'social-media',
      title: 'Social Media Management',
      tagline: 'Consistent Reels, Posts & Audience Growth',
      shortDesc: 'Keep your Instagram and Facebook active with on-site reel shoots, planned calendars, clean graphics, and captions.',
      fullDesc: 'From shooting reels at your location to designing cohesive carousels and scheduling posts, we keep your social profiles lively.',
      iconSvg: 'M18 8a3 3 0 100-6 3 3 0 000 6zM6 15a3 3 0 100-6 3 3 0 000 6zM18 22a3 3 0 100-6 3 3 0 000 6zM8.59 13.51l6.83 3.98M15.41 6.51l-6.82 3.98',
      imageUrl: 'assets/photos/services/social-media.jpg',
      targetSectionId: 'service-social-media',
      highlights: ['On-Site Reel Shoots', 'Monthly Posting Calendar', 'Clear Captions & Hooks']
    },
    {
      id: 'cat-web-design',
      slug: 'web-design-development',
      title: 'Web Design & Web Applications',
      tagline: 'Modern Websites & Custom Web Apps',
      shortDesc: 'Fast, mobile-friendly websites and custom web applications engineered to showcase your work and convert visitors.',
      fullDesc: 'We build responsive websites, landing pages, and interactive web applications tailored to showcase your brand cleanly.',
      iconSvg: 'M3 5a2 2 0 012-2h14a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5zM3 9h18M9 21V9',
      imageUrl: 'assets/photos/services/web-design-app.jpg',
      targetSectionId: 'service-web-design',
      highlights: ['Responsive Brand Websites', 'Custom Web Applications', 'Fast Mobile & SEO Setup']
    }
  ];

  /**
   * Real Film & Reel Showcases for the Short Films Page
   */
  private readonly shortFilms: ShortFilmSample[] = [
    {
      title: 'College — Campus Showcase Film',
      client: 'College',
      duration: '0:45 min',
      category: '4K Widescreen Film (16:9)',
      thumbnailUrl: 'assets/photos/posters/college-landscape.jpg',
      videoUrl: 'assets/videos/demos/COLLEGE KCS/Colllege landscape.mp4',
      aspectRatio: '16:9',
      description: '4K horizontal short film capturing real classroom learning and everyday college atmosphere.'
    },
    {
      title: 'Olive Cafe — Food & Kitchen Reel',
      client: 'Olive Cafe',
      duration: '0:41 min',
      category: '4K Vertical Reel (9:16)',
      thumbnailUrl: 'assets/photos/posters/olive-cafe.jpg',
      videoUrl: 'assets/videos/demos/CAFE/Olive cafe.mp4',
      aspectRatio: '9:16',
      description: 'Close-up cooking and cafe moments graded in warm tones for Instagram and local promotions.'
    },
    {
      title: 'Ice Cream Shop — Store Promo Reel',
      client: 'Ice Cream Shop',
      duration: '1:31 min',
      category: '4K Presenter Reel (9:16)',
      thumbnailUrl: 'assets/photos/posters/ice-cream-shop.jpg',
      videoUrl: 'assets/videos/demos/ICE CREAM SHOPS/final content ice.mp4',
      aspectRatio: '9:16',
      description: 'Friendly on-camera presenter walkthrough showcasing popular treats and customer experience.'
    },
    {
      title: 'McKingston Salon — Grooming Reel',
      client: 'McKingston Salon',
      duration: '0:45 min',
      category: '4K Commercial Reel (9:16)',
      thumbnailUrl: 'assets/photos/posters/mckinston-salon.jpg',
      videoUrl: 'assets/videos/demos/SALOONS/mckinston.mp4',
      aspectRatio: '9:16',
      description: 'Fast, clean haircut transitions and salon interior highlights in full 4K clarity.'
    },
    {
      title: 'Model Reel — Beach Portrait Edit',
      client: 'Model Reel',
      duration: '0:41 min',
      category: '4K Portrait Reel (9:16)',
      thumbnailUrl: 'assets/photos/posters/model-reel-1.jpg',
      videoUrl: 'assets/videos/demos/MODEL REEL/finalswe_1.mp4',
      aspectRatio: '9:16',
      description: 'Outdoor saree portrait reel shot in soft natural light with smooth movement.'
    },
    {
      title: 'Model Reel — Creative Collage Edit',
      client: 'Model Reel',
      duration: '0:18 min',
      category: 'Motion Collage Reel (9:16)',
      thumbnailUrl: 'assets/photos/posters/model-reel-kavi.jpg',
      videoUrl: 'assets/videos/demos/MODEL REEL/kavi.mp4',
      aspectRatio: '9:16',
      description: 'Stylized cutout motion edit pairing crisp portraits with colorful illustrated motion.'
    },
    {
      title: 'College — Orientation & Split-Grid Reels',
      client: 'College',
      duration: '0:31 / 0:40 min',
      category: 'Campus Event Reels (9:16)',
      thumbnailUrl: 'assets/photos/posters/college-grid.jpg',
      videoUrl: 'assets/videos/demos/COLLEGE KCS/grid 26.mp4',
      aspectRatio: '9:16',
      description: 'Beat-synced student reels covering orientation welcome talks and multi-frame campus moments.'
    },
    {
      title: 'College — Orientation Highlights',
      client: 'College',
      duration: '0:31 min',
      category: 'Event Highlight Reel (9:16)',
      thumbnailUrl: 'assets/photos/posters/college-orientation.jpg',
      videoUrl: 'assets/videos/demos/COLLEGE KCS/orientations.mp4',
      aspectRatio: '9:16',
      description: 'Clean campus event recap focused on real student reactions and auditorium atmosphere.'
    },
    {
      title: 'Model Reel — Widescreen Lookbook Cut',
      client: 'Model Reel',
      duration: '0:20 min',
      category: 'Portrait Film (16:9)',
      thumbnailUrl: 'assets/photos/posters/model-reel-sequence.jpg',
      videoUrl: 'assets/videos/demos/MODEL REEL/Sequence 01.mp4',
      aspectRatio: '16:9',
      description: 'Crisp horizontal outdoor sequence built for showreels, banners, and portfolio headers.'
    }
  ];

  /**
   * Photography Styles & Packages for Photoshoot Section
   */
  private readonly photoshootStyles: PhotoshootStyle[] = [
    {
      title: 'Food, Cafe & Product',
      subtitle: 'Menus, Kitchen Action & Dessert Shots',
      description: 'Natural-light and studio-lit photography made to make your dishes, drinks, and retail items look delicious and inviting.',
      imageUrl: 'assets/photos/posters/olive-cafe-alt.jpg',
      deliverables: ['High-res food & product photos', 'Close-up preparation shots', 'Clean crops for menus & Swiggy/Zomato']
    },
    {
      title: 'Spaces, Campuses & Stores',
      subtitle: 'Cafes, Salons, Colleges & Showrooms',
      description: 'Clear, welcoming wide-angle and detail photos that help new customers feel comfortable visiting your place.',
      imageUrl: 'assets/photos/posters/mckinston-salon-alt.jpg',
      deliverables: ['Balanced indoor lighting', 'Exterior & interior hero shots', 'Ready for Google Maps & websites']
    },
    {
      title: 'Model & Personal Portraits',
      subtitle: 'Outdoor Shoots & Creative Edits',
      description: 'Relaxed, well-framed portraits and model reels that highlight confidence, style, and personality.',
      imageUrl: 'assets/photos/posters/model-reel-1.jpg',
      deliverables: ['Natural outdoor lighting', 'Wardrobe & pose guidance', 'Full-resolution retouched files']
    },
    {
      title: 'Events & Real Moments',
      subtitle: 'Orientations, Openings & Behind the Scenes',
      description: 'Candid photos from your college events, store launches, and customer interactions with zero staged stiffness.',
      imageUrl: 'assets/photos/posters/college-orientation.jpg',
      deliverables: ['Full event coverage', 'Candid speaker & crowd frames', 'Quick turnaround for social posting']
    }
  ];

  /**
   * The 6 Digital Marketing Sub-Services (Plain, Clear English)
   */
  private readonly services: ServiceItem[] = [
    {
      id: 'srv-seo',
      slug: 'seo',
      title: 'Search Engine Optimization (SEO)',
      shortDescription: 'Show up higher on Google Search and Google Maps when nearby customers look for what you offer.',
      fullDescription: 'We make it simple for local customers to find your business first. From updating your Google Business Profile and improving website speed to fixing page titles and local keywords, we help bring steady organic visits without paying for every click.',
      iconSvg: 'M12 2a10 10 0 100 20 10 10 0 000-20zm1 14.93V17a1 1 0 11-2 0v-.07A7.003 7.003 0 015.07 11H5a1 1 0 110-2h.07A7.003 7.003 0 0111 3.07V3a1 1 0 112 0v.07A7.003 7.003 0 0118.93 9H19a1 1 0 110 2h-.07A7.003 7.003 0 0113 16.93zM12 7a4 4 0 100 8 4 4 0 000-8z',
      heroImage: 'assets/photos/posters/college-landscape.jpg',
      targetAudience: 'Cafes, salons, colleges, retail shops, and local service businesses that want more walk-ins and calls.',
      roiHighlight: 'Higher local visibility on Google Search and Google Maps',
      deliverables: [
        { title: 'Google Business Profile Setup', description: 'Complete categories, fresh real photos, accurate hours, and map pins.' },
        { title: 'Local Search Keywords', description: 'Clean page headings, meta titles, and neighborhood service pages.' },
        { title: 'Technical Site Health', description: 'Fast mobile loading, sitemap setup, and clean indexing tags.' },
        { title: 'Competitor Check', description: 'Clear look at what people search in your city and how to outrank nearby listings.' },
        { title: 'Simple Monthly Reports', description: 'Easy-to-read updates showing search impressions, calls, and direction clicks.' }
      ],
      process: [
        { step: 1, title: 'Website & Maps Check', description: 'We check your current Google listing, speed, and search errors.' },
        { step: 2, title: 'On-Page Cleanup', description: 'We fix page titles, descriptions, headings, and structured data.' },
        { step: 3, title: 'Local Listing Alignment', description: 'We make your name, address, and phone number match everywhere.' },
        { step: 4, title: 'Monthly Updates', description: 'Fresh content, photo uploads, and rank checks every month.' }
      ]
    },
    {
      id: 'srv-social',
      slug: 'social-media',
      title: 'Social Media Management',
      shortDescription: 'Keep your Instagram and Facebook active with real reels, clean design, and regular local engagement.',
      fullDescription: 'Instead of posting random photos or leaving your page quiet for weeks, our team visits your business, films authentic reels and photos, writes clear captions, and keeps your profile looking lively and trustworthy.',
      iconSvg: 'M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3V2z',
      heroImage: 'assets/photos/posters/olive-cafe.jpg',
      targetAudience: 'Cafes, ice cream shops, salons, colleges, and lifestyle brands.',
      roiHighlight: 'Consistent weekly reels and posts built from your real space',
      deliverables: [
        { title: 'On-Site Reel Shoots', description: 'Our crew films real dishes, customers, events, and team moments at your location.' },
        { title: 'Monthly Posting Calendar', description: 'Planned schedule of reels, carousels, and stories approved by you beforehand.' },
        { title: 'Clear Captions & Hooks', description: 'Plain, friendly writing that tells viewers what you offer and how to reach you.' },
        { title: 'Reply & DM Guidance', description: 'Helping turn comments and story replies into WhatsApp messages or bookings.' },
        { title: 'Reach & Views Tracking', description: 'Clear monthly summary of top reels, reach, and audience response.' }
      ],
      process: [
        { step: 1, title: 'Page Review', description: 'We look at your existing Instagram/Facebook page and local audience.' },
        { step: 2, title: 'Shoot Day', description: 'We film multiple short reels and photo stills in one well-planned visit.' },
        { step: 3, title: 'Editing & Scheduling', description: 'Crisp full-clarity edits, clean titles, and scheduled posting at active hours.' },
        { step: 4, title: 'Review & Improve', description: 'We see which reels perform best and make more of what your viewers enjoy.' }
      ]
    },
    {
      id: 'srv-ads',
      slug: 'google-ads-ppc',
      title: 'Google Ads & Paid Advertising',
      shortDescription: 'Focused Google Search and Meta (Instagram & Facebook) ads designed to bring real calls and messages.',
      fullDescription: 'Do not waste money just clicking "Boost Post". We set up clear ad campaigns on Google Search and Meta aimed strictly at people near your business who are ready to message, call, or visit.',
      iconSvg: 'M3 3v18h18M7 16l4-4 4 4 5-6',
      heroImage: 'assets/photos/posters/mckinston-salon.jpg',
      targetAudience: 'Colleges, salons, cafes, local shops, and service providers wanting faster leads.',
      roiHighlight: 'Clear ad spend tracking with direct WhatsApp, call, and form leads',
      deliverables: [
        { title: 'Google Search Campaigns', description: 'Show your ad right when someone searches for your service nearby.' },
        { title: 'Instagram & Facebook Video Ads', description: 'Use your crisp 4K reels as ads instead of boring stock banners.' },
        { title: 'WhatsApp & Form Funnels', description: 'Direct clicks straight to your WhatsApp or quick booking form.' },
        { title: 'Lead Cost Tracking', description: 'Know exactly how much each enquiry costs so budget never goes to waste.' },
        { title: 'Weekly Ad Checks', description: 'Pause weak ads early and put more budget behind the top performers.' }
      ],
      process: [
        { step: 1, title: 'Goal & Tracking Setup', description: 'Set up Meta Pixel and Google conversion tracking before spending a rupee.' },
        { step: 2, title: 'Location & Audience Pick', description: 'Focus on your real service radius and customer interests.' },
        { step: 3, title: 'Reel & Copy Launch', description: 'Launch 2 to 3 clean ad variations using real videos and simple offers.' },
        { step: 4, title: 'Daily Monitoring', description: 'Adjust bids, audiences, and hooks based on real enquiries.' }
      ]
    },
    {
      id: 'srv-content',
      slug: 'content-marketing',
      title: 'Content & Visual Production',
      shortDescription: 'Full-clarity 4K promotional videos, social reels, and honest brand stories shot cleanly on location.',
      fullDescription: 'Moments Freeze started with camera craft at its core. We handle planning, filming, lighting, audio recording, colour grading, and clean final delivery so your videos look sharp across big screens and phones alike.',
      iconSvg: 'M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z',
      heroImage: 'assets/photos/posters/ice-cream-shop.jpg',
      targetAudience: 'Cafes, colleges, ice cream shops, salons, and individual model/talent portfolios.',
      roiHighlight: 'Full 4K master exports and 9:16 vertical reels with zero blurry compression',
      deliverables: [
        { title: '4K Widescreen Brand Films', description: 'Campus films, business introductions, and story-led commercials.' },
        { title: '9:16 Vertical Reels', description: 'Sharp vertical cuts sized properly for Instagram Reels and YouTube Shorts.' },
        { title: 'On-Location Still Photography', description: 'Food, store interior, and portrait photography shot on the same visit.' },
        { title: 'Clear Voice & Audio Mix', description: 'Clean wireless mic recording for presenters, founders, and interviews.' },
        { title: 'Full Usage Files', description: 'Clean exported masters ready for social, YouTube, websites, and displays.' }
      ],
      process: [
        { step: 1, title: 'Quick Call & Shot List', description: 'Agree on key scenes, people, and locations before shoot day.' },
        { step: 2, title: 'On-Location Filming', description: 'Arrive with camera, gimbal, lighting, and audio gear ready to roll.' },
        { step: 3, title: 'Editing & Colour Grade', description: 'Clean pacing, natural colours, crisp titles, and licensed music.' },
        { step: 4, title: 'Final Full-Clarity Delivery', description: 'Receive both horizontal and vertical files ready to publish.' }
      ]
    },
    {
      id: 'srv-email',
      slug: 'email-marketing',
      title: 'Email & Customer Retention',
      shortDescription: 'Stay in touch with past visitors and enquiries through clean newsletters and seasonal offers.',
      fullDescription: 'Bringing a customer back costs far less than finding a new one. We help you organize customer contacts and send simple, helpful emails and updates that keep your brand top of mind.',
      iconSvg: 'M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z',
      heroImage: 'assets/photos/posters/olive-cafe-alt.jpg',
      targetAudience: 'Retail stores, cafes, colleges, salons, and growing customer lists.',
      roiHighlight: 'Keep past customers coming back for new launches and seasonal offers',
      deliverables: [
        { title: 'Welcome & Thank-You Emails', description: 'Friendly automatic replies whenever someone submits an enquiry.' },
        { title: 'Clean Mobile Layouts', description: 'Readable emails with your logo, colours, and photos that open properly on phones.' },
        { title: 'List Organization', description: 'Group leads, alumni, or regular visitors cleanly so people get relevant news.' },
        { title: 'Seasonal Announcements', description: 'Simple campaigns for admissions, festive specials, or new store openings.' },
        { title: 'Open & Click Summary', description: 'See who opened and clicked so you know what topics work best.' }
      ],
      process: [
        { step: 1, title: 'Contact Review', description: 'Organize existing customer or student enquiries safely.' },
        { step: 2, title: 'Template Design', description: 'Create a simple branded email format matching your site.' },
        { step: 3, title: 'Follow-Up Setup', description: 'Connect enquiry forms to prompt confirmation emails.' },
        { step: 4, title: 'Regular Check-Ins', description: 'Send helpful seasonal updates without spamming your list.' }
      ]
    },
    {
      id: 'srv-web-design',
      slug: 'web-design-development',
      title: 'Web Design & Web Applications',
      shortDescription: 'Fast, responsive websites and custom web applications designed around your real brand visuals and customer journeys.',
      fullDescription: 'Your website is your digital showroom. We design and develop modern business websites, portfolio showcases, and custom interactive web applications that load fast on mobile and turn visitors into WhatsApp or form enquiries.',
      iconSvg: 'M4 5a1 1 0 011-1h14a1 1 0 011 1v10a1 1 0 01-1 1H5a1 1 0 01-1-1V5zm4 14h8m-4-3v3',
      heroImage: 'assets/photos/services/web-design-app.jpg',
      targetAudience: 'Growing businesses, cafes, colleges, salons, and brands wanting a sharper web presence or custom portal.',
      roiHighlight: 'Fast mobile-first websites and web apps built around your real work',
      deliverables: [
        { title: 'Custom Website UI/UX Design', description: 'Clean responsive pages tailored to your brand identity and visual style.' },
        { title: 'Web Application Development', description: 'Interactive portals, booking flows, and scalable frontend architectures.' },
        { title: 'Real Media & Video Integration', description: 'Showcase your reels, photos, and case studies smoothly without slow loading.' },
        { title: 'SEO & Accessibility Ready', description: 'Semantic structure, clean meta tags, and mobile-first performance.' },
        { title: 'WhatsApp & Inquiry Flows', description: 'Direct call, WhatsApp, and quick-brief integrations built for enquiries.' }
      ],
      process: [
        { step: 1, title: 'Scope & Architecture', description: 'Understand your business goals, key pages, and user journey.' },
        { step: 2, title: 'Design & Layout', description: 'Craft clean layouts matching your brand colours, logo, and photography.' },
        { step: 3, title: 'Build & Testing', description: 'Engineer responsive components tested across desktop, tablet, and mobile.' },
        { step: 4, title: 'Launch & Handoff', description: 'Deploy cleanly with analytics, SEO tags, and ongoing support.' }
      ]
    },
    {
      id: 'srv-branding',
      slug: 'branding',
      title: 'Brand Identity & Visual Guidelines',
      shortDescription: 'Clean logos, consistent colours, and cohesive brand kits built so customers immediately trust your business.',
      fullDescription: 'Before running ads, your brand needs a clear look and simple message. We design logos, visual style guides, and cohesive brand assets that unify your social media, website, and print materials.',
      iconSvg: 'M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01',
      heroImage: 'assets/photos/posters/model-reel-sequence.jpg',
      targetAudience: 'New shops launching or existing businesses ready for a sharper brand identity.',
      roiHighlight: 'Clean visual identity built around your real business personality',
      deliverables: [
        { title: 'Logo & Watermark Files', description: 'Clean logos and video watermarks for reels, web, and print.' },
        { title: 'Colour & Font Guide', description: 'Consistent fonts and colours across social posts, menus, and packaging.' },
        { title: 'Clear Messaging Copy', description: 'Honest, easy-to-read copy explaining what you do and how to reach you.' },
        { title: 'Social Profile Kits', description: 'Ready-to-use profile covers, highlight icons, and templates.' },
        { title: 'Print & Menu Assets', description: 'Consistent visual layouts for store cards, flyers, and menus.' }
      ],
      process: [
        { step: 1, title: 'Brand Chat', description: 'Understand your business style, customers, and local competition.' },
        { step: 2, title: 'Design Directions', description: 'Review clean logo and layout options together.' },
        { step: 3, title: 'Refinement', description: 'Adjust colours, fonts, and layouts based on your feedback.' },
        { step: 4, title: 'Final Handoff', description: 'Deliver all logo files, brand colours, and templates.' }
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