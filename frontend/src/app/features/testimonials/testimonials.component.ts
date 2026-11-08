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
      title: 'How Lumina Filled Their Dining Room Every Weekend',
      client: 'Julian Vance, Lumina Dining',
      duration: '2:14 min',
      thumbnail: 'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=800&q=80'
    },
    {
      title: 'Selling Out Luxury Estates in Record Time',
      client: 'Elena Rostova, Haven Properties',
      duration: '1:48 min',
      thumbnail: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80'
    }
  ];
}
