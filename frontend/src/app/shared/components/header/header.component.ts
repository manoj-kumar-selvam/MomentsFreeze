import { Component, signal, HostListener, OnInit, OnDestroy, inject, PLATFORM_ID } from '@angular/core';
import { Router, RouterLink, NavigationEnd } from '@angular/router';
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
 * - Keeps Admin area separate
 */
@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent implements OnInit, OnDestroy {
  private router = inject(Router);
  private platformId = inject(PLATFORM_ID);

  isScrolled = signal<boolean>(false);
  mobileMenuOpen = signal<boolean>(false);
  activeSection = signal<string>('home');

  navItems = [
    { id: 'home', label: 'Home' },
    { id: 'portfolio', label: 'Portfolio' },
    { id: 'feedback', label: 'Feedback' },
    { id: 'contact', label: 'Contact' }
  ];

  private routerSub?: Subscription;

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      // Initialize active section based on current scroll / route
      this.updateActiveSectionOnScroll();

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

  @HostListener('window:scroll')
  onWindowScroll(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.isScrolled.set(window.scrollY > 20);
      this.updateActiveSectionOnScroll();
    }
  }

  /**
   * Calculates the currently visible section as the user scrolls,
   * dynamically updating activeSection to move the gold underline indicator.
   */
  private updateActiveSectionOnScroll(): void {
    if (!isPlatformBrowser(this.platformId)) return;

    const currentUrl = this.router.url;

    // If viewing a deep service pillar or portfolio route, mark portfolio as active
    if (currentUrl.startsWith('/services') || currentUrl.startsWith('/portfolio')) {
      this.activeSection.set('portfolio');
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
      this.activeSection.set('contact');
      return;
    }

    // Offset buffer accounting for sticky header height (80px) plus breathing room
    const offsetBuffer = 140;
    const currentPosition = scrollY + offsetBuffer;

    // Check sections from bottom to top: contact -> feedback -> portfolio -> home
    const sectionIds = ['contact', 'feedback', 'portfolio', 'home'];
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

    // Default to home when at the very top
    this.activeSection.set('home');
  }

  scrollToSection(sectionId: string, event?: Event): void {
    if (event) {
      event.preventDefault();
    }

    this.closeMobileMenu();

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

  toggleMobileMenu(): void {
    this.mobileMenuOpen.update(v => !v);
  }

  closeMobileMenu(): void {
    this.mobileMenuOpen.set(false);
  }

  ngOnDestroy(): void {
    this.routerSub?.unsubscribe();
  }
}
