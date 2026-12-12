/**
 * Purpose: Site footer component providing quick pillar links, section scrolling, and studio contact links.
 * Impact if changed: Changing scrollToSection or routes affects footer navigation across all public pages.
 */
import { Component, inject, PLATFORM_ID } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss'
})
export class FooterComponent {
  private router = inject(Router);
  private platformId = inject(PLATFORM_ID);

  currentYear = new Date().getFullYear();

  scrollToSection(sectionId: string, event?: Event): void {
    if (event) {
      event.preventDefault();
    }

    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    if (this.router.url === '/' || this.router.url.startsWith('/#')) {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    } else {
      this.router.navigate(['/']).then(() => {
        setTimeout(() => {
          document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
        }, 300);
      });
    }
  }
}
