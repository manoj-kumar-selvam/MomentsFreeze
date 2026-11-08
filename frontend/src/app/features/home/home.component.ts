import { Component, inject, OnInit, signal, computed } from '@angular/core';
import { RouterLink, ActivatedRoute } from '@angular/router';
import { ServiceDataService } from '../../core/services/service-data.service';
import { PortfolioService } from '../../core/services/portfolio.service';
import { SeoService } from '../../core/services/seo.service';
import { PortfolioItem } from '../../core/models/portfolio.model';
import { SectionHeadingComponent } from '../../shared/components/section-heading/section-heading.component';
import { ConsultationFormComponent } from '../../shared/components/consultation-form/consultation-form.component';
import { FeedbackFormComponent } from '../../shared/components/feedback-form/feedback-form.component';
import { ScrollRevealDirective } from '../../shared/directives/scroll-reveal.directive';
import { TiltDirective } from '../../shared/directives/tilt.directive';

/**
 * HomeComponent
 * Single-Page Public Architecture for Moments Freeze (GEMINI.md Sections 8 & 9).
 * Unifies Home, About, Services & Work Showcase (Horizontal Carousel on Mobile),
 * Portfolio Filter Gallery, Client Feedback Form, and Contact into one fluidly animated document.
 */
@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    RouterLink,
    SectionHeadingComponent,
    ConsultationFormComponent,
    FeedbackFormComponent,
    ScrollRevealDirective,
    TiltDirective
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private serviceData = inject(ServiceDataService);
  private portfolioService = inject(PortfolioService);
  private seo = inject(SeoService);

  // Core Creative Pillars & Services Data
  categories = this.serviceData.getCategories();

  // Mobile Carousel State
  activeSlideIndex = signal<number>(0);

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

  ngOnInit(): void {
    this.seo.updateMeta(
      'Moments Freeze — Boutique Digital Marketing & Cinema Agency',
      'We combine cinema-grade photo and video production with high-converting local advertising, short films, and commercial photoshoots.'
    );

    // Support smooth scrolling to section when navigating from external page with fragment
    this.route.fragment.subscribe(fragment => {
      if (fragment) {
        setTimeout(() => {
          const el = document.getElementById(fragment);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth' });
          }
        }, 150);
      }
    });
  }

  // Carousel Controls
  nextSlide(): void {
    const next = (this.activeSlideIndex() + 1) % this.categories.length;
    this.scrollToSlide(next);
  }

  prevSlide(): void {
    const prev = (this.activeSlideIndex() - 1 + this.categories.length) % this.categories.length;
    this.scrollToSlide(prev);
  }

  scrollToSlide(index: number): void {
    this.activeSlideIndex.set(index);
    const container = document.getElementById('pillar-carousel-track');
    if (container) {
      const cards = container.querySelectorAll('.catalogue-card');
      if (cards[index]) {
        (cards[index] as HTMLElement).scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      }
    }
  }

  onCarouselScroll(event: Event): void {
    const el = event.target as HTMLElement;
    if (!el) return;
    const scrollLeft = el.scrollLeft;
    const cardWidth = el.offsetWidth * 0.85;
    const index = Math.round(scrollLeft / cardWidth);
    if (index >= 0 && index < this.categories.length && index !== this.activeSlideIndex()) {
      this.activeSlideIndex.set(index);
    }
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
