/**
 * Purpose: Displays an individual project's full case study using the URL :slug from PortfolioService.
 * Impact if changed: Changing route slug lookup or redirect affects deep-linked case study views when enabled.
 */
import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { PortfolioService } from '../../../core/services/portfolio.service';
import { PortfolioItem } from '../../../core/models/portfolio.model';
import { SeoService } from '../../../core/services/seo.service';
import { ScrollRevealDirective } from '../../../shared/directives/scroll-reveal.directive';
import { TiltDirective } from '../../../shared/directives/tilt.directive';

@Component({
  selector: 'app-case-study-detail',
  standalone: true,
  imports: [
    RouterLink,
    ScrollRevealDirective,
    TiltDirective
  ],
  templateUrl: './case-study-detail.component.html',
  styleUrl: './case-study-detail.component.scss'
})
export class CaseStudyDetailComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private portfolioService = inject(PortfolioService);
  private seo = inject(SeoService);

  project: PortfolioItem | undefined;

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const slug = params.get('slug');
      if (slug) {
        this.project = this.portfolioService.getItemBySlug(slug);
        if (!this.project) {
          this.router.navigate(['/portfolio']);
          return;
        }

        this.seo.updateMeta(
          `${this.project.title} — Case Study | Moments Freeze`,
          this.project.summary,
          this.project.thumbnailUrl
        );
      }
    });
  }
}
