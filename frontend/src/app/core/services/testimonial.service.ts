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
  private readonly storageKey = 'mf_testimonials_v2';
  private readonly web3FormsUrl = 'https://api.web3forms.com/submit';
  private readonly accessKey = 'c5c21acd-d629-42e3-a5c3-cda09275d390';

  // Starts empty in live mode so only real client feedback is shown once submitted.
  private readonly initialTestimonials: TestimonialItem[] = [];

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
      subject: `[New Testimonial] ${item.clientName} (${item.company}) - ${item.rating} Stars`,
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
