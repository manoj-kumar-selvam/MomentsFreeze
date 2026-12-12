/**
 * Purpose: Redirects legacy public paths (/about, /portfolio, /contact, etc.) to matching #fragments on the Home page.
 * Impact if changed: Removing or altering target fragments breaks legacy bookmark URLs and navigation from app.routes.ts.
 */
import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

/**
 * Sends visitors from older public routes (e.g. /about) to the matching
 * section on the single-page home document.
 */
@Component({
  selector: 'app-fragment-redirect',
  standalone: true,
  template: ''
})
export class FragmentRedirectComponent implements OnInit {
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  ngOnInit(): void {
    const section = (this.route.snapshot.data['section'] as string) || 'home';
    this.router.navigate(['/'], { fragment: section, replaceUrl: true });
  }
}
