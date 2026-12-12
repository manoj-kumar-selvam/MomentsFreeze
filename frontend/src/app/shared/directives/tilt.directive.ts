/**
 * Purpose: Adds subtle 3D mouse-hover tilt perspective on cards (automatically disabled on touchscreens and reduced-motion setups).
 * Impact if changed: Changing appTilt inputs or hover transforms alters card hover behavior across HomeComponent, ServiceDetailComponent, and portfolio cards.
 */
import { Directive, ElementRef, HostListener, Input, Renderer2, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

/**
 * TiltDirective
 * Applies a subtle, high-performance 3D perspective tilt effect on hover.
 * Fulfills GEMINI.md Section 8: "Add subtle 3D tilt effects on hover" for portfolio
 * and feature cards, with smooth reset on mouseleave and touch device detection.
 */
@Directive({
  selector: '[appTilt]',
  standalone: true
})
export class TiltDirective {
  private el = inject(ElementRef);
  private renderer = inject(Renderer2);
  private platformId = inject(PLATFORM_ID);

  /** Maximum tilt angle in degrees (default 6 for a refined, subtle effect) */
  @Input() maxTilt = 6;

  /** Perspective in pixels (default 1000px) */
  @Input() perspective = 1000;

  /** Elevation in pixels on hover (default -6px) */
  @Input() liftAmount = -6;

  private isTouchDevice = false;

  constructor() {
    if (isPlatformBrowser(this.platformId)) {
      this.isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
      const host = this.el.nativeElement as HTMLElement;
      this.renderer.setStyle(host, 'transform-style', 'preserve-3d');
      this.renderer.setStyle(host, 'transition', 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.4s cubic-bezier(0.16, 1, 0.3, 1)');
    }
  }

  @HostListener('mousemove', ['$event'])
  onMouseMove(event: MouseEvent): void {
    if (this.isTouchDevice) return;

    // Check reduced motion
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const host = this.el.nativeElement as HTMLElement;
    const rect = host.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    // Cursor position relative to center of element (-0.5 to 0.5)
    const mouseX = event.clientX - rect.left;
    const mouseY = event.clientY - rect.top;
    const xPct = (mouseX / width) - 0.5;
    const yPct = (mouseY / height) - 0.5;

    // Calculate rotation: mouse on right tilts card left/right, mouse on top tilts up/down
    const rotateY = (xPct * this.maxTilt * 2).toFixed(2);
    const rotateX = (-yPct * this.maxTilt * 2).toFixed(2);

    this.renderer.setStyle(
      host,
      'transform',
      `perspective(${this.perspective}px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(${this.liftAmount}px)`
    );
  }

  @HostListener('mouseleave')
  onMouseLeave(): void {
    if (this.isTouchDevice) return;

    const host = this.el.nativeElement as HTMLElement;
    this.renderer.setStyle(
      host,
      'transform',
      `perspective(${this.perspective}px) rotateX(0deg) rotateY(0deg) translateY(0px)`
    );
  }
}
