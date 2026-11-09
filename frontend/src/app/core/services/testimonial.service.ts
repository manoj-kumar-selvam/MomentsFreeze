import { Injectable, computed, signal, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { catchError } from 'rxjs/operators';
import { of } from 'rxjs';
import { TestimonialItem } from '../models/testimonial.model';

@Injectable({
  providedIn: 'root'
})
export class TestimonialService {
  private http = inject(HttpClient);
  private readonly storageKey = 'mf_testimonials';
  private readonly web3FormsUrl = 'https://api.web3forms.com/submit';
  private readonly accessKey = 'c5c21acd-d629-42e3-a5c3-cda09275d390';

  private readonly initialTestimonials: TestimonialItem[] = [
    {
      id: 'test-1',
      clientName: 'Julian Vance',
      role: 'Managing Partner',
      company: 'Lumina Dining & Lounge',
      industry: 'Hospitality',
      quote: 'Moments Freeze didn’t just create ads; they transformed how our entire city perceives our restaurant. Their 4K video shoot captured the soul of our dining room, and we’ve been fully booked every weekend since.',
      rating: 5,
      avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
      featured: true,
      date: '2026-04-12'
    },
    {
      id: 'test-2',
      clientName: 'Elena Rostova',
      role: 'Principal Broker',
      company: 'Haven Properties',
      industry: 'Real Estate',
      quote: 'Their drone walkthroughs and targeted PPC campaigns are the gold standard. We sold two luxury estates within 30 days of launch that had previously sat on the market for six months.',
      rating: 5,
      avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80',
      featured: true,
      date: '2026-06-08'
    },
    {
      id: 'test-3',
      clientName: 'Marcus Sterling',
      role: 'Founder & Master Jeweler',
      company: 'Aurora Handcrafted Goods',
      industry: 'Retail',
      quote: 'Working with Moments Freeze is like having an elite in-house creative agency. They took our boutique brand from a quiet local secret to the go-to jeweler for custom commissions across the region.',
      rating: 5,
      avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
      featured: true,
      date: '2026-08-14'
    },
    {
      id: 'test-4',
      clientName: 'Dr. Clara Thorne',
      role: 'Medical Director',
      company: 'Serenity Wellness Clinic',
      industry: 'Healthcare',
      quote: 'In aesthetic medicine, trust is everything. The team treated our clinic with immense sensitivity and produced physician videos that made patients feel completely comfortable before even walking in.',
      rating: 5,
      avatarUrl: 'https://images.unsplash.com/photo-1594824813627-7f511e641777?auto=format&fit=crop&w=200&q=80',
      featured: false,
      date: '2026-09-20'
    },
    {
      id: 'test-5',
      clientName: 'Derrick Thorne',
      role: 'Head Coach & Owner',
      company: 'Apex Performance Academy',
      industry: 'Education',
      quote: 'Our gym was running on empty after New Year resolution drop-offs. Moments Freeze created high-tempo reels that brought in over 240 new members in just two months. Unbelievable ROI.',
      rating: 5,
      avatarUrl: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=200&q=80',
      featured: true,
      date: '2026-10-11'
    }
  ];

  private testimonialsSignal = signal<TestimonialItem[]>(this.loadFromStorage());

  readonly items = this.testimonialsSignal.asReadonly();
  readonly featuredItems = computed(() => this.testimonialsSignal().filter(t => t.featured));

  constructor() {
    if (!localStorage.getItem(this.storageKey)) {
      this.saveToStorage(this.initialTestimonials);
    }
  }

  private loadFromStorage(): TestimonialItem[] {
    try {
      const data = localStorage.getItem(this.storageKey);
      if (data) {
        return JSON.parse(data);
      }
    } catch {
      // Fallback
    }
    return this.initialTestimonials;
  }

  private saveToStorage(items: TestimonialItem[]): void {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(items));
    } catch {
      // Storage unavailable
    }
  }

  addTestimonial(item: Omit<TestimonialItem, 'id' | 'date'>): TestimonialItem {
    const newItem: TestimonialItem = {
      ...item,
      id: 'test-' + Date.now(),
      date: new Date().toISOString().split('T')[0]
    };
    const updated = [newItem, ...this.testimonialsSignal()];
    this.testimonialsSignal.set(updated);
    this.saveToStorage(updated);

    // Send instant email notification to admin via Web3Forms
    const payload = {
      access_key: this.accessKey,
      name: item.clientName,
      company: item.company,
      role: item.role,
      rating: `${item.rating} / 5 Stars`,
      serviceCategory: item.serviceCategory,
      quote: item.quote,
      subject: `⭐ [New Testimonial] ${item.clientName} (${item.company}) — ${item.rating} Stars`,
      from_name: 'Moments Freeze Reviews'
    };

    this.http.post(this.web3FormsUrl, payload, {
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      }
    }).pipe(
      catchError(() => of(null))
    ).subscribe();

    return newItem;
  }

  deleteTestimonial(id: string): void {
    const updated = this.testimonialsSignal().filter(t => t.id !== id);
    this.testimonialsSignal.set(updated);
    this.saveToStorage(updated);
  }
}
