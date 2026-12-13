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
  @Input() revealThreshold = 0.05;

  /** Stagger children sequentially if true or string selector */
  @Input() revealStagger = false;

  private observer?: IntersectionObserver;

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

    if (this.revealDelay > 0) {
      this.renderer.setStyle(host, 'transition-delay', `${this.revealDelay}ms`);
    }

    // Reveal immediately if already in or above the viewport on initialization
    const rect = host.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      this.triggerReveal(host);
      return;
    }

    // Initialize Intersection Observer
    this.observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            this.triggerReveal(host);
            // Once revealed, unobserve to maintain high performance
            this.observer?.unobserve(host);
          }
        });
      },
      {
        threshold: this.revealThreshold,
        rootMargin: '0px'
      }
    );

    this.observer.observe(host);
  }

  private triggerReveal(host: HTMLElement): void {
    this.renderer.addClass(host, 'is-revealed');

    // Handle staggered children if requested
    if (this.revealStagger) {
      const children = host.querySelectorAll<HTMLElement>('.stagger-item, .card-glass, .pillar-card, .service-card, .gallery-card, .testimonial-card');
      children.forEach((child, index) => {
        const staggerDelay = (index + 1) * 100;
        child.style.transitionDelay = `${staggerDelay}ms`;
        child.classList.add('is-revealed');
      });
    }
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
