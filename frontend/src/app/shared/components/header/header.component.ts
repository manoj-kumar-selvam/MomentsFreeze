/**
 * Purpose: Sticky top navigation bar with live scroll-spy section highlighting, smooth scrolling, and mobile drawer toggle.
 * Impact if changed: Modifying navItems, scroll offsets, or scrollToSection breaks sticky header active states and mobile menu navigation.
 */
import { Component, ElementRef, HostListener, OnDestroy, OnInit, inject, PLATFORM_ID, signal } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { isPlatformBrowser } from '@angular/common';
import { filter } from 'rxjs/operators';
import { Subscription } from 'rxjs';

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

  isScrolled = signal<boolean>(false);
  mobileMenuOpen = signal<boolean>(false);
  socialMenuOpen = signal<boolean>(false);
  activeSection = signal<string>('');
  scrollProgress = signal<number>(0);

  navItems = [
    { id: 'services', label: 'Services' },
    { id: 'results', label: 'Results' },
    { id: 'why-us', label: 'Why Us' }
  ];

  private routerSub?: Subscription;
  private socialCloseTimer: ReturnType<typeof setTimeout> | null = null;
  private scrollRafId: number | null = null;
  private boundScrollListener = (): void => {
    this.scheduleScrollUpdate();
  };
  private supportsHover(): boolean {
    return isPlatformBrowser(this.platformId) &&
      window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  }

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      // Initialize active section & scroll progress based on current scroll / route
      this.updateActiveSectionOnScroll();
      this.scheduleScrollUpdate();

      // Use passive scroll listener + rAF throttling so scrolling never triggers layout jank
      window.addEventListener('scroll', this.boundScrollListener, { passive: true });

      // Listen to navigation events to update active tab accordingly
      this.routerSub = this.router.events
        .pipe(filter(event => event instanceof NavigationEnd))
        .subscribe(() => {
          setTimeout(() => {
            this.updateActiveSectionOnScroll();
          }, 100);
        });
    }
  }

  private scheduleScrollUpdate(): void {
    if (this.scrollRafId !== null) return;
    this.scrollRafId = window.requestAnimationFrame(() => {
      this.scrollRafId = null;
      const scrollY = window.scrollY;
      this.isScrolled.set(scrollY > 20);
      const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      const progress = maxScroll > 0 ? Math.min(1, Math.max(0, scrollY / maxScroll)) : 0;
      this.scrollProgress.set(progress);
      this.updateActiveSectionOnScroll();
    });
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
    this.mobileMenuOpen.set(false);
  }

  /**
   * Calculates the currently visible section as the user scrolls,
   * dynamically updating activeSection to move the gold underline indicator.
   */
  private updateActiveSectionOnScroll(): void {
    if (!isPlatformBrowser(this.platformId)) return;

    const currentUrl = this.router.url;

    // If viewing a deep service page, mark Services as active; portfolio route marks Results
    if (currentUrl.startsWith('/services')) {
      this.activeSection.set('services');
      return;
    }
    if (currentUrl.startsWith('/portfolio')) {
      this.activeSection.set('results');
      return;
    }

    // Only perform single-page section tracking when on the root/home page
    if (currentUrl !== '/' && !currentUrl.startsWith('/#')) {
      return;
    }

    const scrollY = window.scrollY;

    // Check if user is scrolled near the bottom of the page
    const isAtBottom = (window.innerHeight + scrollY) >= (document.documentElement.scrollHeight - 70);
    if (isAtBottom) {
      this.activeSection.set('why-us');
      return;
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
          this.activeSection.set(id);
          return;
        }
      }
    }

    // Clear active nav underline while viewing top Hero banner
    this.activeSection.set('');
  }

  scrollToSection(sectionId: string, event?: Event): void {
    if (event) {
      event.preventDefault();
    }

    this.closeMobileMenu();
    this.closeSocialMenu();

    // If already on the home single page, smooth scroll directly
    if (this.router.url === '/' || this.router.url.startsWith('/#')) {
      const targetEl = document.getElementById(sectionId);
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: 'smooth' });
        this.activeSection.set(sectionId);
      }
    } else {
      // If navigating from sub-page or direct link, return to home and scroll to section
      this.router.navigate(['/'], { fragment: sectionId }).then(() => {
        setTimeout(() => {
          const targetEl = document.getElementById(sectionId);
          if (targetEl) {
            targetEl.scrollIntoView({ behavior: 'smooth' });
            this.activeSection.set(sectionId);
          }
        }, 150);
      });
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
    this.mobileMenuOpen.update(v => !v);
  }

  closeMobileMenu(): void {
    this.mobileMenuOpen.set(false);
  }

  ngOnDestroy(): void {
    this.clearSocialCloseTimer();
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
