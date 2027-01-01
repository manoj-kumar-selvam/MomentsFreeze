/**
 * Purpose: Dedicated Pillar & Sub-Service page controller for /services/:slug (Digital Marketing, Short Films, Photoshoot), managing SEO and the full-clarity video modal.
 * Impact if changed: Editing slug lookup or video modal state affects /services/digital-marketing, /services/short-films, and /services/photoshoot.
 */
import { Component, ElementRef, HostListener, OnDestroy, OnInit, ViewChild, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Subscription } from 'rxjs';
import { ServiceDataService } from '../../../core/services/service-data.service';
import { ServiceItem, CreativeCategory } from '../../../core/models/service.model';
import { SeoService } from '../../../core/services/seo.service';
import { resolveMediaUrl } from '../../../core/services/portfolio.service';
import { SectionHeadingComponent } from '../../../shared/components/section-heading/section-heading.component';
import { ScrollRevealDirective } from '../../../shared/directives/scroll-reveal.directive';
import { TiltDirective } from '../../../shared/directives/tilt.directive';
import { VideoPlayerComponent } from '../../../shared/components/video-player/video-player.component';
import { NavigationScrollService } from '../../../shared/services/navigation-scroll.service';
import { SmoothScrollService } from '../../../shared/services/smooth-scroll.service';

@Component({
  selector: 'app-service-detail',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    SectionHeadingComponent,
    ScrollRevealDirective,
    TiltDirective,
    VideoPlayerComponent
  ],
  templateUrl: './service-detail.component.html',
  styleUrl: './service-detail.component.scss'
})
export class ServiceDetailComponent implements OnInit, OnDestroy {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private serviceData = inject(ServiceDataService);
  private seo = inject(SeoService);
  private navScroll = inject(NavigationScrollService);
  private smoothScroll = inject(SmoothScrollService);

  category = signal<CreativeCategory | undefined>(undefined);
  service = signal<ServiceItem | undefined>(undefined);
  allCategories = this.serviceData.getCategories();

  // Child data for creative categories
  subServices = this.serviceData.getAllServices();
  shortFilmSamples = this.serviceData.getShortFilmSamples();
  photoshootStyles = this.serviceData.getPhotoshootStyles();

  // Active full-clarity video preview modal
  activeVideoModal = signal<{
    title: string;
    subtitle: string;
    videoUrl: string;
    posterUrl: string;
    aspectRatio: '9:16' | '16:9';
    description: string;
  } | null>(null);

  @ViewChild('videoModalDialog') private videoModalDialogRef?: ElementRef<HTMLElement>;
  @ViewChild('videoModalCloseBtn') private videoModalCloseBtnRef?: ElementRef<HTMLButtonElement>;
  private lastFocusedElement: HTMLElement | null = null;
  private previousBodyOverflow = '';
  private isScrollLocked = false;
  private paramSub?: Subscription;

  getMediaUrl(path?: string): string {
    return resolveMediaUrl(path || '');
  }

  @HostListener('document:keydown', ['$event'])
  onDocumentKeydown(event: KeyboardEvent): void {
    if (!this.activeVideoModal()) return;

    if (event.key === 'Escape') {
      if (document.fullscreenElement) {
        return;
      }
      event.preventDefault();
      this.closeVideoModal();
      return;
    }

    if (event.key === 'Tab') {
      this.trapFocusInModal(event);
    }
  }

  onWorkKeydown(work: {
    projectTitle: string;
    clientName: string;
    industry: string;
    videoUrl?: string;
    imageUrl: string;
    aspectRatio?: '9:16' | '16:9';
    description: string;
  }, event: Event): void {
    if (!work.videoUrl) return;
    event.preventDefault();
    this.openVideoModal({
      title: work.projectTitle,
      subtitle: `${work.clientName} • ${work.industry}`,
      videoUrl: work.videoUrl,
      posterUrl: work.imageUrl,
      aspectRatio: work.aspectRatio,
      description: work.description
    });
  }

  openVideoModal(item: {
    title: string;
    subtitle: string;
    videoUrl?: string;
    posterUrl: string;
    aspectRatio?: '9:16' | '16:9';
    description: string;
  }): void {
    if (!item.videoUrl) return;
    if (typeof document !== 'undefined') {
      this.lastFocusedElement = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      this.previousBodyOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      if (!this.isScrollLocked) {
        this.isScrollLocked = true;
        this.smoothScroll.pause();
      }
    }
    this.activeVideoModal.set({
      title: item.title,
      subtitle: item.subtitle,
      videoUrl: item.videoUrl,
      posterUrl: item.posterUrl,
      aspectRatio: item.aspectRatio || '16:9',
      description: item.description
    });
    setTimeout(() => {
      this.videoModalCloseBtnRef?.nativeElement?.focus();
    }, 0);
  }

