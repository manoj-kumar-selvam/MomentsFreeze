/**
 * Purpose: Manages Lenis silky weighted wheel scrolling outside NgZone across desktop setups, with ref-counted modal/drawer scroll locks.
 * Impact if changed: Controls document wheel scrolling physics, scroll listener synchronization for HeaderComponent and parallax, and modal scroll pause/resume.
 */
import { Injectable, NgZone, OnDestroy, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import Lenis from 'lenis';

export type SmoothScrollListener = (scrollY: number) => void;

@Injectable({ providedIn: 'root' })
export class SmoothScrollService implements OnDestroy {
  private platformId = inject(PLATFORM_ID);
  private ngZone = inject(NgZone);

  private lenis: Lenis | null = null;
  private rafId: number | null = null;
  private pauseCount = 0;
  private listeners = new Set<SmoothScrollListener>();
  private initialized = false;

  /** Starts Lenis once on the browser for silky weighted wheel glide across all desktop setups. */
  init(): void {
    if (!isPlatformBrowser(this.platformId) || this.initialized) {
      return;
    }
    this.initialized = true;
    this.createLenis();
  }

  /** True when Lenis is actively smoothing document scroll. */
  isActive(): boolean {
    return this.lenis !== null;
  }

  /** Subscribes to exact interpolated scroll positions (runs outside NgZone). */
  onScroll(listener: SmoothScrollListener): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  /** Smoothly scrolls (or jumps immediately) to a pixel Y offset or element using Lenis when active. */
  scrollTo(
    target: number | HTMLElement,
    options?: {
      offset?: number;
      duration?: number;
      immediate?: boolean;
      easing?: (t: number) => number;
      onComplete?: () => void;
    }
  ): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    if (this.lenis) {
      this.lenis.scrollTo(target, {
        offset: options?.offset ?? 0,
        duration: options?.duration,
        immediate: options?.immediate ?? false,
        easing: options?.easing,
        force: options?.immediate ?? false,
        onComplete: options?.onComplete ? () => options.onComplete?.() : undefined
      });
      return;
    }

    const top = typeof target === 'number'
      ? target
      : Math.max(0, target.getBoundingClientRect().top + window.scrollY + (options?.offset ?? 0));
    window.scrollTo({ top, behavior: 'instant' as ScrollBehavior });
    options?.onComplete?.();
  }

  /** Ref-counted scroll pause for modals and mobile drawers. */
  pause(): void {
    this.pauseCount += 1;
    this.lenis?.stop();
  }

  /** Releases one scroll pause; resumes Lenis only when all locks are released. */
  resume(): void {
    this.pauseCount = Math.max(0, this.pauseCount - 1);
    if (this.pauseCount === 0) {
      this.lenis?.start();
    }
  }

  /** Forces Lenis to recalculate scrollable height after dynamic DOM updates (e.g. portfolio filters). */
  resize(): void {
    this.lenis?.resize();
  }

  private createLenis(): void {
    this.ngZone.runOutsideAngular(() => {
      const instance = new Lenis({
        lerp: 0.055,
        smoothWheel: true,
        syncTouch: false,
        wheelMultiplier: 1.0,
        touchMultiplier: 1,
        autoRaf: false,
        autoResize: true,
        prevent: (node: HTMLElement) => {
          return node.hasAttribute('data-lenis-prevent') || !!node.closest('[data-lenis-prevent]');
        }
      });

      instance.on('scroll', (lenis: Lenis) => {
        const y = lenis.scroll;
        this.listeners.forEach((cb) => cb(y));
      });

      this.lenis = instance;
      if (this.pauseCount > 0) {
        this.lenis.stop();
      }

      const raf = (time: number): void => {
        if (!this.lenis) return;
        this.lenis.raf(time);
        this.rafId = window.requestAnimationFrame(raf);
      };
      this.rafId = window.requestAnimationFrame(raf);
    });
  }

  private destroyLenis(): void {
    if (this.rafId !== null) {
      window.cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    if (this.lenis) {
      this.lenis.destroy();
      this.lenis = null;
    }
  }

  ngOnDestroy(): void {
    this.destroyLenis();
    this.listeners.clear();
  }
}
