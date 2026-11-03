import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ServiceDataService } from '../../../core/services/service-data.service';
import { ServiceItem } from '../../../core/models/service.model';
import { SeoService } from '../../../core/services/seo.service';
import { SectionHeadingComponent } from '../../../shared/components/section-heading/section-heading.component';
import { ConsultationFormComponent } from '../../../shared/components/consultation-form/consultation-form.component';

@Component({
  selector: 'app-service-detail',
  standalone: true,
  imports: [RouterLink, SectionHeadingComponent, ConsultationFormComponent],
  templateUrl: './service-detail.component.html',
  styleUrl: './service-detail.component.scss'
})
export class ServiceDetailComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private serviceData = inject(ServiceDataService);
  private seo = inject(SeoService);

  service: ServiceItem | undefined;

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const slug = params.get('slug');
      if (slug) {
        this.service = this.serviceData.getServiceBySlug(slug);
        if (!this.service) {
          this.router.navigate(['/services']);
          return;
        }

        this.seo.updateMeta(
          `${this.service.title} — Moments Freeze`,
          this.service.shortDescription,
          this.service.heroImage
        );
      }
    });
  }
}
