/**
 * Purpose: Sticky top navigation bar with live scroll-spy section highlighting, smooth scrolling, and mobile drawer toggle.
 * Impact if changed: Modifying navItems, scroll offsets, or scrollToSection breaks sticky header active states and mobile menu navigation.
 */
import { Component, signal, HostListener, OnInit, OnDestroy, inject, PLATFORM_ID } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { isPlatformBrowser } from '@angular/common';
import { filter } from 'rxjs/operators';
import { Subscription } from 'rxjs';
import { QuickInquiryModalService } from '../../services/quick-inquiry-modal.service';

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
  private quickInquiryModal = inject(QuickInquiryModalService);

  isScrolled = signal<boolean>(false);
  mobileMenuOpen = signal<boolean>(false);
  activeSection = signal<string>('');

  navItems = [
    { id: 'services', label: 'Services' },
    { id: 'results', label: 'Results' },
    { id: 'why-us', label: 'Why Us' },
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
      this.activeSection.set('contact');
      return;
    }

    // Offset buffer accounting for sticky header height (80px) plus breathing room
    const offsetBuffer = 140;
    const currentPosition = scrollY + offsetBuffer;

    // Check sections from bottom to top: contact -> why-us -> results -> services
    const sectionIds = ['contact', 'why-us', 'results', 'services'];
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

  openQuickInquiry(): void {
    this.closeMobileMenu();
    this.quickInquiryModal.open();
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
