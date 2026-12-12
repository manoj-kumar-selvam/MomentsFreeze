/**
 * Purpose: Displays the brief initial splash monogram loader once per browser session.
 * Impact if changed: Changing timeouts or sessionStorage key alters initial first-load screen duration across AppComponent.
 */
import { Component, OnInit, signal, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

/**
 * PageLoaderComponent
 * Provides an initial loading animation on first site visit.
 * Fulfills GEMINI.md Section 8:
 * - "Add a smooth initial page-loading animation"
 * - "Animate the logo and hero content into view"
 * - "Use elegant transitions when the website first loads"
 */
@Component({
  selector: 'app-page-loader',
  standalone: true,
  templateUrl: './page-loader.component.html',
  styleUrl: './page-loader.component.scss'
})
export class PageLoaderComponent implements OnInit {
  private platformId = inject(PLATFORM_ID);

  /** Controls whether the loader is visible or transitioning out */
  isVisible = signal<boolean>(true);
  isExiting = signal<boolean>(false);

  ngOnInit(): void {
    if (!isPlatformBrowser(this.platformId)) {
      this.isVisible.set(false);
      return;
    }

    // Check if loader was already shown during this session
    const hasLoaded = sessionStorage.getItem('mf_initial_load_done');
    if (hasLoaded) {
      this.isVisible.set(false);
      return;
    }

    // Smooth duration: 750ms load followed by elegant curtain exit
    setTimeout(() => {
      this.isExiting.set(true);
      setTimeout(() => {
        this.isVisible.set(false);
        sessionStorage.setItem('mf_initial_load_done', 'true');
      }, 600); // Duration of exit transition
    }, 900);
  }
}
