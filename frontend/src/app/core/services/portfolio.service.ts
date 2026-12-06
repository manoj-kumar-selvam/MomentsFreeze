import { Injectable, signal, computed } from '@angular/core';
import { PortfolioItem } from '../models/portfolio.model';
import { environment } from '../../../environments/environment';

/** Builds a full media URL from a relative asset path using environment.mediaBaseUrl. */
export function resolveMediaUrl(relativePath: string): string {
  if (!relativePath) return '';
  if (/^https?:\/\//i.test(relativePath)) return relativePath;
  const base = (environment.mediaBaseUrl || '').replace(/\/+$/, '');
  const clean = relativePath.startsWith('/') ? relativePath : `/${relativePath}`;
  return `${base}${encodeURI(clean)}`;
}

@Injectable({
  providedIn: 'root'
})
export class PortfolioService {
  // Bumped storage key + purge of legacy keys ensures real demos appear immediately in all browsers.
  private readonly storageKey = 'mf_portfolio_items_v4';
  private readonly legacyKeys = ['mf_portfolio_items', 'mf_portfolio_items_v2', 'mf_portfolio_items_v3'];

  private readonly initialProjects: PortfolioItem[] = [
    // =========================================================================
    // CATEGORY 1: COLLEGE (Campus Films & Student Reels)
    // =========================================================================
    {
      id: 'proj-college-film',
      slug: 'college-campus-film',
      title: 'College — Campus Showcase Film',
      client: 'College',
      industry: 'College',
      service: '4K Widescreen Film',
      mediaType: 'video',
      thumbnailUrl: '/assets/photos/posters/college-landscape.jpg',
      videoUrl: '/assets/videos/demos/COLLEGE KCS/Colllege landscape.mp4',
      aspectRatio: '16:9',
      duration: '0:45',
      featured: true,
      summary: '4K widescreen short film capturing classroom focus and everyday campus life.',
      challenge: 'Colleges need clean campus videos that help parents and new students see real daily life.',
      solution: 'Filmed and edited a 45-second 4K horizontal showcase across classrooms and student spaces.',
      metrics: [
        { label: 'Quality', value: '4K', note: '16:9 Landscape Film' },
        { label: 'Duration', value: '0:45', note: 'Full Clarity Master' }
      ],
      galleryUrls: ['/assets/photos/posters/college-landscape.jpg'],
      completionDate: '2026-09-25'
    },
    {
      id: 'proj-college-orientation',
      slug: 'college-orientation-reel',
      title: 'College — Orientation Day Reel',
      client: 'College',
      industry: 'College',
      service: 'Event Coverage & Vertical Reel',
      mediaType: 'video',
      thumbnailUrl: '/assets/photos/posters/college-orientation.jpg',
      videoUrl: '/assets/videos/demos/COLLEGE KCS/orientations.mp4',
      aspectRatio: '9:16',
      duration: '0:31',
      featured: true,
      summary: 'Vertical 4K highlight reel capturing welcome talks and freshers during orientation.',
      challenge: 'Campus events need quick, clear recap reels ready to post on Instagram.',
      solution: 'Shot orientation auditorium highlights on location and delivered a crisp 31-second 9:16 reel.',
      metrics: [
        { label: 'Quality', value: '4K', note: '9:16 Vertical Reel' },
        { label: 'Duration', value: '0:31', note: 'Event Recap' }
      ],
      galleryUrls: ['/assets/photos/posters/college-orientation.jpg'],
      completionDate: '2026-08-20'
    },
    {
      id: 'proj-college-grid',
      slug: 'college-grid-reel',
      title: 'College — Split-Grid Student Reel',
      client: 'College',
      industry: 'College',
      service: 'Creative Split-Screen Edit',
      mediaType: 'video',
      thumbnailUrl: '/assets/photos/posters/college-grid.jpg',
      videoUrl: '/assets/videos/demos/COLLEGE KCS/grid 26.mp4',
      aspectRatio: '9:16',
      duration: '0:40',
      featured: false,
      summary: 'Fast multi-frame vertical reel mixing student portraits and rhythmic cuts.',
      challenge: 'Stand out in busy social feeds with creative editing beyond plain single clips.',
      solution: 'Built a split-grid vertical edit timed smoothly to background music in HD clarity.',
      metrics: [
        { label: 'Quality', value: 'HD', note: '9:16 Split-Grid Cut' },
        { label: 'Duration', value: '0:40', note: 'Social Edit' }
      ],
      galleryUrls: ['/assets/photos/posters/college-grid.jpg'],
      completionDate: '2026-08-12'
    },

    // =========================================================================
    // CATEGORY 2: MODEL (Talent & Portrait Reels)
    // =========================================================================
    {
      id: 'proj-model-reel-beach',
      slug: 'model-reel-outdoor',
      title: 'Model Reel — Beach Portrait Edit',
      client: 'Model Reel',
      industry: 'Model',
      service: '4K Model Reel Production',
      mediaType: 'video',
      thumbnailUrl: '/assets/photos/posters/model-reel-1.jpg',
      videoUrl: '/assets/videos/demos/MODEL REEL/finalswe_1.mp4',
      aspectRatio: '9:16',
      duration: '0:41',
      featured: true,
      summary: '4K outdoor portrait reel filmed in natural daylight with clean motion and warm skin tones.',
      challenge: 'Models and creators need sharp reels that keep natural detail without heavy filters.',
      solution: 'Filmed a 41-second 4K vertical reel outdoors and colour graded it for clean natural tones.',
      metrics: [
        { label: 'Quality', value: '4K', note: '9:16 Vertical Reel' },
        { label: 'Duration', value: '0:41', note: 'Outdoor Shoot' }
      ],
      galleryUrls: ['/assets/photos/posters/model-reel-1.jpg'],
      completionDate: '2026-08-28'
    },
    {
      id: 'proj-model-reel-kavi',
      slug: 'model-reel-creative-edit',
      title: 'Model Reel — Creative Collage Style',
      client: 'Model Reel',
      industry: 'Model',
      service: 'Creative Motion & Collage Reel',
      mediaType: 'video',
      thumbnailUrl: '/assets/photos/posters/model-reel-kavi.jpg',
      videoUrl: '/assets/videos/demos/MODEL REEL/kavi.mp4',
      aspectRatio: '9:16',
      duration: '0:18',
      featured: true,
      summary: 'Mixed-media vertical model reel combining monochrome portraits with illustrated motion art.',
      challenge: 'Create a bold, eye-catching portrait edit for social discovery.',
      solution: 'Crafted an 18-second cutout animation pairing crisp black-and-white frames with animated backgrounds.',
      metrics: [
        { label: 'Quality', value: 'HD', note: '9:16 Vertical Reel' },
        { label: 'Duration', value: '0:18', note: 'Collage Motion' }
      ],
      galleryUrls: ['/assets/photos/posters/model-reel-kavi.jpg'],
      completionDate: '2026-08-05'
    },
    {
      id: 'proj-model-reel-sequence',
      slug: 'model-reel-widescreen',
      title: 'Model Reel — Widescreen Lookbook Cut',
      client: 'Model Reel',
      industry: 'Model',
      service: 'Widescreen Portrait Film',
      mediaType: 'video',
      thumbnailUrl: '/assets/photos/posters/model-reel-sequence.jpg',
      videoUrl: '/assets/videos/demos/MODEL REEL/Sequence 01.mp4',
      aspectRatio: '16:9',
      duration: '0:20',
      featured: false,
      summary: 'Widescreen outdoor lookbook clip featuring sharp focus and smooth camera movement.',
      challenge: 'Portfolios need clean 16:9 horizontal video alongside vertical social reels.',
      solution: 'Shot and graded a 20-second 16:9 sequence outdoors for portfolio and showreel headers.',
      metrics: [
        { label: 'Quality', value: 'HD', note: '16:9 Landscape Cut' },
        { label: 'Duration', value: '0:20', note: 'Lookbook Sequence' }
      ],
      galleryUrls: ['/assets/photos/posters/model-reel-sequence.jpg'],
      completionDate: '2026-07-28'
    },

    // =========================================================================
    // CATEGORY 3: CAFE (Cafes, Food & Ice Cream Shops)
    // =========================================================================
    {
      id: 'proj-olive-cafe',
      slug: 'olive-cafe-reel',
      title: 'Olive Cafe — Food & Kitchen Reel',
      client: 'Olive Cafe',
      industry: 'Cafe',
      service: '4K Vertical Reel & Food Shoot',
      mediaType: 'video',
      thumbnailUrl: '/assets/photos/posters/olive-cafe.jpg',
      videoUrl: '/assets/videos/demos/CAFE/Olive cafe.mp4',
      aspectRatio: '9:16',
      duration: '0:41',
      featured: true,
      summary: '4K vertical promo reel highlighting fresh kitchen preparation and cafe specials for Instagram.',
      challenge: 'Attract local food lovers with natural, appetizing short videos.',
      solution: 'Filmed close-up kitchen preparation and warm cafe details in 4K for social ads and Reels.',
      metrics: [
        { label: 'Quality', value: '4K', note: '9:16 Vertical Reel' },
        { label: 'Duration', value: '0:41', note: 'Cafe Promo' }
      ],
      galleryUrls: ['/assets/photos/posters/olive-cafe.jpg', '/assets/photos/posters/olive-cafe-alt.jpg'],
      completionDate: '2026-10-01'
    },
    {
      id: 'proj-ice-cream',
      slug: 'ice-cream-shop-reel',
      title: 'Ice Cream Shop — Store Promo Reel',
      client: 'Ice Cream Shop',
      industry: 'Cafe',
      service: 'Presenter Reel & Store Shoot',
      mediaType: 'video',
      thumbnailUrl: '/assets/photos/posters/ice-cream-shop.jpg',
      videoUrl: '/assets/videos/demos/ICE CREAM SHOPS/final content ice.mp4',
      aspectRatio: '9:16',
      duration: '1:31',
      featured: true,
      summary: 'Friendly 4K presenter reel showcasing ice cream flavours, menu picks, and store atmosphere.',
      challenge: 'Show real people tasting products so nearby customers feel excited to visit.',
      solution: 'Produced a 91-second 4K vertical reel with clear wireless mic audio and close-up sundae shots.',
      metrics: [
        { label: 'Quality', value: '4K', note: '9:16 Vertical Reel' },
        { label: 'Duration', value: '1:31', note: 'Store Walkthrough' }
      ],
      galleryUrls: ['/assets/photos/posters/ice-cream-shop.jpg', '/assets/photos/posters/olive-cafe-alt.jpg'],
      completionDate: '2026-09-18'
    },

    // =========================================================================
    // CATEGORY 4: PHOTOSHOOT (Commercial Stills & Portraits)
    // =========================================================================
    {
      id: 'proj-photo-cafe',
      slug: 'olive-cafe-food-photoshoot',
      title: 'Cafe & Dessert — Menu Photography',
      client: 'Olive Cafe',
      industry: 'Photoshoot',
      service: 'Food & Dessert Stills',
      mediaType: 'photo',
      thumbnailUrl: '/assets/photos/posters/olive-cafe-alt.jpg',
      featured: true,
      summary: 'Sharp close-up food and sundae photography made for cafe menus, delivery apps, and Instagram.',
      challenge: 'Highlight colour, texture, and freshness on printed and online menus.',
      solution: 'Captured crisp food and dessert close-ups in natural warmth ready for menus and social feeds.',
      metrics: [
        { label: 'Deliverable', value: 'Stills', note: 'Menus & Delivery Apps' }
      ],
      galleryUrls: ['/assets/photos/posters/olive-cafe-alt.jpg', '/assets/photos/posters/olive-cafe.jpg'],
      completionDate: '2026-10-01'
    },
    {
      id: 'proj-photo-salon',
      slug: 'mckinston-salon-photoshoot',
      title: 'Salon Interior & Grooming Stills',
      client: 'McKingston Salon',
      industry: 'Photoshoot',
      service: 'Space & Action Photography',
      mediaType: 'photo',
      thumbnailUrl: '/assets/photos/posters/mckinston-salon-alt.jpg',
      featured: true,
      summary: 'Warm salon interior, tools, and barber action frames prepared for Google Business and websites.',
      challenge: 'Build instant customer confidence before their first haircut visit.',
      solution: 'Photographed the brick-wall salon space, stations, and styling details in natural warm tones.',
      metrics: [
        { label: 'Deliverable', value: 'Stills', note: 'Google Maps & Social' }
      ],
      galleryUrls: ['/assets/photos/posters/mckinston-salon-alt.jpg', '/assets/photos/posters/mckinston-salon.jpg'],
      completionDate: '2026-09-10'
    },
    {
      id: 'proj-photo-model',
      slug: 'model-portrait-photoshoot',
      title: 'Model & Creative Portrait Stills',
      client: 'Model Reel',
      industry: 'Photoshoot',
      service: 'Outdoor & Editorial Stills',
      mediaType: 'photo',
      thumbnailUrl: '/assets/photos/posters/model-reel-1.jpg',
      featured: false,
      summary: 'Natural daylight portraits and stylized lookbook frames for talent and personal brands.',
      challenge: 'Capture relaxed, sharp portrait frames that look natural across web and social profiles.',
      solution: 'Delivered high-resolution location stills and creative collage portraits.',
      metrics: [
        { label: 'Deliverable', value: 'Lookbook', note: 'Portrait Collection' }
      ],
      galleryUrls: ['/assets/photos/posters/model-reel-1.jpg', '/assets/photos/posters/model-reel-kavi.jpg'],
      completionDate: '2026-08-28'
    },

    // =========================================================================
    // CATEGORY 5: LIFESTYLE (Salons, Grooming & Everyday Brands)
    // =========================================================================
    {
      id: 'proj-mckinston-salon',
      slug: 'mckinston-salon-lifestyle-reel',
      title: 'McKingston Salon — Grooming & Lifestyle Reel',
      client: 'McKingston Salon',
      industry: 'Lifestyle',
      service: '4K Lifestyle & Grooming Reel',
      mediaType: 'video',
      thumbnailUrl: '/assets/photos/posters/mckinston-salon.jpg',
      videoUrl: '/assets/videos/demos/SALOONS/mckinston.mp4',
      aspectRatio: '9:16',
      duration: '0:45',
      featured: true,
      summary: 'Sharp 4K men’s salon lifestyle reel showing haircut precision, grooming setup, and shop vibe.',
      challenge: 'Lifestyle and grooming brands grow through clean visual atmosphere and skilled detail shots.',
      solution: 'Shot smooth transition cuts of haircut detailing and the modern interior in full 4K vertical clarity.',
      metrics: [
        { label: 'Quality', value: '4K', note: '9:16 Lifestyle Reel' },
        { label: 'Duration', value: '0:45', note: 'Full Clarity' }
      ],
      galleryUrls: ['/assets/photos/posters/mckinston-salon.jpg', '/assets/photos/posters/mckinston-salon-alt.jpg'],
      completionDate: '2026-09-10'
    },

    // =========================================================================
    // CATEGORY 6: FUTURE (Upcoming Productions & Next Releases)
    // =========================================================================
    {
      id: 'proj-future-showcase',
      slug: 'upcoming-brand-productions',
      title: 'Upcoming Productions & Client Reels',
      client: 'Moments Freeze',
      industry: 'Future',
      service: 'Booking Open — Next Releases',
      mediaType: 'upcoming',
      thumbnailUrl: '/assets/photos/posters/college-landscape.jpg',
      featured: false,
      summary: 'New lifestyle campaigns, brand films, and commercial photo series are in the pipeline and will be published here.',
      challenge: 'Want your cafe, store, salon, college, or personal brand featured in our next release?',
      solution: 'Reserve a shoot slot with Moments Freeze—full 4K video, still photography, and digital ads ready for launch.',
      metrics: [
        { label: 'Status', value: 'Open', note: 'Taking Bookings Now' }
      ],
      galleryUrls: ['/assets/photos/posters/college-landscape.jpg'],
      completionDate: '2026-12-06'
    }
  ];

  // Signal storing all portfolio items
  private portfolioSignal = signal<PortfolioItem[]>(this.loadFromStorage());

  readonly items = this.portfolioSignal.asReadonly();
  readonly featuredItems = computed(() => this.portfolioSignal().filter(p => p.featured));

  constructor() {
    this.clearLegacyStorage();
    if (!localStorage.getItem(this.storageKey)) {
      this.saveToStorage(this.initialProjects);
    }
  }

  private clearLegacyStorage(): void {
    try {
      for (const oldKey of this.legacyKeys) {
        localStorage.removeItem(oldKey);
      }
    } catch {
      // Storage unavailable
    }
  }

  private loadFromStorage(): PortfolioItem[] {
    try {
      const data = localStorage.getItem(this.storageKey);
      if (data) {
        return JSON.parse(data);
      }
    } catch {
      // Fallback
    }
    return this.initialProjects;
  }

  private saveToStorage(items: PortfolioItem[]): void {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(items));
    } catch {
      // Storage unavailable
    }
  }

  getItemBySlug(slug: string): PortfolioItem | undefined {
    return this.portfolioSignal().find(p => p.slug === slug);
  }

  addItem(item: Omit<PortfolioItem, 'id' | 'slug'>): PortfolioItem {
    const slug = item.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    const newItem: PortfolioItem = {
      ...item,
      id: 'proj-' + Date.now(),
      slug: slug || 'project-' + Date.now()
    };
    const updated = [newItem, ...this.portfolioSignal()];
    this.portfolioSignal.set(updated);
    this.saveToStorage(updated);
    return newItem;
  }

  updateItem(id: string, updates: Partial<PortfolioItem>): void {
    const updated = this.portfolioSignal().map(item => {
      if (item.id === id) {
        return { ...item, ...updates };
      }
      return item;
    });
    this.portfolioSignal.set(updated);
    this.saveToStorage(updated);
  }

  deleteItem(id: string): void {
    const updated = this.portfolioSignal().filter(item => item.id !== id);
    this.portfolioSignal.set(updated);
    this.saveToStorage(updated);
  }
}
