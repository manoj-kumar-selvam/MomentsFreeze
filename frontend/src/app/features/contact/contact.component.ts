import { Component, OnInit, inject } from '@angular/core';
import { SeoService } from '../../core/services/seo.service';
import { ConsultationFormComponent } from '../../shared/components/consultation-form/consultation-form.component';
import { ScrollRevealDirective } from '../../shared/directives/scroll-reveal.directive';
import { TiltDirective } from '../../shared/directives/tilt.directive';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [
    ConsultationFormComponent,
    ScrollRevealDirective,
    TiltDirective
  ],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss'
})
export class ContactComponent implements OnInit {
  private seo = inject(SeoService);

  ngOnInit(): void {
    this.seo.updateMeta(
      'Contact Moments Freeze — Free Growth Consultation & Studio',
      'Reach out to Moments Freeze for inquiries, on-site photo/video bookings, and custom digital marketing growth proposals.'
    );
  }
}
