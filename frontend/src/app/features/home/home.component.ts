import { Component, inject, OnInit, signal, computed } from '@angular/core';
import { RouterLink, ActivatedRoute } from '@angular/router';
import { ServiceDataService } from '../../core/services/service-data.service';
import { PortfolioService, resolveMediaUrl } from '../../core/services/portfolio.service';
import { SeoService } from '../../core/services/seo.service';
import { PortfolioItem } from '../../core/models/portfolio.model';
import { SectionHeadingComponent } from '../../shared/components/section-heading/section-heading.component';
import { ConsultationFormComponent } from '../../shared/components/consultation-form/consultation-form.component';
import { FeedbackFormComponent } from '../../shared/components/feedback-form/feedback-form.component';
import { ScrollRevealDirective } from '../../shared/directives/scroll-reveal.directive';
import { TiltDirective } from '../../shared/directives/tilt.directive';

export interface PortfolioCategoryGroup {
  key: string;
  label: string;
  subtitle: string;
  items: PortfolioItem[];
}

const PORTFOLIO_CATEGORY_META: { key: string; label: string; subtitle: string }[] = [
  { key: 'College', label: 'College', subtitle: '4K campus films, orientation recaps, and student reels' },
  { key: 'Model', label: 'Model', subtitle: '4K outdoor portraits and creative model reels' },
  { key: 'Photoshoot', label: 'Photoshoot', subtitle: 'Commercial food, salon, and lookbook photography stills' },
  { key: 'Cafe', label: 'Cafe & Dessert', subtitle: 'Food, kitchen, and ice cream shop promo reels' },
  { key: 'Lifestyle', label: 'Lifestyle', subtitle: 'Grooming, store atmosphere, and everyday lifestyle shoots' },
  { key: 'Future', label: 'Future Works', subtitle: 'Upcoming client campaigns and next scheduled shoots' }
];

/**
 * HomeComponent
 * Single-Page Public Architecture for Moments Freeze.
 * Unifies Home, Services Showcase (Horizontal Carousel on Mobile),
 * Separated Category-Wise Portfolio Gallery, Client Feedback Form, and Contact.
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

  // Category-Wise Portfolio Filter & Lightbox Modal
  categoriesFilter = ['All', 'College', 'Model', 'Photoshoot', 'Cafe', 'Lifestyle', 'Future'];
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

  groupedPortfolio = computed<PortfolioCategoryGroup[]>(() => {
    const active = this.activeCategory();
    const items = this.allPortfolioItems();
    const groupsToShow = active === 'All'
      ? PORTFOLIO_CATEGORY_META
      : PORTFOLIO_CATEGORY_META.filter(m => m.key === active);

    return groupsToShow
      .map(meta => ({
        ...meta,
        items: items.filter(i => i.industry === meta.key)
      }))
      .filter(group => group.items.length > 0);
  });

  activeModalItem = signal<PortfolioItem | null>(null);

  getMediaUrl(path?: string): string {
    return resolveMediaUrl(path || '');
  }

  ngOnInit(): void {
    this.seo.updateMeta(
      'Moments Freeze — Digital Marketing, 4K Reels & Short Films',
      'Moments Freeze helps local brands grow with 4K reels, short films, photoshoots, SEO, and paid social ads. Freeze your golden moments.',
      '/assets/photos/posters/college-landscape.jpg',
      '/'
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

  // ---------------------------------------------------------------------------
  // Creative Pillars Carousel Controls (manual swipe, dots, and arrows on mobile)
  // ---------------------------------------------------------------------------
  nextSlide(): void {
    this.goTo((this.activeSlideIndex() + 1) % this.categories.length);
  }

  prevSlide(): void {
    this.goTo((this.activeSlideIndex() - 1 + this.categories.length) % this.categories.length);
  }

  scrollToSlide(index: number): void {
    this.goTo(index);
  }

  private goTo(index: number): void {
    this.activeSlideIndex.set(index);
    const container = document.getElementById('pillar-carousel-track');
    if (!container) return;
    const card = container.querySelectorAll('.catalogue-card')[index] as HTMLElement | undefined;
    if (!card) return;
    const left = card.offsetLeft - container.offsetLeft - (container.clientWidth - card.offsetWidth) / 2;
    container.scrollTo({ left, behavior: 'smooth' });
  }

  onCarouselScroll(event: Event): void {
    const el = event.target as HTMLElement;
    if (!el) return;
    const centre = el.scrollLeft + el.clientWidth / 2;
    const cards = el.querySelectorAll('.catalogue-card');
    let best = 0, bestDist = Infinity;
    cards.forEach((c, i) => {
      const card = c as HTMLElement;
      const dist = Math.abs(card.offsetLeft - el.offsetLeft + card.offsetWidth / 2 - centre);
      if (dist < bestDist) { bestDist = dist; best = i; }
    });
    if (best !== this.activeSlideIndex()) this.activeSlideIndex.set(best);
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
