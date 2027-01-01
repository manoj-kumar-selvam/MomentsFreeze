/**
 * Purpose: Adds refined 3D lift, gentle mouse-hover tilt, and subtle champagne-gold cursor sheen on cards (disabled on touchscreens and reduced-motion setups).
 * Impact if changed: Changing appTilt inputs or transforms alters card hover interaction across HomeComponent, StatCounterComponent, and ServiceDetailComponent.
 */
import { Directive, ElementRef, HostListener, Input, NgZone, OnDestroy, Renderer2, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Directive({
  selector: '[appTilt]',
  standalone: true
})
export class TiltDirective implements OnDestroy {
  private el = inject(ElementRef<HTMLElement>);
  private renderer = inject(Renderer2);
  private platformId = inject(PLATFORM_ID);
  private ngZone = inject(NgZone);

  /** Gentle maximum tilt angle in degrees (subtle and never dizzying) */
  @Input() maxTilt = 4.5;

  /** Perspective in pixels */
  @Input() perspective = 1100;

  /** Upward lift in pixels on hover */
  @Input() liftAmount = -7;

  /** Subtle scale lift on hover */
  @Input() hoverScale = 1.012;

  private isTouchDevice = false;
  private rafId: number | null = null;
  private pendingEvent: MouseEvent | null = null;

  constructor() {
    if (isPlatformBrowser(this.platformId)) {
      this.isTouchDevice =
        'ontouchstart' in window ||
        navigator.maxTouchPoints > 0 ||
        !window.matchMedia('(hover: hover) and (pointer: fine)').matches;

      const host = this.el.nativeElement;
      if (!this.isTouchDevice) {
        this.renderer.addClass(host, 'mf-tilt-card');
        this.renderer.setStyle(host, 'transform-style', 'preserve-3d');
      }
    }
  }

  @HostListener('mousemove', ['$event'])
  onMouseMove(event: MouseEvent): void {
    if (this.isTouchDevice) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    this.pendingEvent = event;
    if (this.rafId !== null) return;

    this.ngZone.runOutsideAngular(() => {
      this.rafId = window.requestAnimationFrame(() => {
        this.rafId = null;
        const evt = this.pendingEvent;
        this.pendingEvent = null;
        if (!evt) return;

        const host = this.el.nativeElement;
        const rect = host.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) return;

        const mouseX = evt.clientX - rect.left;
        const mouseY = evt.clientY - rect.top;
        const xPct = Math.max(-0.5, Math.min(0.5, mouseX / rect.width - 0.5));
        const yPct = Math.max(-0.5, Math.min(0.5, mouseY / rect.height - 0.5));

        const rotateY = (xPct * this.maxTilt * 2).toFixed(2);
        const rotateX = (-yPct * this.maxTilt * 2).toFixed(2);
        const gx = ((mouseX / rect.width) * 100).toFixed(1);
        const gy = ((mouseY / rect.height) * 100).toFixed(1);

        host.style.transform =
          `perspective(${this.perspective}px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translate3d(0, ${this.liftAmount}px, 0) scale(${this.hoverScale})`;
        host.style.setProperty('--tilt-gx', `${gx}%`);
        host.style.setProperty('--tilt-gy', `${gy}%`);
        host.style.setProperty('--tilt-glow-opacity', '1');
      });
    });
  }

  @HostListener('mouseleave')
  onMouseLeave(): void {
    if (this.isTouchDevice) return;
    this.cancelRaf();
    const host = this.el.nativeElement;
    host.style.transform = '';
    host.style.setProperty('--tilt-glow-opacity', '0');
  }

  private cancelRaf(): void {
    if (this.rafId !== null) {
      window.cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    this.pendingEvent = null;
  }

  ngOnDestroy(): void {
    this.cancelRaf();
  }
}
