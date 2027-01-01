/**
 * Purpose: Sticky top navigation bar with live scroll-spy section highlighting, smooth scrolling, and mobile drawer toggle.
 * Impact if changed: Modifying navItems, scroll offsets, or scrollToSection breaks sticky header active states and mobile menu navigation.
 */
import { Component, ElementRef, HostListener, NgZone, OnDestroy, OnInit, ViewChild, inject, PLATFORM_ID, signal } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { isPlatformBrowser } from '@angular/common';
import { filter } from 'rxjs/operators';
import { Subscription } from 'rxjs';
import { NavigationScrollService } from '../../services/navigation-scroll.service';
import { SmoothScrollService } from '../../services/smooth-scroll.service';

/**
 * HeaderComponent
 * Implements sticky single-page navigation with automated scroll-spy active indicators.
 * Fulfills GEMINI.md Navigation Behaviour:
 * - Keeps main navigation visible while scrolling
 * - Smoothly scrolls to target section accounting for sticky header offset
 * - Dynamically updates active navigation indicator as visitor scrolls
 * - Animates active indicator/underline smoothly
 */
@Component({
  selector: 'app-header',
  standalone: true,
  imports: [],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent implements OnInit, OnDestroy {
  private router = inject(Router);
  private platformId = inject(PLATFORM_ID);
  private hostEl = inject(ElementRef<HTMLElement>);
  private ngZone = inject(NgZone);
  private navScroll = inject(NavigationScrollService);
  private smoothScroll = inject(SmoothScrollService);

  @ViewChild('scrollProgressBar') private scrollProgressBarRef?: ElementRef<HTMLElement>;

  isScrolled = signal<boolean>(false);
  mobileMenuOpen = signal<boolean>(false);
  socialMenuOpen = signal<boolean>(false);
  activeSection = signal<string>('');

  navItems = [
    { id: 'services', label: 'Services' },
    { id: 'results', label: 'Results' },
    { id: 'why-us', label: 'Why Us' }
  ];

  private routerSub?: Subscription;
  private socialCloseTimer: ReturnType<typeof setTimeout> | null = null;
  private scrollRafId: number | null = null;
  private unsubSmoothScroll?: () => void;
  private drawerScrollLocked = false;
  private boundScrollListener = (): void => {
    if (this.smoothScroll.isActive()) return;
    this.scheduleScrollUpdate();
  };
  private supportsHover(): boolean {
    return isPlatformBrowser(this.platformId) &&
      window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  }

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      // Run passive scroll tracking outside NgZone so scrolling triggers zero wasted change detection
      this.ngZone.runOutsideAngular(() => {
        window.addEventListener('scroll', this.boundScrollListener, { passive: true });
      });
      // Stay frame-locked with Lenis interpolated scroll positions
      this.unsubSmoothScroll = this.smoothScroll.onScroll((y) => {
        this.applyScrollUpdate(y);
      });

      this.scheduleScrollUpdate();

      // Re-sync both active section and progress bar after every route navigation
      this.routerSub = this.router.events
        .pipe(filter(event => event instanceof NavigationEnd))
        .subscribe(() => {
          setTimeout(() => {
            this.scheduleScrollUpdate();
          }, 100);
        });
    }
  }

  private scheduleScrollUpdate(): void {
    if (this.scrollRafId !== null) return;
    this.scrollRafId = window.requestAnimationFrame(() => {
      this.scrollRafId = null;
      this.applyScrollUpdate(window.scrollY);
    });
  }

  private applyScrollUpdate(scrollY: number): void {
    const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    const progress = maxScroll > 0 ? Math.min(1, Math.max(0, scrollY / maxScroll)) : 0;

    // Update GPU transform directly outside NgZone (0 CD cycles per scroll tick)
    const bar = this.scrollProgressBarRef?.nativeElement;
    if (bar) {
      bar.style.transform = `scaleX(${progress})`;
    }

    const scrolled = scrollY > 20;
    const nextSection = this.resolveActiveSectionOnScroll();
    const sectionChanged = nextSection !== null && nextSection !== this.activeSection();

    // Only re-enter Angular zone if a UI-bound signal actually changed
    if (scrolled !== this.isScrolled() || sectionChanged) {
      this.ngZone.run(() => {
        if (scrolled !== this.isScrolled()) {
          this.isScrolled.set(scrolled);
        }
        if (sectionChanged && nextSection !== null) {
          this.activeSection.set(nextSection);
        }
      });
    }
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    if (this.socialMenuOpen() && !this.hostEl.nativeElement.contains(event.target as Node)) {
      this.socialMenuOpen.set(false);
    }
  }

  @HostListener('document:keydown.escape')
  onEscapeKey(): void {
    this.socialMenuOpen.set(false);
    this.closeMobileMenu();
  }

  /**
   * Calculates the currently visible section as the user scrolls,
   * returning the active section id (or null if current route is not tracked).
   */
  private resolveActiveSectionOnScroll(): string | null {
    if (!isPlatformBrowser(this.platformId)) return null;

    const currentUrl = this.router.url;

    // If viewing a deep service page, mark Services as active; portfolio route marks Results
    if (currentUrl.startsWith('/services')) {
      return 'services';
    }
    if (currentUrl.startsWith('/portfolio')) {
      return 'results';
    }

    // Only perform single-page section tracking when on the root/home page
    if (currentUrl !== '/' && !currentUrl.startsWith('/#')) {
      return null;
    }

    const scrollY = window.scrollY;

    // Check if user is scrolled near the bottom of the page
    const isAtBottom = (window.innerHeight + scrollY) >= (document.documentElement.scrollHeight - 70);
    if (isAtBottom) {
      return 'why-us';
    }

    // Offset buffer accounting for sticky header height (80px) plus breathing room
    const offsetBuffer = 140;
    const currentPosition = scrollY + offsetBuffer;

    // Check sections from bottom to top: why-us -> results -> services
    const sectionIds = ['why-us', 'results', 'services'];
    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (el) {
        const top = el.offsetTop;
        if (currentPosition >= top) {
          return id;
        }
      }
    }

    // Clear active nav underline while viewing top Hero banner
    return '';
  }

  scrollToSection(sectionId: string, event?: Event): void {
    this.closeMobileMenu();
    this.closeSocialMenu();
    this.navScroll.scrollToSection(sectionId, event);
    if (sectionId !== 'home') {
      this.activeSection.set(sectionId);
    }
  }

  onSocialMouseEnter(): void {
    if (!this.supportsHover()) return;
    this.clearSocialCloseTimer();
    this.socialMenuOpen.set(true);
  }

  onSocialMouseLeave(): void {
    if (!this.supportsHover()) return;
    this.clearSocialCloseTimer();
    // Short grace delay prevents flicker while moving diagonally into the dropdown menu.
    this.socialCloseTimer = setTimeout(() => {
      this.socialMenuOpen.set(false);
    }, 180);
  }

  onSocialFocusOut(event: FocusEvent): void {
    const current = event.currentTarget as HTMLElement | null;
    const next = event.relatedTarget as Node | null;
    if (current && (!next || !current.contains(next))) {
      this.closeSocialMenu();
    }
  }

  openSocialMenuAndFocusFirst(event: Event): void {
    event.preventDefault();
    this.clearSocialCloseTimer();
    this.socialMenuOpen.set(true);
    setTimeout(() => {
      const firstLink = this.hostEl.nativeElement.querySelector('.social-dropdown-link') as HTMLElement | null;
      firstLink?.focus();
    }, 0);
  }

  toggleSocialMenu(event: Event): void {
    event.stopPropagation();
    this.clearSocialCloseTimer();
    this.socialMenuOpen.update(v => !v);
  }

  closeSocialMenu(): void {
    this.clearSocialCloseTimer();
    this.socialMenuOpen.set(false);
  }

  private clearSocialCloseTimer(): void {
    if (this.socialCloseTimer) {
      clearTimeout(this.socialCloseTimer);
      this.socialCloseTimer = null;
    }
  }

  toggleMobileMenu(): void {
    const next = !this.mobileMenuOpen();
    this.mobileMenuOpen.set(next);
    this.syncDrawerScrollLock(next);
  }

  closeMobileMenu(): void {
    this.mobileMenuOpen.set(false);
    this.syncDrawerScrollLock(false);
  }

  private syncDrawerScrollLock(locked: boolean): void {
    if (locked && !this.drawerScrollLocked) {
      this.drawerScrollLocked = true;
      this.smoothScroll.pause();
    } else if (!locked && this.drawerScrollLocked) {
      this.drawerScrollLocked = false;
      this.smoothScroll.resume();
    }
  }

  ngOnDestroy(): void {
    this.clearSocialCloseTimer();
    this.syncDrawerScrollLock(false);
    this.unsubSmoothScroll?.();
    this.unsubSmoothScroll = undefined;
    if (isPlatformBrowser(this.platformId)) {
      window.removeEventListener('scroll', this.boundScrollListener);
      if (this.scrollRafId !== null) {
        window.cancelAnimationFrame(this.scrollRafId);
        this.scrollRafId = null;
      }
    }
    this.routerSub?.unsubscribe();
  }
}
