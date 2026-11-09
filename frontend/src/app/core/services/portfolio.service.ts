import { Injectable, signal, computed, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { catchError } from 'rxjs/operators';
import { of } from 'rxjs';
import { PortfolioItem } from '../models/portfolio.model';

@Injectable({
  providedIn: 'root'
})
export class PortfolioService {
  private http = inject(HttpClient);
  private readonly storageKey = 'mf_portfolio_items_v2';
  private readonly apiUrl = 'http://localhost:5000/api/portfolio';

  private readonly initialProjects: PortfolioItem[] = [
    {
      id: 'proj-1',
      slug: 'lumina-dining-lounge',
      title: 'Sample Hospitality Story (placeholder)',
      client: 'Sample Client (placeholder)',
      industry: 'Hospitality',
      service: 'Visual Production & Social Media',
      thumbnailUrl: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1000&q=80',
      featured: true,
      summary: 'Dummy case study: a hospitality photoshoot and campaign layout. Replace with a real project.',
      challenge: 'Despite outstanding cuisine, Lumina struggled with low weekday table bookings and an outdated online presence that failed to convey their exquisite interior ambiance.',
      solution: 'We executed a multi-night cinema camera shoot capturing artisanal mixology, flame-grilled gastronomy, and the candlelit atmosphere. We launched a targeted Meta Reels campaign paired with a high-conversion table booking landing page.',
      metrics: [
        { label: 'Weekend Bookings', value: '+145%', note: 'Full capacity 3 weeks in advance' },
        { label: 'Instagram Reach', value: '420K+', note: 'Local foodies within 15 miles' },
        { label: 'Return on Ad Spend', value: '5.8x', note: 'Direct table reservation value' }
      ],
      galleryUrls: [
        'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=1200&q=80'
      ],
      completionDate: '2026-03-15'
    },
    {
      id: 'proj-2',
      slug: 'haven-properties-luxury-realty',
      title: 'Sample Property Film (placeholder)',
      client: 'Sample Client (placeholder)',
      industry: 'Real Estate',
      service: 'Commercial Video & Google Ads',
      thumbnailUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80',
      featured: true,
      summary: 'Dummy case study: architectural photography and a short film still. Replace with a real project.',
      challenge: 'Luxury estates over $1.5M were lingering on the regional market due to generic real estate photography and ineffective traditional print ads.',
      solution: 'We deployed 4K drone cinematography and sunset interior walkthroughs, coupled with Google Search ads focused on luxury relocation keywords and geo-fenced executive retargeting.',
      metrics: [
        { label: 'Qualified Buyer Inquiries', value: '+210%', note: 'Verified pre-approved buyers' },
        { label: 'Average Days on Market', value: '-38%', note: 'Properties sold 24 days faster' },
        { label: 'Exclusive Listings Won', value: '14 New', note: 'Due to premium marketing pitch' }
      ],
      galleryUrls: [
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=80'
      ],
      completionDate: '2026-05-10'
    },
    {
      id: 'proj-3',
      slug: 'aurora-artisan-boutique',
      title: 'Sample Retail Campaign (placeholder)',
      client: 'Sample Client (placeholder)',
      industry: 'Retail',
      service: 'Branding, SEO & Social Ads',
      thumbnailUrl: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=1000&q=80',
      featured: true,
      summary: 'Dummy case study: product photography and digital marketing layout. Replace with a real project.',
      challenge: 'Aurora faced heavy competition from national chains and struggled with low brand awareness among young affluent professionals seeking bespoke engagement rings.',
      solution: 'Crafted a timeless dark & gold visual identity, shot macro jewelry photography showing artisan craftsmanship, and optimized their local Google Business profile for bespoke jewelry queries.',
      metrics: [
        { label: 'In-Store Foot Traffic', value: '+165%', note: 'Verified in-store visits' },
        { label: 'Custom Ring Commissions', value: '+85%', note: 'High-margin custom orders' },
        { label: 'Local Search Impressions', value: '180K', note: 'Ranked #1 for 18 local keywords' }
      ],
      galleryUrls: [
        'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1200&q=80'
      ],
      completionDate: '2026-07-22'
    },
    {
      id: 'proj-4',
      slug: 'serenity-wellness-clinic',
      title: 'Serenity Wellness & Aesthetic Clinic',
      client: 'Serenity Health Partners',
      industry: 'Healthcare',
      service: 'Local SEO & Content Production',
      thumbnailUrl: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1000&q=80',
      featured: false,
      summary: 'Patient acquisition funnel and educational video production establishing trust for medical aesthetics.',
      challenge: 'Patients were hesitant due to medical misconceptions and generic clinical marketing that lacked warmth and physician credibility.',
      solution: 'Filmed compassionate founder explainers and patient transformation stories, while restructuring their website schema to dominate medical aesthetic searches in three adjacent counties.',
      metrics: [
        { label: 'New Patient Consultations', value: '+190%', note: 'Booked via consultation form' },
        { label: 'Organic Search Traffic', value: '+310%', note: 'Driven by localized medical content' },
        { label: 'Patient Retention Rate', value: '78%', note: 'Nurtured via automated email journeys' }
      ],
      galleryUrls: [
        'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1200&q=80'
      ],
      completionDate: '2026-08-30'
    },
    {
      id: 'proj-5',
      slug: 'apex-fitness-academy',
      title: 'Apex Performance Academy',
      client: 'Apex Athletic Club',
      industry: 'Education',
      service: 'Social Video & Meta Ad Funnels',
      thumbnailUrl: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1000&q=80',
      featured: false,
      summary: 'High-energy fitness recruitment campaign driving trial memberships and community engagement.',
      challenge: 'High churn after seasonal promotions and inability to sign high-value annual memberships.',
      solution: 'Created dynamic cinematic workout reels featuring real members, coupled with a 7-day VIP trial funnel that automatically routed leads to WhatsApp coaches.',
      metrics: [
        { label: 'New Annual Members', value: '240+', note: 'Achieved in 60-day blitz' },
        { label: 'Cost Per Member Acquired', value: '-42%', note: 'Reduced from $85 to $49' }
      ],
      galleryUrls: [
        'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=80'
      ],
      completionDate: '2026-09-18'
    },
    {
      id: 'proj-6',
      slug: 'solis-rooftop-bistro',
      title: 'Solis Rooftop Bar & Lounge',
      client: 'Solis Hospitality',
      industry: 'Hospitality',
      service: 'Photography, Video & Event Marketing',
      thumbnailUrl: 'https://images.unsplash.com/photo-1578474846511-04ba529f0b88?auto=format&fit=crop&w=1000&q=80',
      featured: true,
      summary: 'Grand opening campaign for a premier urban rooftop experience, generating sold-out launch weekends.',
      challenge: 'Launching during a competitive summer season with zero pre-existing brand recognition.',
      solution: 'Produced sunset drone shots, influencer tasting previews, and geo-targeted Instagram countdown ads that sparked immense regional anticipation.',
      metrics: [
        { label: 'Opening Weekend Foot Traffic', value: '1,800+', note: 'Line wrapped around block' },
        { label: 'Earned Press Coverage', value: '6 Outlets', note: 'Regional lifestyle magazines' }
      ],
      galleryUrls: [
        'https://images.unsplash.com/photo-1578474846511-04ba529f0b88?auto=format&fit=crop&w=1200&q=80'
      ],
      completionDate: '2026-10-05'
    }
  ];

  // Signal storing all portfolio items
  private portfolioSignal = signal<PortfolioItem[]>(this.loadFromStorage());

  readonly items = this.portfolioSignal.asReadonly();
  readonly featuredItems = computed(() => this.portfolioSignal().filter(p => p.featured));

  constructor() {
    if (!localStorage.getItem(this.storageKey)) {
      this.saveToStorage(this.initialProjects);
    }
    this.refreshFromApi();
  }

  refreshFromApi(): void {
    this.http.get<any[]>(this.apiUrl).pipe(
      catchError(() => of([]))
    ).subscribe(apiProjects => {
      if (apiProjects && apiProjects.length > 0) {
        const mapped: PortfolioItem[] = apiProjects.map(p => ({
          id: p.id,
          slug: p.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
          title: p.title,
          client: p.client,
          industry: p.industry,
          service: p.service,
          thumbnailUrl: p.thumbnailUrl,
          featured: p.featured,
          summary: p.summary,
          challenge: p.challenge,
          solution: p.solution,
          metrics: p.metrics || [],
          galleryUrls: p.galleryUrls || [],
          completionDate: p.completionDate
        }));
        this.portfolioSignal.set(mapped);
        this.saveToStorage(mapped);
      }
    });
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

    // Call API in background
    this.http.post(this.apiUrl, {
      title: item.title,
      client: item.client,
      industry: item.industry,
      service: item.service,
      summary: item.summary,
      challenge: item.challenge,
      solution: item.solution,
      thumbnailUrl: item.thumbnailUrl,
      featured: item.featured,
      metricLabel: item.metrics?.[0]?.label || 'Revenue Growth',
      metricValue: item.metrics?.[0]?.value || '+180%',
      galleryUrls: item.galleryUrls,
      completionDate: item.completionDate
    }).pipe(catchError(() => of(null))).subscribe();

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

    if (updates.featured !== undefined) {
      this.http.patch(`${this.apiUrl}/${id}/featured`, { featured: updates.featured })
        .pipe(catchError(() => of(null))).subscribe();
    }
  }

  deleteItem(id: string): void {
    const updated = this.portfolioSignal().filter(item => item.id !== id);
    this.portfolioSignal.set(updated);
    this.saveToStorage(updated);

    this.http.delete(`${this.apiUrl}/${id}`).pipe(catchError(() => of(null))).subscribe();
  }
}
