import { Component, OnInit, inject } from '@angular/core';

import { RouterLink } from '@angular/router';
import { ScrollRevealDirective } from '../../shared/directives/scroll-reveal.directive';
import { SectionHeadingComponent } from '../../shared/components/section-heading/section-heading.component';
import { SeoService } from '../../core/services/seo.service';
import { TestimonialService } from '../../core/services/testimonial.service';
import { TiltDirective } from '../../shared/directives/tilt.directive';

@Component({
  selector: 'app-testimonials',
  standalone: true,
  imports: [
    RouterLink,
    SectionHeadingComponent,
    ScrollRevealDirective,
    TiltDirective
  ],
  templateUrl: './testimonials.component.html',
  styleUrl: './testimonials.component.scss'
})
export class TestimonialsComponent implements OnInit {
  private testimonialService = inject(TestimonialService);
  private seo = inject(SeoService);

  testimonials = this.testimonialService.items;

  ngOnInit(): void {
    this.seo.updateMeta(
      'Client Testimonials & Reviews — Moments Freeze',
      'Read verified reviews and feedback from business owners, managing partners, and clinic directors who partnered with Moments Freeze.'
    );
  }

  videoStories = [
    {
      title: 'Olive Cafe — Kitchen & Food Promo Reel',
      client: 'Olive Cafe',
      duration: '0:41 min',
      thumbnail: '/assets/photos/posters/olive-cafe.jpg'
    },
    {
      title: 'College — 4K Campus Showcase Film',
      client: 'College',
      duration: '0:45 min',
      thumbnail: '/assets/photos/posters/college-landscape.jpg'
    }
  ];
}