  closeVideoModal(): void {
    if (!this.activeVideoModal()) return;
    this.activeVideoModal.set(null);
    this.unlockBodyScroll();
    const toRestore = this.lastFocusedElement;
    this.lastFocusedElement = null;
    setTimeout(() => {
      toRestore?.focus();
    }, 0);
  }

  private unlockBodyScroll(): void {
    if (typeof document !== 'undefined' && document.body.style.overflow === 'hidden') {
      document.body.style.overflow = this.previousBodyOverflow;
    }
    if (this.isScrollLocked) {
      this.isScrollLocked = false;
      this.smoothScroll.resume();
    }
  }

  private trapFocusInModal(event: KeyboardEvent): void {
    const dialog = this.videoModalDialogRef?.nativeElement;
    if (!dialog) return;
    const focusables = Array.from(
      dialog.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), video[controls], [tabindex]:not([tabindex="-1"])'
      )
    ).filter(el => el.offsetParent !== null);

    if (focusables.length === 0) {
      event.preventDefault();
      dialog.focus();
      return;
    }

    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    const active = document.activeElement as HTMLElement | null;

    if (event.shiftKey) {
      if (!active || active === first || !dialog.contains(active)) {
        event.preventDefault();
        last.focus();
      }
    } else if (!active || active === last || !dialog.contains(active)) {
      event.preventDefault();
      first.focus();
    }
  }

  ngOnInit(): void {
    this.paramSub = this.route.paramMap.subscribe(params => {
      const rawSlug = params.get('slug');
      if (!rawSlug) {
        this.router.navigate(['/']);
        return;
      }
      if (rawSlug === 'short-films') {
        this.router.navigate(['/services', 'reels-and-videos'], { replaceUrl: true });
        return;
      }
      const slug = rawSlug;

      // Dedicated sub-services (SEO, Social Media, Web Design & Apps) render full Deliverables + Execution Roadmap
      const dedicatedServiceSlugs = ['seo', 'social-media', 'web-design-development', 'google-ads-ppc', 'content-marketing', 'branding'];
      if (dedicatedServiceSlugs.includes(slug)) {
        const matchedService = this.serviceData.getServiceBySlug(slug);
        if (matchedService) {
          this.service.set(matchedService);
          this.category.set(undefined);
          this.seo.updateMeta(
            matchedService.title,
            matchedService.shortDescription,
            matchedService.heroImage,
            `/services/${matchedService.slug}`
          );
          this.navScroll.jumpToTop();
          return;
        }
      }

      // Primary rich showcase categories (Digital Marketing & Ads, Reels & Brand Videos, Commercial Photoshoot)
      const matchedCat = this.serviceData.getCategoryBySlug(slug);
      if (matchedCat) {
        this.category.set(matchedCat);
        this.service.set(undefined);
        this.seo.updateMeta(
          matchedCat.title,
          matchedCat.shortDesc,
          matchedCat.imageUrl,
          `/services/${matchedCat.slug}`
        );
        this.navScroll.jumpToTop();
        return;
      }

      // Check if it matches an individual sub-service
      const matchedService = this.serviceData.getServiceBySlug(slug);
      if (matchedService) {
        this.service.set(matchedService);
        this.category.set(undefined);
        this.seo.updateMeta(
          matchedService.title,
          matchedService.shortDescription,
          matchedService.heroImage,
          `/services/${matchedService.slug}`
        );
        this.navScroll.jumpToTop();
        return;
      }

      // Fallback
      this.router.navigate(['/']);
    });
  }

  scrollToSection(sectionId: string, event?: Event): void {
    if (event) {
      event.preventDefault();
    }
    this.navScroll.glideToElement(sectionId);
  }

  ngOnDestroy(): void {
    this.paramSub?.unsubscribe();
    this.unlockBodyScroll();
  }

  get otherCategories(): CreativeCategory[] {
    const currentSlug = this.category()?.slug;
    return this.allCategories.filter(c => c.slug !== currentSlug);
  }
}