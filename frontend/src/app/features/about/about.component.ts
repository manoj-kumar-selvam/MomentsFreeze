/**
 * Purpose: Legacy About page component providing agency values, 4-step workflow data, and SEO metadata.
 * Impact if changed: Affects AboutComponent if wired to a direct route (note: /about currently redirects to Home via FragmentRedirectComponent).
 */
import { Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SeoService } from '../../core/services/seo.service';
import { SectionHeadingComponent } from '../../shared/components/section-heading/section-heading.component';
import { StatCounterComponent } from '../../shared/components/stat-counter/stat-counter.component';
import { ScrollRevealDirective } from '../../shared/directives/scroll-reveal.directive';
import { TiltDirective } from '../../shared/directives/tilt.directive';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [
    RouterLink,
    SectionHeadingComponent,
    StatCounterComponent,
    ScrollRevealDirective,
    TiltDirective
  ],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss'
})
export class AboutComponent implements OnInit {
  private seo = inject(SeoService);

  ngOnInit(): void {
    this.seo.updateMeta(
      'About Moments Freeze | On-Location Video & Local Marketing',
      'Learn how Moments Freeze films on-location reels, brand videos, and commercial photos paired with SEO and local ads.'
    );
  }

  values = [
    {
      title: 'Original Footage',
      desc: 'We film each frame at your business location so customers see your actual space, products, and team.'
    },
    {
      title: 'Plain Reporting',
      desc: 'We report calls, WhatsApp messages, Maps views, and reach in plain language.'
    },
    {
      title: 'Direct Access',
      desc: 'Message the crew handling your shoot and ad campaigns on WhatsApp.'
    },
    {
      title: 'Clear Deliverables',
      desc: 'You know which files, cuts, and campaign reports come with each project.'
    }
  ];

  workflow = [
    {
      step: '01',
      title: 'Planning & Shot List',
      desc: 'We confirm your goals, locations, scenes, and lighting before shoot day.'
    },
    {
      step: '02',
      title: 'On-Location Shoot',
      desc: 'Our crew arrives with 4K cameras, stabilized rigs, lighting, and wireless audio.'
    },
    {
      step: '03',
      title: 'Editing & Grading',
      desc: 'We cut, color grade, and mix audio for widescreen web video and vertical social reels.'
    },
    {
      step: '04',
      title: 'Local SEO & Ads',
      desc: 'We publish updates on Google Maps and launch targeted Google Search and Meta ads.'
    }
  ];
}
