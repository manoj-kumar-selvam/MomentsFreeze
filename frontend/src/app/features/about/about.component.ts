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
      'About Moments Freeze — Our Story & Boutique Philosophy',
      'Learn about Moments Freeze, our cinema-grade production standards, and why we believe regional businesses deserve world-class digital storytelling.'
    );
  }

  values = [
    {
      title: 'Cinematic Originality',
      desc: 'We never recycle generic stock footage or AI shortcuts. Every frame is filmed specifically for your business, capturing authentic local flavor.'
    },
    {
      title: 'Zero Vanity Metrics',
      desc: 'Likes and impressions are meaningless unless they turn into phone calls, bookings, foot traffic, and profitable return on ad spend.'
    },
    {
      title: 'Boutique Proximity',
      desc: 'We intentionally limit our active client roster to guarantee senior-level attention, rapid turnaround, and deep strategic focus.'
    },
    {
      title: 'Total Transparency',
      desc: 'Direct access to your live analytics, raw media files, ad account metrics, and monthly ROI reviews without hidden agency markups.'
    }
  ];

  workflow = [
    {
      step: '01',
      title: 'Concept & Storyboarding',
      desc: 'We map out your business positioning, target local demographics, and craft a detailed shot list and conversion strategy.'
    },
    {
      step: '02',
      title: 'Cinema Production Shoot',
      desc: 'Our full production crew arrives on-site with 4K cinema cameras, aerial drones, and studio lighting to freeze your golden moments.'
    },
    {
      step: '03',
      title: 'Post-Production & Tuning',
      desc: 'We color grade, sound design, and edit high-impact commercial cuts for web, social feeds, reels, and paid ads.'
    },
    {
      step: '04',
      title: 'Local SEO & Ad Deployment',
      desc: 'We launch localized Google Maps dominance, paid search campaigns, and targeted social funnels with continuous bid optimization.'
    }
  ];
}
