/**
 * Purpose: Main Home page controller managing Hero actions, About Us story & client metrics, mobile pillar swipe carousel, separated category-wise portfolio groups, and video/photo lightbox modal.
 * Impact if changed: Editing PORTFOLIO_CATEGORY_META, categoriesFilter, aboutPillars, or modal methods directly changes the main landing page (/) and reel playback.
 */

import { ActivatedRoute, RouterLink } from '@angular/router';
import { Component, ElementRef, HostListener, NgZone, OnDestroy, OnInit, PLATFORM_ID, ViewChild, computed, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Subscription } from 'rxjs';
import { PortfolioService, resolveMediaUrl } from '../../core/services/portfolio.service';

import { PortfolioItem } from '../../core/models/portfolio.model';
import { ScrollRevealDirective } from '../../shared/directives/scroll-reveal.directive';
import { SectionHeadingComponent } from '../../shared/components/section-heading/section-heading.component';
import { SeoService } from '../../core/services/seo.service';
import { ServiceDataService } from '../../core/services/service-data.service';
import { StatCounterComponent } from '../../shared/components/stat-counter/stat-counter.component';
import { VideoPlayerComponent } from '../../shared/components/video-player/video-player.component';
import { NavigationScrollService } from '../../shared/services/navigation-scroll.service';
import { SmoothScrollService } from '../../shared/services/smooth-scroll.service';

export interface PortfolioCategoryGroup {
  key: string;
  label: string;
  subtitle: string;
  items: PortfolioItem[];
}

const PORTFOLIO_CATEGORY_META: { key: string; label: string; subtitle: string }[] = [
  { key: 'College', label: 'College', subtitle: 'Campus films, orientation recaps, and student reels' },
  { key: 'Model', label: 'Model', subtitle: 'Outdoor portraits and creative edit reels' },
  { key: 'Photoshoot', label: 'Photoshoot', subtitle: 'Food, salon interior, and portrait stills' },
  { key: 'Cafe', label: 'Cafe & Dessert', subtitle: 'Kitchen, menu, and ice cream shop promo reels' },
  { key: 'Lifestyle', label: 'Lifestyle', subtitle: 'Salon grooming and shop-floor video' },
];

/**
 * HomeComponent
 * Single-Page Public Architecture for Moments Freeze.
 * Unifies Home, Services Showcase (Horizontal Carousel on Mobile),
 * and Separated Category-Wise Portfolio Gallery.
 */
