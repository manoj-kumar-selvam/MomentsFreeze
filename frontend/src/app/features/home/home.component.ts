import { Component, inject, OnInit, OnDestroy, AfterViewInit, signal, computed, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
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
export class HomeComponent implements OnInit, AfterViewInit, OnDestroy {
  private route = inject(ActivatedRoute);
  private serviceData = inject(ServiceDataService);
  private portfolioService = inject(PortfolioService);
  private seo = inject(SeoService);
  private platformId = inject(PLATFORM_ID);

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

  // ---------------------------------------------------------------------------
  // Carousel Controls + gentle auto-play (mobile only)
  // ---------------------------------------------------------------------------
  private readonly AUTOPLAY_MS = 4500;       // time each pillar stays on screen
  private readonly RESUME_AFTER_MS = 8000;   // wait after the visitor touches it
  private autoplayTimer?: ReturnType<typeof setInterval>;
  private resumeTimer?: ReturnType<typeof setTimeout>;
  private observer?: IntersectionObserver;
  private inView = false;
  private userPaused = false;

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    const track = document.getElementById('pillar-carousel-track');
    if (!track || !('IntersectionObserver' in window)) return;
    // Only auto-slide while the carousel is actually visible on screen
    this.observer = new IntersectionObserver(([entry]) => {
      this.inView = entry.isIntersecting;
      this.inView ? this.startAutoplay() : this.stopAutoplay();
    }, { threshold: 0.4 });
    this.observer.observe(track);
  }

  ngOnDestroy(): void {
    this.stopAutoplay();
    clearTimeout(this.resumeTimer);
    this.observer?.disconnect();
  }

  private canAutoplay(): boolean {
    if (!isPlatformBrowser(this.platformId)) return false;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobileCarousel = window.matchMedia('(max-width: 1023px)').matches; // desktop shows a grid
    return !reduced && isMobileCarousel && this.inView && !this.userPaused;
  }

  startAutoplay(): void {
    this.stopAutoplay();
    if (!this.canAutoplay()) return;
    this.autoplayTimer = setInterval(() => {
      if (this.canAutoplay()) {
        this.goTo((this.activeSlideIndex() + 1) % this.categories.length);
      }
    }, this.AUTOPLAY_MS);
  }

  stopAutoplay(): void {
    clearInterval(this.autoplayTimer);
    this.autoplayTimer = undefined;
  }

  /** Visitor touched / hovered the carousel: stop auto-sliding, resume later. */
  pauseAutoplay(): void {
    this.userPaused = true;
    this.stopAutoplay();
    clearTimeout(this.resumeTimer);
  }

  /** Visitor let go: resume auto-play after a calm delay. */
  resumeAutoplaySoon(): void {
    clearTimeout(this.resumeTimer);
    this.resumeTimer = setTimeout(() => {
      this.userPaused = false;
      this.startAutoplay();
    }, this.RESUME_AFTER_MS);
  }

  nextSlide(): void {
    this.pauseAutoplay();
    this.goTo((this.activeSlideIndex() + 1) % this.categories.length);
    this.resumeAutoplaySoon();
  }

  prevSlide(): void {
    this.pauseAutoplay();
    this.goTo((this.activeSlideIndex() - 1 + this.categories.length) % this.categories.length);
    this.resumeAutoplaySoon();
  }

  scrollToSlide(index: number): void {
    this.pauseAutoplay();
    this.goTo(index);
    this.resumeAutoplaySoon();
  }

  /**
   * Slides the track right-to-left to the given card.
   * Uses scrollTo on the track only, so the PAGE never jumps up/down or sideways
   * (scrollIntoView could scroll the whole page).
   */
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
    // Find the card whose centre is closest to the centre of the track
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
