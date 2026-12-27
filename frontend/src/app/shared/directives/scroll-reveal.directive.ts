/**
 * Purpose: IntersectionObserver directive that reveals sections/cards with smooth up, left, right, scale, or fade animations as they scroll into view.
 * Impact if changed: Removing or changing CSS classes breaks element visibility (.reveal-init stays opacity: 0) anywhere appScrollReveal is used.
 */
import { Directive, ElementRef, Input, OnInit, OnDestroy, Renderer2, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

/**
 * ScrollRevealDirective
 * Native IntersectionObserver-based reveal animations for Angular 19 standalone.
 * Fulfills GEMINI.md Section 8: Smooth scroll animations (slide-up, slide-left,
 * slide-right, scale, and fade) with staggered timing and zero external dependencies.
 */
@Directive({
  selector: '[appScrollReveal]',
  standalone: true
})
export class ScrollRevealDirective implements OnInit, OnDestroy {
  private el = inject(ElementRef);
  private renderer = inject(Renderer2);
  private platformId = inject(PLATFORM_ID);

  /** Animation variant: 'up' (default) | 'left' | 'right' | 'scale' | 'fade' */
  @Input('appScrollReveal') animationType: 'up' | 'left' | 'right' | 'scale' | 'fade' | '' = 'up';

  /** Delay in milliseconds before triggering the animation */
  @Input() revealDelay = 0;

  /** IntersectionObserver threshold (0 to 1) */
  @Input() revealThreshold = 0.04;

  /** Stagger children sequentially if true (parent-driven so horizontal carousels never stick hidden) */
  @Input() revealStagger = false;

  /** Optional champagne gold arrival glow on cards */
  @Input() revealGlow = false;

  private observer?: IntersectionObserver;
  private hasRevealed = false;
  private isCurrentlyIntersecting = false;

  private static readonly CARD_SELECTOR =
    '.stagger-item, .card-glass, .pillar-card, .service-card, .gallery-card, .testimonial-card, .catalogue-card, .portfolio-card, .about-pillar-item, .stat-card, .sub-service-card, .cinema-step-card, .film-demo-card, .photo-package-card, .work-card, .deliverable-card';

  ngOnInit(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    const host = this.el.nativeElement as HTMLElement;

    // Accessibility check: immediately reveal if user prefers reduced motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      this.renderer.addClass(host, 'is-revealed');
      return;
    }

    // Set base class and animation type
    this.renderer.addClass(host, 'reveal-init');
    const type = this.animationType || 'up';
    this.renderer.addClass(host, `reveal-${type}`);

    // Automatically apply subtle gold glow on known card elements or when revealGlow is set
    if (this.revealGlow || host.matches(ScrollRevealDirective.CARD_SELECTOR)) {
      this.renderer.addClass(host, 'reveal-card-glow');
    }

    if (this.revealStagger) {
      this.renderer.addClass(host, 'reveal-stagger-parent');
    }

    if (this.revealDelay > 0) {
      this.renderer.setStyle(host, 'transition-delay', `${this.revealDelay}ms`);
      this.renderer.setStyle(host, 'animation-delay', `${this.revealDelay}ms`);
    }

    // Auto-reveal only elements clearly inside the upper 78% of the viewport on initial load
    // so below-the-fold peeking cards (like Services) genuinely glide & glow when scrolled to.
    const rect = host.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.78 && rect.bottom > 0) {
      this.triggerReveal(host, false);
    }

    // Keep observing so scrolling back past cards replays their champagne gold glow wave
    // without ever re-hiding their text.
    this.observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !this.isCurrentlyIntersecting) {
            this.isCurrentlyIntersecting = true;
            if (!this.hasRevealed) {
              this.triggerReveal(host, false);
            } else {
              this.replayGlow(host);
            }
          } else if (!entry.isIntersecting && this.isCurrentlyIntersecting) {
            this.isCurrentlyIntersecting = false;
            this.clearGlowReplay(host);
          }
        });
      },
      {
        threshold: this.revealThreshold,
        rootMargin: '0px 0px -36px 0px'
      }
    );

    this.observer.observe(host);
  }

  private triggerReveal(host: HTMLElement, isReplay: boolean): void {
    this.hasRevealed = true;
    this.renderer.addClass(host, 'is-revealed');

    if (this.revealStagger) {
      const children = host.querySelectorAll<HTMLElement>(ScrollRevealDirective.CARD_SELECTOR);
      children.forEach((child, index) => {
        const staggerDelay = Math.min(index, 6) * 90;
        child.style.transitionDelay = `${staggerDelay}ms`;
        child.style.animationDelay = `${staggerDelay + 80}ms`;
        if (!isReplay) {
          child.classList.add('is-revealed');
        }
        child.classList.add('glow-pulse');
      });
    } else if (host.classList.contains('reveal-card-glow')) {
      this.renderer.addClass(host, 'glow-pulse');
    }
  }

  private replayGlow(host: HTMLElement): void {
    const targets: HTMLElement[] = this.revealStagger
      ? Array.from(host.querySelectorAll<HTMLElement>(ScrollRevealDirective.CARD_SELECTOR))
      : host.classList.contains('reveal-card-glow')
        ? [host]
        : [];

    if (targets.length === 0) return;

    targets.forEach((el, index) => {
      el.classList.remove('glow-pulse');
      // Force single frame reset before re-adding glow animation cleanly
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          el.style.animationDelay = `${Math.min(index, 6) * 85}ms`;
          el.classList.add('glow-pulse');
        });
      });
    });
  }

  private clearGlowReplay(host: HTMLElement): void {
    if (this.revealStagger) {
      host.querySelectorAll<HTMLElement>(ScrollRevealDirective.CARD_SELECTOR).forEach((el) => {
        el.classList.remove('glow-pulse');
      });
    } else {
      host.classList.remove('glow-pulse');
    }
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
