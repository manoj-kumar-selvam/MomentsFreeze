import { Injectable, inject } from '@angular/core';
import { Title, Meta } from '@angular/platform-browser';

@Injectable({
  providedIn: 'root'
})
export class SeoService {
  private titleService = inject(Title);
  private metaService = inject(Meta);

  private readonly defaultTitle = 'Moments Freeze — Digital Marketing Agency | Freeze Your Golden Moments';
  private readonly defaultDescription = 'Moments Freeze is a boutique digital marketing agency blending cinematic visual storytelling (photo/video) with targeted performance marketing for growing local businesses.';

  /**
   * Updates page title and standard SEO meta tags.
   */
  updateMeta(title?: string, description?: string, ogImage?: string): void {
    const fullTitle = title ? `${title} | Moments Freeze` : this.defaultTitle;
    const finalDesc = description || this.defaultDescription;

    this.titleService.setTitle(fullTitle);

    this.metaService.updateTag({ name: 'description', content: finalDesc });
    this.metaService.updateTag({ property: 'og:title', content: fullTitle });
    this.metaService.updateTag({ property: 'og:description', content: finalDesc });

    if (ogImage) {
      this.metaService.updateTag({ property: 'og:image', content: ogImage });
    }
  }
}
