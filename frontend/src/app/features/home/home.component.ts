import { Component, inject, OnInit, signal, computed } from '@angular/core';
import { ServiceDataService } from '../../core/services/service-data.service';
import { PortfolioService } from '../../core/services/portfolio.service';
import { TestimonialService } from '../../core/services/testimonial.service';
import { SeoService } from '../../core/services/seo.service';
import { PortfolioItem } from '../../core/models/portfolio.model';
import { SectionHeadingComponent } from '../../shared/components/section-heading/section-heading.component';
import { StatCounterComponent } from '../../shared/components/stat-counter/stat-counter.component';
import { ConsultationFormComponent } from '../../shared/components/consultation-form/consultation-form.component';
import { ScrollRevealDirective } from '../../shared/directives/scroll-reveal.directive';
import { TiltDirective } from '../../shared/directives/tilt.directive';

/**
 * HomeComponent
 * Single-Page Public Architecture for Moments Freeze (GEMINI.md Sections 8 & 9).
 * Unifies Home, About, Services (Digital Marketing + 6 Sub-services, Short Films, Photoshoot),
 * Portfolio, Testimonials, and Contact into one continuous, fluidly animated document.
 */
@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    SectionHeadingComponent,
    StatCounterComponent,
    ConsultationFormComponent,
    ScrollRevealDirective,
    TiltDirective
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent implements OnInit {
  private serviceData = inject(ServiceDataService);
  private portfolioService = inject(PortfolioService);
  private testimonialService = inject(TestimonialService);
  private seo = inject(SeoService);

  // Core Creative Pillars & Services Data
  categories = this.serviceData.getCategories();
  subServices = this.serviceData.getAllServices();
  shortFilms = this.serviceData.getShortFilmSamples();
  photoshootStyles = this.serviceData.getPhotoshootStyles();

  // Portfolio with Industry Filters & Lightbox Modal
  categoriesFilter = ['All', 'Hospitality', 'Real Estate', 'Retail', 'Healthcare', 'Education'];
  activeCategory = signal<string>('All');
  allPortfolioItems = this.portfolioService.items;

  filteredPortfolio = computed(() => {
    const cat = this.activeCategory();
    const items = this.allPortfolioItems();
    if (cat === 'All') {
      return items;
    }
    return items.filter(item => item.industry === cat);
  });

  activeModalItem = signal<PortfolioItem | null>(null);

  // Testimonials Data
  testimonials = this.testimonialService.items;

  videoStories = [
    {
      title: 'How Lumina Filled Their Dining Room Every Weekend',
      client: 'Julian Vance, Lumina Dining',
      duration: '2:14 min',
      thumbnail: 'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=800&q=80'
    },
    {
      title: 'Selling Out Luxury Estates in Record Time',
      client: 'Elena Rostova, Haven Properties',
      duration: '1:48 min',
      thumbnail: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80'
    }
  ];

  // Agency Philosophy & Methodology Data
  agencyValues = [
    {
      title: 'Cinematic Originality',
      desc: 'We never recycle generic stock footage or AI shortcuts. Every frame is filmed specifically for your business, capturing authentic local flavor.'
    },
    {
      title: 'Zero Vanity Metrics',
      desc: 'Likes and impressions are meaningless unless they turn into phone calls, bookings, foot traffic, and profitable return on ad spend.'
    },
    {
      title: 'Boutique Proximity',
      desc: 'We intentionally limit our active client roster to guarantee senior-level attention, rapid turnaround, and deep strategic focus.'
    },
    {
      title: 'Total Transparency',
      desc: 'Direct access to your live analytics, raw media files, ad account metrics, and monthly ROI reviews without hidden agency markups.'
    }
  ];

  workflowStages = [
    {
      step: '01',
      title: 'Concept & Storyboarding',
      desc: 'We map out your business positioning, target local demographics, and craft a detailed shot list and conversion strategy.'
    },
    {
      step: '02',
      title: 'Cinema Production Shoot',
      desc: 'Our full production crew arrives on-site with 4K cinema cameras, aerial drones, and studio lighting to freeze your golden moments.'
    },
    {
      step: '03',
      title: 'Post-Production & Tuning',
      desc: 'We color grade, sound design, and edit high-impact commercial cuts for web, social feeds, reels, and paid ads.'
    },
    {
      step: '04',
      title: 'Local SEO & Ad Deployment',
      desc: 'We launch localized Google Maps dominance, paid search campaigns, and targeted social funnels with continuous bid optimization.'
    }
  ];

  ngOnInit(): void {
    this.seo.updateMeta(
      'Moments Freeze — Boutique Digital Marketing Agency | Freeze Your Golden Moments',
      'We combine cinema-grade photo and video production with high-converting local advertising, short films, and commercial photoshoots.'
    );
  }

  setCategory(cat: string): void {
    this.activeCategory.set(cat);
  }

  openModal(item: PortfolioItem, event: Event): void {
    event.stopPropagation();
    this.activeModalItem.set(item);
  }

  closeModal(): void {
    this.activeModalItem.set(null);
  }

  scrollToSection(sectionId: string, event?: Event): void {
    if (event) {
      event.preventDefault();
    }
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }
}
