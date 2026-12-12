/**
 * Purpose: Dedicated Pillar & Sub-Service page controller for /services/:slug (Digital Marketing, Short Films, Photoshoot), managing SEO and the full-clarity video modal.
 * Impact if changed: Editing slug lookup or video modal state affects /services/digital-marketing, /services/short-films, and /services/photoshoot.
 */
import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ServiceDataService } from '../../../core/services/service-data.service';
import { ServiceItem, CreativeCategory } from '../../../core/models/service.model';
import { SeoService } from '../../../core/services/seo.service';
import { resolveMediaUrl } from '../../../core/services/portfolio.service';
import { SectionHeadingComponent } from '../../../shared/components/section-heading/section-heading.component';
import { ScrollRevealDirective } from '../../../shared/directives/scroll-reveal.directive';
import { TiltDirective } from '../../../shared/directives/tilt.directive';
import { VideoPlayerComponent } from '../../../shared/components/video-player/video-player.component';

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
export class ServiceDetailComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private serviceData = inject(ServiceDataService);
  private seo = inject(SeoService);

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

  getMediaUrl(path?: string): string {
    return resolveMediaUrl(path || '');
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
    this.activeVideoModal.set({
      title: item.title,
      subtitle: item.subtitle,
      videoUrl: item.videoUrl,
      posterUrl: item.posterUrl,
      aspectRatio: item.aspectRatio || '16:9',
      description: item.description
    });
  }

  closeVideoModal(): void {
    this.activeVideoModal.set(null);
  }

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const rawSlug = params.get('slug');
      if (!rawSlug) {
        this.router.navigate(['/']);
        return;
      }
      const slug = rawSlug === 'short-films' ? 'reels-and-videos' : rawSlug;

      // Dedicated sub-services (SEO, Social Media, Web Design & Apps) render full Deliverables + Execution Roadmap
      const dedicatedServiceSlugs = ['seo', 'social-media', 'web-design-development', 'google-ads-ppc', 'content-marketing', 'email-marketing', 'branding'];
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
          window.scrollTo({ top: 0, behavior: 'smooth' });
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
        window.scrollTo({ top: 0, behavior: 'smooth' });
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
        window.scrollTo({ top: 0, behavior: 'smooth' });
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
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }

  get otherCategories(): CreativeCategory[] {
    const currentSlug = this.category()?.slug;
    return this.allCategories.filter(c => c.slug !== currentSlug);
  }
}