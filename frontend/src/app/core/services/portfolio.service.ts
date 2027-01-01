/**
 * Purpose: Holds seeded real demo reels/photos, resolves video CDN/local URLs, and manages portfolio items in localStorage.
 * Impact if changed: Changing storageKey, resolveMediaUrl, or initialProjects immediately updates HomeComponent category sections and CaseStudyDetailComponent.
 */
import { Injectable, computed, signal } from '@angular/core';

import { PortfolioItem } from '../models/portfolio.model';
import { environment } from '../../../environments/environment';

/** Builds a full media URL from a relative asset path using environment.mediaBaseUrl. */
export function resolveMediaUrl(relativePath: string): string {
  if (!relativePath) return '';
  if (/^https?:\/\//i.test(relativePath)) return relativePath;
  const base = (environment.mediaBaseUrl || '').replace(/\/+$/, '');
  const trimmed = relativePath.replace(/^\/+/, '');
  if (!base) {
    // Keep path relative to <base href> so assets load on both root domains and GitHub Pages subpaths.
    return encodeURI(trimmed);
  }
  return `${base}${encodeURI('/' + trimmed)}`;
}

@Injectable({
  providedIn: 'root'
})
export class PortfolioService {
  // Bumped storage key + purge of legacy keys ensures real demos appear immediately in all browsers.
  private readonly storageKey = 'mf_portfolio_items_v8';
  private readonly legacyKeys = ['mf_portfolio_items', 'mf_portfolio_items_v2', 'mf_portfolio_items_v3', 'mf_portfolio_items_v4', 'mf_portfolio_items_v5', 'mf_portfolio_items_v6', 'mf_portfolio_items_v7'];

  private readonly initialProjects: PortfolioItem[] = [
    // =========================================================================
    // CATEGORY 1: COLLEGE (Campus Films & Student Reels)
    // =========================================================================
    {
      id: 'proj-college-film',
      slug: 'college-campus-film',
      title: 'College | Campus Showcase Film',
      client: 'College',
      industry: 'College',
      service: '4K Widescreen Film',
      mediaType: 'video',
      thumbnailUrl: 'assets/photos/posters/college-landscape.jpg',
      videoUrl: 'assets/videos/demos/COLLEGE KCS/Colllege landscape.mp4',
      aspectRatio: '16:9',
      duration: '0:45',
      featured: true,
      summary: '4K widescreen film showing classrooms, buildings, and daily campus life.',
      challenge: 'Colleges need campus video that lets parents and applicants see daily student life.',
      solution: 'We filmed classrooms and campus spaces, then cut a 45-second 4K horizontal film.',
      metrics: [
        { label: 'Quality', value: '4K', note: '16:9 Landscape Film' },
        { label: 'Duration', value: '0:45', note: '16:9 Master' }
      ],
      galleryUrls: ['assets/photos/posters/college-landscape.jpg'],
      completionDate: '2026-09-25'
    },
    {
      id: 'proj-college-orientation',
      slug: 'college-orientation-reel',
      title: 'College | Orientation Day Reel',
      client: 'College',
      industry: 'College',
      service: 'Event Coverage & Vertical Reel',
      mediaType: 'video',
      thumbnailUrl: 'assets/photos/posters/college-orientation.jpg',
      videoUrl: 'assets/videos/demos/COLLEGE KCS/orientations.mp4',
      aspectRatio: '9:16',
      duration: '0:31',
      featured: true,
      summary: 'Vertical 4K recap of welcome talks and freshers arriving on orientation day.',
      challenge: 'Campus events call for a quick recap cut ready to share on Instagram.',
      solution: 'We filmed auditorium welcome sessions and delivered a 31-second 9:16 reel.',
      metrics: [
        { label: 'Quality', value: '4K', note: '9:16 Vertical Reel' },
        { label: 'Duration', value: '0:31', note: 'Event Recap' }
      ],
      galleryUrls: ['assets/photos/posters/college-orientation.jpg'],
      completionDate: '2026-08-20'
    },
    {
      id: 'proj-college-grid',
      slug: 'college-grid-reel',
      title: 'College | Split-Grid Student Reel',
      client: 'College',
      industry: 'College',
      service: 'Creative Split-Screen Edit',
      mediaType: 'video',
      thumbnailUrl: 'assets/photos/posters/college-grid.jpg',
      videoUrl: 'assets/videos/demos/COLLEGE KCS/grid 26.mp4',
      aspectRatio: '9:16',
      duration: '0:40',
      featured: false,
      summary: 'Multi-frame vertical reel mixing student portraits with rhythmic cuts.',
      challenge: 'Create an edit with more energy than a single-camera clip.',
      solution: 'We built a split-grid vertical edit cut to music in HD.',
      metrics: [
        { label: 'Quality', value: 'HD', note: '9:16 Split-Grid Cut' },
        { label: 'Duration', value: '0:40', note: 'Social Edit' }
      ],
      galleryUrls: ['assets/photos/posters/college-grid.jpg'],
      completionDate: '2026-08-12'
    },

    // =========================================================================
    // CATEGORY 2: MODEL (Talent & Portrait Reels)
    // =========================================================================
    {
      id: 'proj-model-reel-beach',
      slug: 'model-reel-outdoor',
      title: 'Model Reel | Beach Portrait Edit',
      client: 'Model Reel',
      industry: 'Model',
      service: '4K Model Reel Production',
      mediaType: 'video',
      thumbnailUrl: 'assets/photos/posters/model-reel-1.jpg',
      videoUrl: 'assets/videos/demos/MODEL REEL/finalswe_1.mp4',
      aspectRatio: '9:16',
      duration: '0:41',
      featured: true,
      summary: 'Outdoor portrait reel shot in daylight with natural skin tones and smooth movement.',
      challenge: 'Models and creators want sharp reels free of heavy filters.',
      solution: 'We shot a 41-second 4K vertical reel outdoors and graded for natural skin tones.',
      metrics: [
        { label: 'Quality', value: '4K', note: '9:16 Vertical Reel' },
        { label: 'Duration', value: '0:41', note: 'Outdoor Shoot' }
      ],
      galleryUrls: ['assets/photos/posters/model-reel-1.jpg'],
      completionDate: '2026-08-28'
    },
    {
      id: 'proj-model-reel-kavi',
      slug: 'model-reel-creative-edit',
      title: 'Model Reel | Creative Collage Style',
      client: 'Model Reel',
      industry: 'Model',
      service: 'Creative Motion & Collage Reel',
      mediaType: 'video',
      thumbnailUrl: 'assets/photos/posters/model-reel-kavi.jpg',
      videoUrl: 'assets/videos/demos/MODEL REEL/kavi.mp4',
      aspectRatio: '9:16',
      duration: '0:18',
      featured: true,
      summary: 'Mixed-media vertical edit pairing monochrome portraits with illustrated motion.',
      challenge: 'Build a short portrait reel distinct from standard slow-motion cuts.',
      solution: 'We animated an 18-second cutout sequence combining black-and-white frames with illustrated motion.',
      metrics: [
        { label: 'Quality', value: 'HD', note: '9:16 Vertical Reel' },
        { label: 'Duration', value: '0:18', note: 'Collage Motion' }
      ],
      galleryUrls: ['assets/photos/posters/model-reel-kavi.jpg'],
      completionDate: '2026-08-05'
    },
    {
      id: 'proj-model-reel-sequence',
      slug: 'model-reel-widescreen',
      title: 'Model Reel | Widescreen Lookbook Cut',
      client: 'Model Reel',
      industry: 'Model',
      service: 'Widescreen Portrait Film',
      mediaType: 'video',
      thumbnailUrl: 'assets/photos/posters/model-reel-sequence.jpg',
      videoUrl: 'assets/videos/demos/MODEL REEL/Sequence 01.mp4',
      aspectRatio: '16:9',
      duration: '0:20',
      featured: false,
      summary: 'Widescreen outdoor clip with sharp focus and steady camera movement.',
      challenge: 'Portfolios call for horizontal video alongside vertical social cuts.',
      solution: 'We filmed and graded a 20-second 16:9 clip for showreels and web headers.',
      metrics: [
        { label: 'Quality', value: 'HD', note: '16:9 Landscape Cut' },
        { label: 'Duration', value: '0:20', note: 'Lookbook Sequence' }
      ],
      galleryUrls: ['assets/photos/posters/model-reel-sequence.jpg'],
      completionDate: '2026-07-28'
    },

    // =========================================================================
    // CATEGORY 3: CAFE (Cafes, Food & Ice Cream Shops)
    // =========================================================================
    {
      id: 'proj-olive-cafe',
      slug: 'olive-cafe-reel',
      title: 'Olive Cafe | Food & Kitchen Reel',
      client: 'Olive Cafe',
      industry: 'Cafe',
      service: '4K Vertical Reel & Food Shoot',
      mediaType: 'video',
      thumbnailUrl: 'assets/photos/posters/olive-cafe.jpg',
      videoUrl: 'assets/videos/demos/CAFE/Olive cafe.mp4',
      aspectRatio: '9:16',
      duration: '0:41',
      featured: true,
      summary: '4K vertical reel highlighting kitchen prep and cafe dishes for Instagram.',
      challenge: 'Show nearby diners how the food looks straight from the kitchen.',
      solution: 'We filmed close-up cooking, plating, and warm interior details for Instagram Reels and local ads.',
      metrics: [
        { label: 'Quality', value: '4K', note: '9:16 Vertical Reel' },
        { label: 'Duration', value: '0:41', note: 'Cafe Promo' }
      ],
      galleryUrls: ['assets/photos/posters/olive-cafe.jpg', 'assets/photos/posters/olive-cafe-alt.jpg'],
      completionDate: '2026-10-01'
    },
    {
      id: 'proj-ice-cream',
      slug: 'ice-cream-shop-reel',
      title: 'Ice Cream Shop | Store Promo Reel',
      client: 'Ice Cream Shop',
      industry: 'Cafe',
      service: 'Presenter Reel & Store Shoot',
      mediaType: 'video',
      thumbnailUrl: 'assets/photos/posters/ice-cream-shop.jpg',
      videoUrl: 'assets/videos/demos/ICE CREAM SHOPS/final content ice.mp4',
      aspectRatio: '9:16',
      duration: '1:31',
      featured: true,
      summary: 'Presenter-led walkthrough covering popular ice cream flavors, menu picks, and the counter.',
      challenge: 'Let local viewers see real people trying the menu before dropping by.',
      solution: 'We produced a 91-second 4K vertical reel with wireless mic audio and close-up sundae shots.',
      metrics: [
        { label: 'Quality', value: '4K', note: '9:16 Vertical Reel' },
        { label: 'Duration', value: '1:31', note: 'Store Walkthrough' }
      ],
      galleryUrls: ['assets/photos/posters/ice-cream-shop.jpg', 'assets/photos/posters/olive-cafe-alt.jpg'],
      completionDate: '2026-09-18'
    },

    // =========================================================================
    // CATEGORY 4: PHOTOSHOOT (Commercial Stills & Portraits)
    // =========================================================================
    {
      id: 'proj-photo-cafe',
      slug: 'olive-cafe-food-photoshoot',
      title: 'Cafe & Dessert | Menu Photography',
      client: 'Olive Cafe',
      industry: 'Photoshoot',
      service: 'Food & Dessert Stills',
      mediaType: 'photo',
      thumbnailUrl: 'assets/photos/posters/olive-cafe-alt.jpg',
      featured: true,
      summary: 'Close-up food and sundae photos sized for menus, delivery apps, and Instagram.',
      challenge: 'Capture color and texture on printed and digital menus.',
      solution: 'We photographed dishes and desserts in warm light for menus and social feeds.',
      metrics: [
        { label: 'Deliverable', value: 'Stills', note: 'Menus & Delivery Apps' }
      ],
      galleryUrls: ['assets/photos/posters/olive-cafe-alt.jpg', 'assets/photos/posters/olive-cafe.jpg'],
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
      thumbnailUrl: 'assets/photos/posters/mckinston-salon-alt.jpg',
      featured: true,
      summary: 'Salon interior, tools, and barber action frames prepared for Google Business and websites.',
      challenge: 'Let new customers see the space before booking a haircut.',
      solution: 'We photographed the brick-wall interior, stations, and styling tools in warm light.',
      metrics: [
        { label: 'Deliverable', value: 'Stills', note: 'Google Maps & Social' }
      ],
      galleryUrls: ['assets/photos/posters/mckinston-salon-alt.jpg', 'assets/photos/posters/mckinston-salon.jpg'],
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
      thumbnailUrl: 'assets/photos/posters/model-reel-1.jpg',
      featured: false,
      summary: 'Daylight portraits and styled lookbook frames for talent and personal profiles.',
      challenge: 'Shoot relaxed, sharp portrait frames usable on web and social.',
      solution: 'We delivered high-resolution location stills and collage portraits.',
      metrics: [
        { label: 'Deliverable', value: 'Lookbook', note: 'Portrait Collection' }
      ],
      galleryUrls: ['assets/photos/posters/model-reel-1.jpg', 'assets/photos/posters/model-reel-kavi.jpg'],
      completionDate: '2026-08-28'
    },

    // =========================================================================
    // CATEGORY 5: LIFESTYLE (Salons, Grooming & Everyday Brands)
    // =========================================================================
    {
      id: 'proj-mckinston-salon',
      slug: 'mckinston-salon-lifestyle-reel',
      title: 'McKingston Salon | Grooming & Lifestyle Reel',
      client: 'McKingston Salon',
      industry: 'Lifestyle',
      service: '4K Lifestyle & Grooming Reel',
      mediaType: 'video',
      thumbnailUrl: 'assets/photos/posters/mckinston-salon.jpg',
      videoUrl: 'assets/videos/demos/SALOONS/mckinston.mp4',
      aspectRatio: '9:16',
      duration: '0:45',
      featured: true,
      summary: '4K salon reel covering haircut detail, grooming gear, and the shop interior.',
      challenge: 'Show barber skill and shop atmosphere before someone books a visit.',
      solution: 'We filmed haircut transitions and interior angles in 4K vertical format.',
      metrics: [
        { label: 'Quality', value: '4K', note: '9:16 Lifestyle Reel' },
        { label: 'Duration', value: '0:45', note: 'Vertical Cut' }
      ],
      galleryUrls: ['assets/photos/posters/mckinston-salon.jpg', 'assets/photos/posters/mckinston-salon-alt.jpg'],
      completionDate: '2026-09-10'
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
        const parsed = JSON.parse(data);
        if (
          Array.isArray(parsed) &&
          parsed.length > 0 &&
          parsed.every(item => item && typeof item.id === 'string' && typeof item.industry === 'string')
        ) {
          return parsed;
        }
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