@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    RouterLink,
    SectionHeadingComponent,
    StatCounterComponent,
    ScrollRevealDirective,
    VideoPlayerComponent
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent implements OnInit, OnDestroy {
  private route = inject(ActivatedRoute);
  private serviceData = inject(ServiceDataService);
  private portfolioService = inject(PortfolioService);
  private seo = inject(SeoService);
  private ngZone = inject(NgZone);
  private platformId = inject(PLATFORM_ID);
  private navScroll = inject(NavigationScrollService);
  private smoothScroll = inject(SmoothScrollService);

  @ViewChild('heroBackdrop') private heroBackdropRef?: ElementRef<HTMLElement>;
  @ViewChild('whyUsMediaWrap') private whyUsMediaWrapRef?: ElementRef<HTMLElement>;
  @ViewChild('whyUsParallaxImg') private whyUsParallaxImgRef?: ElementRef<HTMLElement>;

  // Core Creative Pillars & Services Data
  categories = this.serviceData.getCategories();

  // About Us Value Highlights
  aboutPillars = [
    {
      title: 'Shot at Your Location',
      desc: 'We film each reel, brand video, and photo inside your cafe, campus, or shop.'
    },
    {
      title: 'Plain-English Reporting',
      desc: 'We track Google Maps views, reach, calls, and enquiries in plain reports.'
    },
    {
      title: 'Direct Team Access',
      desc: 'Message the crew shooting your video and running your ads on WhatsApp.'
    },
    {
      title: 'One Team Start to Finish',
      desc: 'The same crew handles planning, filming, editing, and local ad setup.'
    }
  ];

  // Live sub-pixel scroll parallax for Hero & Why Us visuals (GPU translate3d outside NgZone)
  private parallaxRafId: number | null = null;
  private unsubSmoothScroll?: () => void;
  private isScrollLocked = false;
  private boundParallaxScroll = (): void => {
    if (this.smoothScroll.isActive()) return;
    if (this.parallaxRafId !== null) return;
    this.parallaxRafId = window.requestAnimationFrame(() => {
      this.parallaxRafId = null;
      this.applyParallax(window.scrollY);
    });
  };

  private applyParallax(y: number): void {
    const vh = window.innerHeight;
    const heroEl = this.heroBackdropRef?.nativeElement;
    if (heroEl && y < vh + 200) {
      // Sub-pixel float avoids 1px stepping/judder during slow wheel glide
      heroEl.style.transform = `translate3d(0, ${(y * 0.16).toFixed(2)}px, 0)`;
    }

    const wrap = this.whyUsMediaWrapRef?.nativeElement;
    const img = this.whyUsParallaxImgRef?.nativeElement;
    if (wrap && img) {
      const rect = wrap.getBoundingClientRect();
      if (rect.bottom > -120 && rect.top < vh + 120) {
        const progress = ((vh - rect.top) / (vh + rect.height)) - 0.5;
        const offsetY = Math.max(-24, Math.min(24, progress * -42));
        img.style.transform = `translate3d(0, ${offsetY.toFixed(2)}px, 0) scale(1.12)`;
      }
    }
  }

  // Mobile Carousel State & 2.5s Auto-Slide Timer
  activeSlideIndex = signal<number>(0);
  private readonly autoSlideIntervalMs = 2500;
  private autoSlideTimer: ReturnType<typeof setInterval> | null = null;
  private resumeTimer: ReturnType<typeof setTimeout> | null = null;
  private isCarouselPaused = false;

  // Category-Wise Portfolio Filter & Lightbox Modal
  categoriesFilter = ['All', 'College', 'Model', 'Photoshoot', 'Cafe', 'Lifestyle'];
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
  @ViewChild('modalDialog') private modalDialogRef?: ElementRef<HTMLElement>;
  @ViewChild('modalCloseBtn') private modalCloseBtnRef?: ElementRef<HTMLButtonElement>;
  private lastFocusedElement: HTMLElement | null = null;
  private previousBodyOverflow = '';
  private fragmentSub?: Subscription;

  getMediaUrl(path?: string): string {
    return resolveMediaUrl(path || '');
  }

  ngOnInit(): void {
    this.seo.updateMeta(
      'Moments Freeze | Reels, Photoshoots, Web & Local Marketing',
      'On-location reels, brand videos, commercial photoshoots, SEO, and ads for local businesses. Freeze your golden moments.',
      'assets/photos/posters/college-landscape.jpg',
      '/'
    );

    // Support smooth gliding to section when navigating from external deep link with fragment
    this.fragmentSub = this.route.fragment.subscribe(fragment => {
      if (fragment) {
        setTimeout(() => {
          this.navScroll.glideToElement(fragment);
        }, 80);
      }
    });
    // Start 2.5-second auto-slide for the mobile Services carousel (respects reduced motion)
    if (isPlatformBrowser(this.platformId) && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      this.startAutoSlide();
      this.ngZone.runOutsideAngular(() => {
        window.addEventListener('scroll', this.boundParallaxScroll, { passive: true });
      });
      this.unsubSmoothScroll = this.smoothScroll.onScroll((y) => {
        this.applyParallax(y);
      });
      this.applyParallax(window.scrollY);
    }
  }

  ngOnDestroy(): void {
    this.stopAutoSlide();
    this.fragmentSub?.unsubscribe();
    this.unsubSmoothScroll?.();
    this.unsubSmoothScroll = undefined;
    if (isPlatformBrowser(this.platformId)) {
      window.removeEventListener('scroll', this.boundParallaxScroll);
      if (this.parallaxRafId !== null) {
        window.cancelAnimationFrame(this.parallaxRafId);
        this.parallaxRafId = null;
      }
    }
    if (this.resumeTimer) {
      clearTimeout(this.resumeTimer);
      this.resumeTimer = null;
    }
    this.unlockBodyScroll();
  }

  // ---------------------------------------------------------------------------
  // Creative Pillars Carousel Controls (2.5s mobile auto-slide + swipe, dots, arrows)
  // ---------------------------------------------------------------------------
  pauseAutoSlide(): void {
    this.isCarouselPaused = true;
    if (this.resumeTimer) {
      clearTimeout(this.resumeTimer);
      this.resumeTimer = null;
    }
  }

  resumeAutoSlide(delayMs = 0): void {
    if (this.resumeTimer) {
      clearTimeout(this.resumeTimer);
      this.resumeTimer = null;
    }
    if (delayMs > 0) {
      this.resumeTimer = setTimeout(() => {
        this.isCarouselPaused = false;
        this.resetAutoSlideTimer();
      }, delayMs);
    } else {
      this.isCarouselPaused = false;
      this.resetAutoSlideTimer();
    }
  }

  nextSlide(): void {
    this.goTo((this.activeSlideIndex() + 1) % this.categories.length);
    this.resetAutoSlideTimer();
  }

  prevSlide(): void {
    this.goTo((this.activeSlideIndex() - 1 + this.categories.length) % this.categories.length);
    this.resetAutoSlideTimer();
  }

  scrollToSlide(index: number): void {
    this.goTo(index);
    this.resetAutoSlideTimer();
  }

  private startAutoSlide(): void {
    this.stopAutoSlide();
    this.autoSlideTimer = setInterval(() => {
      if (this.isCarouselPaused || this.activeModalItem() !== null) return;
      if (typeof document !== 'undefined' && document.hidden) return;
      const container = document.getElementById('pillar-carousel-track');
      // Only auto-slide when the track is horizontally scrollable (mobile/tablet < 1024px)
      if (!container || container.scrollWidth <= container.clientWidth + 4) return;
      this.goTo((this.activeSlideIndex() + 1) % this.categories.length);
    }, this.autoSlideIntervalMs);
  }

  private stopAutoSlide(): void {
    if (this.autoSlideTimer) {
      clearInterval(this.autoSlideTimer);
      this.autoSlideTimer = null;
    }
  }

  private resetAutoSlideTimer(): void {
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    this.startAutoSlide();
  }

  private goTo(index: number): void {
    this.activeSlideIndex.set(index);
    const container = document.getElementById('pillar-carousel-track');
    if (!container) return;
    const card = container.querySelectorAll('.catalogue-card')[index] as HTMLElement | undefined;
    if (!card) return;
    const maxScroll = Math.max(0, container.scrollWidth - container.clientWidth);
    const rawLeft = card.offsetLeft - container.offsetLeft - (container.clientWidth - card.offsetWidth) / 2;
    const left = Math.max(0, Math.min(maxScroll, rawLeft));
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
    if (isPlatformBrowser(this.platformId)) {
      window.requestAnimationFrame(() => this.smoothScroll.resize());
    }
  }

  @HostListener('document:keydown', ['$event'])
  onDocumentKeydown(event: KeyboardEvent): void {
    if (!this.activeModalItem()) return;

    if (event.key === 'Escape') {
      // Let native video fullscreen exit first on the first Escape press.
      if (document.fullscreenElement) {
        return;
      }
      event.preventDefault();
      this.closeModal();
      return;
    }

    if (event.key === 'Tab') {
      this.trapFocusInModal(event);
    }
  }

  openModal(item: PortfolioItem, event: Event): void {
    event.stopPropagation();
    if (typeof document !== 'undefined') {
      this.lastFocusedElement = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      this.previousBodyOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      if (!this.isScrollLocked) {
        this.isScrollLocked = true;
        this.smoothScroll.pause();
      }
    }
    this.activeModalItem.set(item);
    setTimeout(() => {
      this.modalCloseBtnRef?.nativeElement?.focus();
    }, 0);
  }

  closeModal(): void {
    if (!this.activeModalItem()) return;
    this.activeModalItem.set(null);
    this.unlockBodyScroll();
    const toRestore = this.lastFocusedElement;
    this.lastFocusedElement = null;
    setTimeout(() => {
      toRestore?.focus();
    }, 0);
  }

  private unlockBodyScroll(): void {
    if (typeof document !== 'undefined' && document.body.style.overflow === 'hidden') {
      document.body.style.overflow = this.previousBodyOverflow;
    }
    if (this.isScrollLocked) {
      this.isScrollLocked = false;
      this.smoothScroll.resume();
    }
  }

  private trapFocusInModal(event: KeyboardEvent): void {
    const dialog = this.modalDialogRef?.nativeElement;
    if (!dialog) return;
    const focusables = Array.from(
      dialog.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), video[controls], [tabindex]:not([tabindex="-1"])'
      )
    ).filter(el => el.offsetParent !== null);

    if (focusables.length === 0) {
      event.preventDefault();
      dialog.focus();
      return;
    }

    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    const active = document.activeElement as HTMLElement | null;

    if (event.shiftKey) {
      if (!active || active === first || !dialog.contains(active)) {
        event.preventDefault();
        last.focus();
      }
    } else if (!active || active === last || !dialog.contains(active)) {
      event.preventDefault();
      first.focus();
    }
  }

  scrollToSection(sectionId: string, event?: Event): void {
    this.navScroll.scrollToSection(sectionId, event);
  }
}