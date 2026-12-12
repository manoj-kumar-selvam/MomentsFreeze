/**
 * Purpose: Legacy filterable portfolio gallery component backed by PortfolioService signals.
 * Impact if changed: Scoped to PortfolioGalleryComponent if routed directly (/portfolio currently redirects to Home #portfolio).
 */
import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PortfolioService } from '../../../core/services/portfolio.service';
import { PortfolioItem } from '../../../core/models/portfolio.model';
import { SeoService } from '../../../core/services/seo.service';
import { ScrollRevealDirective } from '../../../shared/directives/scroll-reveal.directive';
import { TiltDirective } from '../../../shared/directives/tilt.directive';

@Component({
  selector: 'app-portfolio-gallery',
  standalone: true,
  imports: [
    RouterLink,
    ScrollRevealDirective,
    TiltDirective
  ],
  templateUrl: './portfolio-gallery.component.html',
  styleUrl: './portfolio-gallery.component.scss'
})
export class PortfolioGalleryComponent implements OnInit {
  private portfolioService = inject(PortfolioService);
  private seo = inject(SeoService);

  activeCategory = signal<string>('All');
  categories = ['All', 'Hospitality', 'Real Estate', 'Retail', 'Healthcare', 'Education'];

  allItems = this.portfolioService.items;

  filteredItems = computed(() => {
    const cat = this.activeCategory();
    const items = this.allItems();
    if (cat === 'All') {
      return items;
    }
    return items.filter(item => item.industry === cat);
  });

  // Lightbox Modal state
  activeModalItem = signal<PortfolioItem | null>(null);

  ngOnInit(): void {
    this.seo.updateMeta(
      'Portfolio & Case Studies — Moments Freeze',
      'Explore verified client transformations, photo and video campaigns, and performance marketing results across local retail, hospitality, real estate, and healthcare.'
    );
  }

  setCategory(cat: string): void {
    this.activeCategory.set(cat);
  }

  openModal(item: PortfolioItem, event: Event): void {
    event.stopPropagation();
    this.activeModalItem.set(item);
  }

  closeModal(): void {
    this.activeModalItem.set(null);
  }
}
