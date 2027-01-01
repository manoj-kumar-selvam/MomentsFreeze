/**
 * Purpose: Single source of truth for silky eased anchor navigation across Header, Footer, Home, and Service Detail pages.
 * Impact if changed: Controls smooth scroll timing, sticky header offset, cancellation on manual scroll, and section arrival highlight.
 */
import { Injectable, OnDestroy, PLATFORM_ID, inject } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { isPlatformBrowser } from '@angular/common';
import { filter } from 'rxjs/operators';
import { Subscription } from 'rxjs';
import { SmoothScrollService } from './smooth-scroll.service';

@Injectable({ providedIn: 'root' })
export class NavigationScrollService implements OnDestroy {
  private router = inject(Router);
  private platformId = inject(PLATFORM_ID);
  private smoothScroll = inject(SmoothScrollService);

  private activeRafId: number | null = null;
  private arrivalTimer: ReturnType<typeof setTimeout> | null = null;
  private lastArrivedEl: HTMLElement | null = null;
  private pendingSectionId: string | null = null;
  private routerSub?: Subscription;

  private readonly cancelEvents = ['wheel', 'touchstart', 'pointerdown'] as const;
  private readonly boundCancel = (): void => {
    this.cancelScroll();
  };

  constructor() {
    if (isPlatformBrowser(this.platformId)) {
      this.routerSub = this.router.events
        .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
        .subscribe(() => {
          if (this.pendingSectionId) {
            const targetId = this.pendingSectionId;
            this.pendingSectionId = null;
            this.waitAndGlide(targetId, 0);
          }
        });
    }
  }

  /** Smoothly scrolls to a section on the Home page, navigating back first if on another route. */
  scrollToSection(sectionId: string, event?: Event): void {
    if (event) {
      event.preventDefault();
    }
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    const onHome = this.router.url === '/' || this.router.url.startsWith('/#');
    if (onHome) {
      this.glideToElement(sectionId);
      return;
    }

    this.pendingSectionId = sectionId;
    void this.router.navigate(['/']);
  }

  /** Smoothly glides directly to an element id on the current route (e.g. #what-we-did or #home). */
  glideToElement(sectionId: string): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    this.cancelScroll();

    const targetEl = sectionId === 'home' ? document.body : document.getElementById(sectionId);
    if (!targetEl) {
      return;
    }

    const headerOffset = sectionId === 'home' ? 0 : this.getHeaderOffset();
    const startY = window.scrollY;
    const rawTargetY = sectionId === 'home'
      ? 0
      : targetEl.getBoundingClientRect().top + startY - headerOffset;
    const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    const targetY = Math.max(0, Math.min(maxScroll, rawTargetY));
    const distance = targetY - startY;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || Math.abs(distance) < 4) {
      window.scrollTo(0, targetY);
      if (sectionId !== 'home') {
        this.pulseArrival(targetEl);
      }
      return;
    }

    // Distance-scaled luxury duration: crisp on short jumps, silky on full-page glides
    const duration = Math.min(820, Math.max(480, Math.abs(distance) * 0.42));

    // When Lenis is active, delegate the glide directly so wheel momentum and anchor glides stay unified
    if (this.smoothScroll.isActive()) {
      this.smoothScroll.scrollTo(targetY, {
        duration: duration / 1000,
        easing: (t: number) => this.easeOutQuint(t),
        onComplete: () => {
          if (sectionId !== 'home') {
            this.pulseArrival(targetEl);
          }
        }
      });
      return;
    }

    const startTime = performance.now();

    this.attachCancelListeners();

    const step = (now: number): void => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / duration);
      const eased = this.easeOutQuint(t);
      const nextY = startY + distance * eased;

      // Pass instant behavior so global CSS scroll-behavior: smooth never fights our eased rAF steps
      window.scrollTo({ top: nextY, behavior: 'instant' as ScrollBehavior });

      if (t < 1) {
        this.activeRafId = window.requestAnimationFrame(step);
      } else {
        this.activeRafId = null;
        this.detachCancelListeners();
        if (sectionId !== 'home') {
          this.pulseArrival(targetEl);
        }
      }
    };

    this.activeRafId = window.requestAnimationFrame(step);
  }

  /** Smoothly scrolls to the very top of the page (used on service page switches). */
  scrollToTop(): void {
    this.glideToElement('home');
  }

  /** Immediately resets scroll position to top without animation (used after route changes). */
  jumpToTop(): void {
    this.cancelScroll();
    this.smoothScroll.scrollTo(0, { immediate: true });
  }

  cancelScroll(): void {
    if (this.activeRafId !== null) {
      window.cancelAnimationFrame(this.activeRafId);
      this.activeRafId = null;
    }
    this.detachCancelListeners();
  }

  private waitAndGlide(sectionId: string, attempt: number): void {
    if (document.getElementById(sectionId) || sectionId === 'home') {
      // Allow two frames for layout metrics (fonts/spacing) to settle before measuring offset
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          this.glideToElement(sectionId);
        });
      });
      return;
    }
    if (attempt < 15) {
      setTimeout(() => this.waitAndGlide(sectionId, attempt + 1), 40);
    }
  }

  private pulseArrival(targetEl: HTMLElement): void {
    if (this.arrivalTimer) {
      clearTimeout(this.arrivalTimer);
      this.arrivalTimer = null;
    }
    if (this.lastArrivedEl) {
      this.lastArrivedEl.classList.remove('mf-section-arrived');
      this.lastArrivedEl = null;
    }

    targetEl.classList.remove('mf-section-arrived');
    // Double rAF cleanly restarts the subtle arrival sheen even when clicking the same nav item twice
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        targetEl.classList.add('mf-section-arrived');
        this.lastArrivedEl = targetEl;
        this.arrivalTimer = setTimeout(() => {
          targetEl.classList.remove('mf-section-arrived');
          this.lastArrivedEl = null;
          this.arrivalTimer = null;
        }, 950);
      });
    });
  }

  private getHeaderOffset(): number {
    const header = document.querySelector<HTMLElement>('.site-header');
    return (header?.offsetHeight ?? 80) + 12;
  }

  private easeOutQuint(t: number): number {
    return 1 - Math.pow(1 - t, 5);
  }

  private attachCancelListeners(): void {
    for (const evt of this.cancelEvents) {
      window.addEventListener(evt, this.boundCancel, { passive: true });
    }
  }

  private detachCancelListeners(): void {
    for (const evt of this.cancelEvents) {
      window.removeEventListener(evt, this.boundCancel);
    }
  }

  ngOnDestroy(): void {
    this.cancelScroll();
    if (this.arrivalTimer) {
      clearTimeout(this.arrivalTimer);
      this.arrivalTimer = null;
    }
    this.routerSub?.unsubscribe();
  }
}
