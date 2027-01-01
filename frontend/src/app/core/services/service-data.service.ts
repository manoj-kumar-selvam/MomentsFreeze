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
      tagline: 'Google Ads, Meta Ads & Local Search',
      shortDesc: 'Reach nearby customers with targeted Google and Meta ads, local SEO, and reels filmed at your business.',
      fullDesc: 'We help local businesses show up where people search and scroll. We update your Google Business Profile, run ads using footage from your own shoots, and report real enquiries.',
      iconSvg: 'M3 3v18h18M7 16l4-4 4 4 5-6M17 10h3v3',
      imageUrl: 'assets/photos/services/digital-marketing.jpg',
      targetSectionId: 'service-digital-marketing',
      highlights: ['Google & Meta Ads', 'Google Maps & Local SEO', 'Clear Enquiry Tracking'],
      clientWork: [
        {
          clientName: 'Olive Cafe',
          industry: 'Cafe & Dining',
          projectTitle: 'Cafe Promo Reel & Social Ad Cut',
          metric: '4K Reel',
          metricLabel: '9:16 Instagram & Ad Cut (0:41)',
          description: 'Filmed kitchen prep and finished dishes in warm light, cut into a 41-second vertical reel for Instagram and local ad campaigns.',
          imageUrl: 'assets/photos/posters/olive-cafe.jpg',
          videoUrl: 'assets/videos/demos/CAFE/Olive cafe.mp4',
          aspectRatio: '9:16',
          deliverables: ['4K Vertical Reel', 'Food & Kitchen Clips', 'Ad-Ready Cut']
        },
        {
          clientName: 'Ice Cream Shop',
          industry: 'Ice Cream & Food',
          projectTitle: 'Presenter Store Video & Menu Showcase',
          metric: '4K Cut',
          metricLabel: '1:31 Vertical Store Reel',
          description: 'Shot a 1:31 presenter walkthrough covering popular flavors and the counter, with wireless mic audio and close-up scoops.',
          imageUrl: 'assets/photos/posters/ice-cream-shop.jpg',
          videoUrl: 'assets/videos/demos/ICE CREAM SHOPS/final content ice.mp4',
          aspectRatio: '9:16',
          deliverables: ['Presenter Script & Audio', 'Close-Up Dessert Shots', 'Social Feed Cut']
        },
        {
          clientName: 'McKingston Salon',
          industry: 'Salon & Beauty',
          projectTitle: 'Salon Promo Film & Reel Cut',
          metric: '4K Reel',
          metricLabel: 'Haircut & Shop Tour (0:45)',
          description: 'Captured haircut details, tools, and the brick-wall shop interior in a 45-second vertical reel for Instagram and Google Maps.',
          imageUrl: 'assets/photos/posters/mckinston-salon.jpg',
          videoUrl: 'assets/videos/demos/SALOONS/mckinston.mp4',
          aspectRatio: '9:16',
          deliverables: ['4K Haircut Reel', 'Shop Interior Shots', 'Local Ad Cuts']
        }
      ]
    },
    {
      id: 'cat-reels-videos',
      slug: 'reels-and-videos',
      title: 'Reels & Brand Videos',
      tagline: 'Brand Videos & Vertical Reels',
      shortDesc: 'Promo videos, campus films, and vertical social reels filmed on location for your website and Instagram.',
      fullDesc: 'Our crew brings cinema cameras, lighting, and wireless audio gear to your space to film widescreen brand videos and vertical reels that look sharp on phones and big screens.',
      iconSvg: 'M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z',
      imageUrl: 'assets/photos/posters/college-landscape.jpg',
      targetSectionId: 'service-reels-videos',
      highlights: ['High-Res Master Files', 'Clean Audio & Color', '16:9 Web & 9:16 Social Cuts'],
      clientWork: [
        {
          clientName: 'College',
          industry: 'Education',
          projectTitle: 'College Campus Showcase Film',
          metric: '4K 16:9',
          metricLabel: '0:45 Widescreen Campus Film',
          description: 'Filmed classrooms, buildings, and daily student life in 4K widescreen for the college website and admissions use.',
          imageUrl: 'assets/photos/posters/college-landscape.jpg',
          videoUrl: 'assets/videos/demos/COLLEGE KCS/Colllege landscape.mp4',
          aspectRatio: '16:9',
          deliverables: ['4K Widescreen Master', 'Classroom & Campus B-Roll', 'Color Grade & Pacing']
        },
        {
          clientName: 'College',
          industry: 'Education',
          projectTitle: 'Orientation Day & Student Event Reels',
          metric: '2 Reels',
          metricLabel: 'Orientation (0:31) + Split Grid (0:40)',
          description: 'Recorded auditorium sessions and student arrivals, edited into a 31-second recap and a 40-second split-grid social reel.',
          imageUrl: 'assets/photos/posters/college-orientation.jpg',
          videoUrl: 'assets/videos/demos/COLLEGE KCS/orientations.mp4',
          aspectRatio: '9:16',
          deliverables: ['Event Coverage Shoot', 'Split-Screen Student Cut', 'Instagram & WhatsApp Cuts']
        },
        {
          clientName: 'Model Reel',
          industry: 'Fashion & Talent',
          projectTitle: 'Outdoor & Creative Model Reel Series',
          metric: '3 Cuts',
          metricLabel: 'Portrait Reel + Collage + 16:9 Cut',
          description: 'Shot outdoor daylight portrait reels and a mixed-media collage edit for talent portfolios.',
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
      tagline: 'Food, Space & Portrait Photography',
      shortDesc: 'Food, product, interior, and portrait photos sized for menus, websites, Google Maps, and social media.',
      fullDesc: 'Customers look at photos before deciding to visit. We shoot sharp, well-lit stills for your menu, website, Google listing, and Instagram.',
      iconSvg: 'M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2zM12 17a4 4 0 100-8 4 4 0 000 8z',
      imageUrl: 'assets/photos/posters/model-reel-kavi.jpg',
      targetSectionId: 'service-photoshoot',
      highlights: ['Food & Cafe Photos', 'Shop & Campus Spaces', 'Model & Team Portraits'],
      clientWork: [
        {
          clientName: 'Olive Cafe & Dessert Bar',
          industry: 'Cafe & Dining',
          projectTitle: 'Food, Kitchen & Sundae Visuals',
          metric: 'Full Set',
          metricLabel: 'High-Res Menu & Social Frames',
          description: 'Close-up cooking frames and sundae photos sized for printed menus, delivery apps, and local Instagram ads.',
          imageUrl: 'assets/photos/posters/olive-cafe-alt.jpg',
          deliverables: ['Close-Up Dish Shots', 'Warm Cafe Frames', 'Social Media Sizes']
        },
        {
          clientName: 'McKingston Salon',
          industry: 'Salon & Beauty',
          projectTitle: 'Salon Interior & Barber Action Frames',
          metric: 'On-Site',
          metricLabel: 'Haircut & Interior Captures',
          description: 'Brick-wall salon lighting, grooming counters, and close-up barber action frames ready for Google Maps and print flyers.',
          imageUrl: 'assets/photos/posters/mckinston-salon-alt.jpg',
          deliverables: ['Salon Station Photos', 'Grooming Action Shots', 'Web & Print Files']
        },
        {
          clientName: 'Model Reel',
          industry: 'Fashion & Talent',
          projectTitle: 'Outdoor & Editorial Model Lookbook',
          metric: 'Lookbook',
          metricLabel: 'Outdoor Daylight & Studio Collage',
          description: 'Location portraits paired with a monochrome collage edit for talent portfolios and personal profiles.',
          imageUrl: 'assets/photos/posters/model-reel-kavi.jpg',
          deliverables: ['Outdoor Location Stills', 'Styled Wardrobe Portraits', 'High-Res Digital Files']
        }
      ]
    },
    {
      id: 'cat-seo',
      slug: 'seo',
      title: 'SEO & Google Maps',
      tagline: 'Get Found on Google Search & Maps',
      shortDesc: 'Update your Google Business Profile, page titles, and local keywords so nearby customers can find you.',
      fullDesc: 'We tighten up your Google Business Profile, page headings, and local search terms so people looking nearby can find and call you.',
      iconSvg: 'M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0zM12 13a3 3 0 100-6 3 3 0 000 6z',
      imageUrl: 'assets/photos/services/seo.jpg',
      targetSectionId: 'service-seo',
      highlights: ['Google Business Profile Setup', 'Local Search Keywords', 'Technical Site Health']
    },
    {
      id: 'cat-social-media',
      slug: 'social-media',
      title: 'Social Media Management',
      tagline: 'Planned Reels, Posts & Scheduling',
      shortDesc: 'Keep Instagram and Facebook active with on-location shoots, a monthly posting plan, graphics, and captions.',
      fullDesc: 'We handle filming, carousel design, captions, and scheduling so your social pages stay active week to week.',
      iconSvg: 'M18 8a3 3 0 100-6 3 3 0 000 6zM6 15a3 3 0 100-6 3 3 0 000 6zM18 22a3 3 0 100-6 3 3 0 000 6zM8.59 13.51l6.83 3.98M15.41 6.51l-6.82 3.98',
      imageUrl: 'assets/photos/services/social-media.jpg',
      targetSectionId: 'service-social-media',
      highlights: ['On-Site Reel Shoots', 'Monthly Posting Calendar', 'Plain Captions & Hooks']
    },
    {
      id: 'cat-web-design',
      slug: 'web-design-development',
      title: 'Web Design & Web Applications',
      tagline: 'Websites & Custom Web Apps',
      shortDesc: 'Fast, mobile-friendly websites and custom web apps built to show your work and make contacting you easy.',
      fullDesc: 'We design and build responsive websites, landing pages, and custom web apps around your photos, videos, and customer flow.',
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
      title: 'College | Campus Showcase Film',
      client: 'College',
      duration: '0:45 min',
      category: '4K Widescreen Film (16:9)',
      thumbnailUrl: 'assets/photos/posters/college-landscape.jpg',
      videoUrl: 'assets/videos/demos/COLLEGE KCS/Colllege landscape.mp4',
      aspectRatio: '16:9',
      description: '4K horizontal film covering classrooms, buildings, and daily campus life.'
    },
    {
      title: 'Olive Cafe | Food & Kitchen Reel',
      client: 'Olive Cafe',
      duration: '0:41 min',
      category: '4K Vertical Reel (9:16)',
      thumbnailUrl: 'assets/photos/posters/olive-cafe.jpg',
      videoUrl: 'assets/videos/demos/CAFE/Olive cafe.mp4',
      aspectRatio: '9:16',
      description: 'Close-up cooking and cafe dishes graded in warm tones for Instagram and local ads.'
    },
    {
      title: 'Ice Cream Shop | Store Promo Reel',
      client: 'Ice Cream Shop',
      duration: '1:31 min',
      category: '4K Presenter Reel (9:16)',
      thumbnailUrl: 'assets/photos/posters/ice-cream-shop.jpg',
      videoUrl: 'assets/videos/demos/ICE CREAM SHOPS/final content ice.mp4',
      aspectRatio: '9:16',
      description: 'Presenter walkthrough covering popular flavors and the shop counter.'
    },
    {
      title: 'McKingston Salon | Grooming Reel',
      client: 'McKingston Salon',
      duration: '0:45 min',
      category: '4K Vertical Reel (9:16)',
      thumbnailUrl: 'assets/photos/posters/mckinston-salon.jpg',
      videoUrl: 'assets/videos/demos/SALOONS/mckinston.mp4',
      aspectRatio: '9:16',
      description: 'Haircut transitions and interior shots filmed inside the shop.'
    },
    {
      title: 'Model Reel | Beach Portrait Edit',
      client: 'Model Reel',
      duration: '0:41 min',
      category: '4K Portrait Reel (9:16)',
      thumbnailUrl: 'assets/photos/posters/model-reel-1.jpg',
      videoUrl: 'assets/videos/demos/MODEL REEL/finalswe_1.mp4',
      aspectRatio: '9:16',
      description: 'Outdoor saree portrait reel shot in soft daylight with smooth movement.'
    },
    {
      title: 'Model Reel | Creative Collage Edit',
      client: 'Model Reel',
      duration: '0:18 min',
      category: 'Motion Collage Reel (9:16)',
      thumbnailUrl: 'assets/photos/posters/model-reel-kavi.jpg',
      videoUrl: 'assets/videos/demos/MODEL REEL/kavi.mp4',
      aspectRatio: '9:16',
      description: 'Cutout motion edit pairing monochrome portraits with illustrated backgrounds.'
    },
    {
      title: 'College | Split-Grid Student Reel',
      client: 'College',
      duration: '0:31 / 0:40 min',
      category: 'Campus Event Reel (9:16)',
      thumbnailUrl: 'assets/photos/posters/college-grid.jpg',
      videoUrl: 'assets/videos/demos/COLLEGE KCS/grid 26.mp4',
      aspectRatio: '9:16',
      description: 'Beat-synced student edit combining welcome talks and multi-frame campus cuts.'
    },
    {
      title: 'College | Orientation Highlights',
      client: 'College',
      duration: '0:31 min',
      category: 'Event Highlight Reel (9:16)',
      thumbnailUrl: 'assets/photos/posters/college-orientation.jpg',
      videoUrl: 'assets/videos/demos/COLLEGE KCS/orientations.mp4',
      aspectRatio: '9:16',
      description: 'Campus event recap focused on student reactions and the auditorium.'
    },
    {
      title: 'Model Reel | Widescreen Lookbook Cut',
      client: 'Model Reel',
      duration: '0:20 min',
      category: 'Portrait Film (16:9)',
      thumbnailUrl: 'assets/photos/posters/model-reel-sequence.jpg',
      videoUrl: 'assets/videos/demos/MODEL REEL/Sequence 01.mp4',
      aspectRatio: '16:9',
      description: 'Horizontal outdoor clip cut for showreels, banners, and portfolio headers.'
    }
  ];

  /**
   * Photography Styles & Packages for Photoshoot Section
   */
  private readonly photoshootStyles: PhotoshootStyle[] = [
    {
      title: 'Food, Cafe & Product',
      subtitle: 'Menus, Kitchen Action & Dessert Shots',
      description: 'Natural and studio-lit shots of dishes, drinks, and retail products sized for menus and delivery apps.',
      imageUrl: 'assets/photos/posters/olive-cafe-alt.jpg',
      deliverables: ['High-res food & product photos', 'Close-up prep shots', 'Crops for menus & Swiggy/Zomato']
    },
    {
      title: 'Spaces, Campuses & Stores',
      subtitle: 'Cafes, Salons, Colleges & Showrooms',
      description: 'Wide-angle and detail photos that show new customers what your space looks like before they visit.',
      imageUrl: 'assets/photos/posters/mckinston-salon-alt.jpg',
      deliverables: ['Balanced indoor lighting', 'Exterior & interior frames', 'Sized for Google Maps & web']
    },
    {
      title: 'Model & Personal Portraits',
      subtitle: 'Outdoor Shoots & Creative Edits',
      description: 'Outdoor portraits and styled frames for talent portfolios and personal profiles.',
      imageUrl: 'assets/photos/posters/model-reel-1.jpg',
      imagePosition: 'center 18%',
      deliverables: ['Daylight location shoots', 'Pose & wardrobe notes', 'High-res retouched files']
    },
    {
      title: 'Events & Real Moments',
      subtitle: 'Orientations, Openings & Behind the Scenes',
      description: 'Candid photos from college events, store openings, and daily moments without stiff posing.',
      imageUrl: 'assets/photos/posters/college-orientation.jpg',
      deliverables: ['Full event coverage', 'Speaker & crowd frames', 'Fast handoff for social posts']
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
      shortDescription: 'Help nearby customers find your listing on Google Search and Google Maps.',
      fullDescription: 'We update your Google Business Profile, improve page speed, and fix titles and local keywords so nearby customers can find your business in organic search results.',
      iconSvg: 'M12 2a10 10 0 100 20 10 10 0 000-20zm1 14.93V17a1 1 0 11-2 0v-.07A7.003 7.003 0 015.07 11H5a1 1 0 110-2h.07A7.003 7.003 0 0111 3.07V3a1 1 0 112 0v.07A7.003 7.003 0 0118.93 9H19a1 1 0 110 2h-.07A7.003 7.003 0 0113 16.93zM12 7a4 4 0 100 8 4 4 0 000-8z',
      heroImage: 'assets/photos/posters/college-landscape.jpg',
      targetAudience: 'Cafes, salons, colleges, retail shops, and local service businesses seeking more calls and walk-ins.',
      roiHighlight: 'Clearer local visibility on Search and Maps',
      deliverables: [
        { title: 'Google Business Profile Setup', description: 'Categories, real photos, accurate hours, and map pin placement.' },
        { title: 'Local Search Keywords', description: 'Page headings, meta titles, and neighborhood service pages.' },
        { title: 'Technical Site Health', description: 'Mobile loading checks, sitemap setup, and indexing tags.' },
        { title: 'Competitor Check', description: 'Review what people search in your city and where nearby listings win.' },
        { title: 'Monthly Reports', description: 'Plain updates showing search impressions, calls, and direction clicks.' }
      ],
      process: [
        { step: 1, title: 'Website & Maps Check', description: 'We audit your Google listing, page speed, and indexing errors.' },
        { step: 2, title: 'On-Page Cleanup', description: 'We fix page titles, descriptions, headings, and structured data.' },
        { step: 3, title: 'Local Listing Alignment', description: 'We match your name, address, and phone number across listings.' },
        { step: 4, title: 'Monthly Updates', description: 'We publish fresh updates, upload photos, and track rankings.' }
      ]
    },
    {
      id: 'srv-social',
      slug: 'social-media',
      title: 'Social Media Management',
      shortDescription: 'Keep Instagram and Facebook active with on-location reels, design, and regular posts.',
      fullDescription: 'Our crew visits your location, films reels and photos, writes plain captions, and schedules posts so your Instagram and Facebook stay active and current.',
      iconSvg: 'M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3V2z',
      heroImage: 'assets/photos/posters/olive-cafe.jpg',
      targetAudience: 'Cafes, ice cream shops, salons, colleges, and lifestyle brands.',
      roiHighlight: 'Weekly reels and posts filmed at your space',
      deliverables: [
        { title: 'On-Site Reel Shoots', description: 'Our crew films dishes, spaces, events, and staff at your location.' },
        { title: 'Monthly Posting Calendar', description: 'A planned schedule of reels, carousels, and stories you approve first.' },
        { title: 'Plain Captions & Hooks', description: 'Direct writing that tells viewers what you offer and how to reach you.' },
        { title: 'Reply & DM Guidance', description: 'Tips for turning comments and story replies into WhatsApp chats or bookings.' },
        { title: 'Reach & Views Tracking', description: 'A monthly summary of top reels, reach, and audience replies.' }
      ],
      process: [
        { step: 1, title: 'Page Review', description: 'We review your current Instagram and Facebook pages and local audience.' },
        { step: 2, title: 'Shoot Day', description: 'We film multiple short reels and stills in one planned visit.' },
        { step: 3, title: 'Editing & Scheduling', description: 'We edit, add titles, and schedule posts during active hours.' },
        { step: 4, title: 'Review & Adjust', description: 'We check which reels perform best and shape next month’s shoot around them.' }
      ]
    },
    {
      id: 'srv-ads',
      slug: 'google-ads-ppc',
      title: 'Google Ads & Paid Advertising',
      shortDescription: 'Targeted Google Search and Meta (Instagram & Facebook) ads built for calls and messages.',
      fullDescription: 'Boosting posts gives you little control over who sees them. We set up Google Search and Meta campaigns focused on people near your business who want to call, message, or visit.',
      iconSvg: 'M3 3v18h18M7 16l4-4 4 4 5-6',
      heroImage: 'assets/photos/posters/mckinston-salon.jpg',
      targetAudience: 'Colleges, salons, cafes, retail shops, and local services.',
      roiHighlight: 'Tracked ad spend tied to WhatsApp, call, and form leads',
      deliverables: [
        { title: 'Google Search Campaigns', description: 'Place your ad when people nearby search for your service.' },
        { title: 'Instagram & Facebook Video Ads', description: 'Run your on-location reels as ads in place of generic banners.' },
        { title: 'WhatsApp & Form Funnels', description: 'Send ad clicks straight to your WhatsApp chat or booking form.' },
        { title: 'Lead Cost Tracking', description: 'Track what each enquiry costs so you see where budget goes.' },
        { title: 'Weekly Ad Checks', description: 'Pause weak ads and shift spend toward top performers.' }
      ],
      process: [
        { step: 1, title: 'Goal & Tracking Setup', description: 'We set up Meta Pixel and Google conversion tracking before spending ad budget.' },
        { step: 2, title: 'Location & Audience Pick', description: 'We focus on your service area and relevant local interests.' },
        { step: 3, title: 'Reel & Copy Launch', description: 'We launch two or three ad variations with real videos and clear offers.' },
        { step: 4, title: 'Ongoing Monitoring', description: 'We adjust bids, audiences, and hooks based on incoming enquiries.' }
      ]
    },
    {
      id: 'srv-content',
      slug: 'content-marketing',
      title: 'Content & Visual Production',
      shortDescription: '4K brand videos, vertical social reels, and still photos shot on location.',
      fullDescription: 'We handle planning, filming, lighting, wireless audio, color grading, and final exports so your videos look sharp on phones and large screens.',
      iconSvg: 'M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z',
      heroImage: 'assets/photos/posters/ice-cream-shop.jpg',
      targetAudience: 'Cafes, colleges, ice cream shops, salons, and talent portfolios.',
      roiHighlight: '4K master exports and 9:16 vertical cuts ready for web and social',
      deliverables: [
        { title: '4K Widescreen Brand Films', description: 'Campus showcases, business introductions, and story-led promos.' },
        { title: '9:16 Vertical Reels', description: 'Vertical cuts sized for Instagram Reels and YouTube Shorts.' },
        { title: 'On-Location Still Photography', description: 'Food, interior, and portrait photos captured during the same visit.' },
        { title: 'Clear Voice & Audio Mix', description: 'Wireless mic recording for presenters, founders, and interviews.' },
        { title: 'Full Usage Files', description: 'Exported masters ready for social, YouTube, websites, and screens.' }
      ],
      process: [
        { step: 1, title: 'Quick Call & Shot List', description: 'We agree on scenes, people, and locations before shoot day.' },
        { step: 2, title: 'On-Location Filming', description: 'Our crew arrives with camera, gimbal, lighting, and audio gear.' },
        { step: 3, title: 'Editing & Color Grade', description: 'We handle pacing, natural color, titles, and licensed music.' },
        { step: 4, title: 'Final Delivery', description: 'You receive horizontal and vertical files ready to publish.' }
      ]
    },
    {
      id: 'srv-web-design',
      slug: 'web-design-development',
      title: 'Web Design & Web Applications',
      shortDescription: 'Fast, mobile-friendly websites and custom web apps built around your real work.',
      fullDescription: 'Your website is often the first place people check before messaging you. We design and build responsive business websites, portfolios, and custom web apps that load fast on mobile and link to WhatsApp or booking forms.',
      iconSvg: 'M4 5a1 1 0 011-1h14a1 1 0 011 1v10a1 1 0 01-1 1H5a1 1 0 01-1-1V5zm4 14h8m-4-3v3',
      heroImage: 'assets/photos/services/web-design-app.jpg',
      targetAudience: 'Local businesses, cafes, colleges, salons, and brands seeking a website or custom portal.',
      roiHighlight: 'Mobile-first websites and web apps showcasing your real photos and video',
      deliverables: [
        { title: 'Custom UI/UX Design', description: 'Responsive pages matched to your brand colors, type, and photos.' },
        { title: 'Web Application Development', description: 'Interactive portals, booking flows, and frontend builds.' },
        { title: 'Real Media Integration', description: 'Embed your reels, photos, and work without bogging down load time.' },
        { title: 'SEO & Accessibility Ready', description: 'Semantic HTML, meta tags, and mobile-first layouts.' },
        { title: 'WhatsApp & Inquiry Flows', description: 'Direct call, WhatsApp, and contact links built in.' }
      ],
      process: [
        { step: 1, title: 'Scope & Structure', description: 'We map your goals, core pages, and visitor path.' },
        { step: 2, title: 'Design & Layout', description: 'We lay out pages around your logo, colors, and photography.' },
        { step: 3, title: 'Build & Testing', description: 'We build responsive components tested on desktop, tablet, and mobile.' },
        { step: 4, title: 'Launch & Handoff', description: 'We deploy with SEO tags, analytics, and handoff guidance.' }
      ]
    },
    {
      id: 'srv-branding',
      slug: 'branding',
      title: 'Brand Identity & Visual Guidelines',
      shortDescription: 'Logos, color systems, and brand kits for a consistent look across web and print.',
      fullDescription: 'Before running ads, your business benefits from a clear look and plain message. We design logos, style guides, and matching assets across social media, your website, and print.',
      iconSvg: 'M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01',
      heroImage: 'assets/photos/posters/model-reel-sequence.jpg',
      targetAudience: 'New shops launching or existing businesses refreshing their look.',
      roiHighlight: 'Cohesive logos, colors, and templates built for your business',
      deliverables: [
        { title: 'Logo & Watermark Files', description: 'Logos and video watermarks for reels, web, and print.' },
        { title: 'Color & Font Guide', description: 'Matching fonts and colors across posts, menus, and packaging.' },
        { title: 'Plain Messaging Copy', description: 'Clear text explaining what you offer and how to reach you.' },
        { title: 'Social Profile Kits', description: 'Profile covers, highlight icons, and reusable templates.' },
        { title: 'Print & Menu Assets', description: 'Matching layouts for business cards, flyers, and menus.' }
      ],
      process: [
        { step: 1, title: 'Brand Chat', description: 'We discuss your style, audience, and nearby competitors.' },
        { step: 2, title: 'Design Directions', description: 'We review logo and layout options together.' },
        { step: 3, title: 'Refinement', description: 'We adjust colors, fonts, and layouts using your feedback.' },
        { step: 4, title: 'Final Handoff', description: 'We deliver final logo files, color codes, and templates.' }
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