import { Component, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ServiceDataService } from '../../core/services/service-data.service';
import { PortfolioService } from '../../core/services/portfolio.service';
import { TestimonialService } from '../../core/services/testimonial.service';
import { SeoService } from '../../core/services/seo.service';
import { SectionHeadingComponent } from '../../shared/components/section-heading/section-heading.component';
import { StatCounterComponent } from '../../shared/components/stat-counter/stat-counter.component';
import { ConsultationFormComponent } from '../../shared/components/consultation-form/consultation-form.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    RouterLink,
    SectionHeadingComponent,
    StatCounterComponent,
    ConsultationFormComponent
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent implements OnInit {
  private serviceData = inject(ServiceDataService);
  private portfolioService = inject(PortfolioService);
  private testimonialService = inject(TestimonialService);
  private seo = inject(SeoService);

  services = this.serviceData.getAllServices();
  featuredProjects = this.portfolioService.featuredItems;
  featuredTestimonials = this.testimonialService.featuredItems;

  ngOnInit(): void {
    this.seo.updateMeta(
      'Moments Freeze — Boutique Digital Marketing Agency',
      'We combine cinema-grade photo and video production with high-converting local advertising and SEO for growing regional brands.'
    );
  }
}
