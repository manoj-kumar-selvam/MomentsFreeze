/**
 * Purpose: Hosts both the inline pre-footer Quick Inquiry section across all pages and the "Book Now" modal/bottom sheet.
 * Impact if changed: Removing this host or its modal Escape listener breaks sitewide quick inquiry capture and dialog closing.
 */
import {
  Component,
  HostListener,
  OnDestroy,
  PLATFORM_ID,
  effect,
  inject
} from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { SectionHeadingComponent } from '../section-heading/section-heading.component';
import { QuickInquiryCardComponent } from './quick-inquiry-card.component';
import { QuickInquiryModalService } from '../../services/quick-inquiry-modal.service';
import { ScrollRevealDirective } from '../../directives/scroll-reveal.directive';

@Component({
  selector: 'app-quick-inquiry',
  standalone: true,
  imports: [
    CommonModule,
    SectionHeadingComponent,
    QuickInquiryCardComponent,
    ScrollRevealDirective
  ],
  templateUrl: './quick-inquiry.component.html',
  styleUrl: './quick-inquiry.component.scss'
})
export class QuickInquiryComponent implements OnDestroy {
  private readonly platformId = inject(PLATFORM_ID);
  readonly modalService = inject(QuickInquiryModalService);

  constructor() {
    effect(() => {
      if (!isPlatformBrowser(this.platformId)) return;
      document.body.style.overflow = this.modalService.isOpen() ? 'hidden' : '';
    });
  }

  @HostListener('document:keydown.escape')
  onEscapeKey(): void {
    if (this.modalService.isOpen()) {
      this.modalService.close();
    }
  }

  closeModal(): void {
    this.modalService.close();
  }

  ngOnDestroy(): void {
    if (isPlatformBrowser(this.platformId)) {
      document.body.style.overflow = '';
    }
  }
}
