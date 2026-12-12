/**
 * Purpose: Legacy Services overview component listing the 6 digital marketing sub-services from ServiceDataService.
 * Impact if changed: Scoped to ServicesListComponent (/services currently redirects to Home #portfolio via FragmentRedirectComponent).
 */
import { Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ServiceDataService } from '../../../core/services/service-data.service';
import { SeoService } from '../../../core/services/seo.service';
import { ScrollRevealDirective } from '../../../shared/directives/scroll-reveal.directive';
import { TiltDirective } from '../../../shared/directives/tilt.directive';

@Component({
  selector: 'app-services-list',
  standalone: true,
  imports: [
    RouterLink,
    ScrollRevealDirective,
    TiltDirective
  ],
  templateUrl: './services-list.component.html',
  styleUrl: './services-list.component.scss'
})
export class ServicesListComponent implements OnInit {
  private serviceData = inject(ServiceDataService);
  private seo = inject(SeoService);

  services = this.serviceData.getAllServices();

  ngOnInit(): void {
    this.seo.updateMeta(
      'Our Digital Services — Moments Freeze Agency',
      'Discover our 6 core capabilities: Local SEO, Social Media Management, Google Ads PPC, 4K Content Production, Email Marketing, and Brand Strategy.'
    );
  }
}
