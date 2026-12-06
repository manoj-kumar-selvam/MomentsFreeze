import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ServiceDataService } from '../../../core/services/service-data.service';
import { ServiceItem, CreativeCategory, ShortFilmSample, PhotoshootStyle } from '../../../core/models/service.model';
import { SeoService } from '../../../core/services/seo.service';
import { TestimonialService } from '../../../core/services/testimonial.service';
import { resolveMediaUrl } from '../../../core/services/portfolio.service';
import { SectionHeadingComponent } from '../../../shared/components/section-heading/section-heading.component';
import { ConsultationFormComponent } from '../../../shared/components/consultation-form/consultation-form.component';
import { ScrollRevealDirective } from '../../../shared/directives/scroll-reveal.directive';
import { TiltDirective } from '../../../shared/directives/tilt.directive';

@Component({
  selector: 'app-service-detail',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    SectionHeadingComponent,
    ConsultationFormComponent,
    ScrollRevealDirective,
    TiltDirective
  ],
  templateUrl: './service-detail.component.html',
  styleUrl: './service-detail.component.scss'
})
export class ServiceDetailComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private serviceData = inject(ServiceDataService);
  private testimonialService = inject(TestimonialService);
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

  // Client Testimonials & Reviews
  allTestimonials = this.testimonialService.items;
  reviews = computed(() => {
    const items = this.allTestimonials();
    const cat = this.category();
    if (!cat) return items.slice(0, 3);
    
    // Tailor reviews by matching industry relevance or show top 3
    if (cat.slug === 'digital-marketing') {
      const matched = items.filter(t => t.industry === 'Hospitality' || t.industry === 'Real Estate' || t.industry === 'Retail');
      return matched.length > 0 ? matched : items.slice(0, 3);
    }
    if (cat.slug === 'short-films') {
      const matched = items.filter(t => t.industry === 'Hospitality' || t.industry === 'Real Estate');
      return matched.length > 0 ? matched : items.slice(0, 3);
    }
    return items.slice(0, 3);
  });

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const slug = params.get('slug');
      if (!slug) {
        this.router.navigate(['/']);
        return;
      }

      // Check if it matches one of the 3 primary creative categories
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
