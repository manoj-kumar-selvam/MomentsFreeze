/**
 * Purpose: Controls open/close state for the 3-step Quick Inquiry modal sheet from any header CTA or page.
 * Impact if changed: Changing method names or signal signatures breaks header "Book Now" modal triggers and dialog dismissal.
 */
import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class QuickInquiryModalService {
  readonly isOpen = signal<boolean>(false);
  readonly prefillNeed = signal<string | null>(null);

  /** Opens the 3-step Quick Inquiry modal (with an optional preselected service). */
  open(need?: string): void {
    this.prefillNeed.set(need ?? null);
    this.isOpen.set(true);
  }

  /** Closes the modal and resets any transient prefill value. */
  close(): void {
    this.isOpen.set(false);
    this.prefillNeed.set(null);
  }
}
