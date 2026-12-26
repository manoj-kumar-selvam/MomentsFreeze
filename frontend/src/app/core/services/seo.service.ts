/**
 * Purpose: Updates page <title>, meta descriptions, Open Graph/Twitter preview tags, and canonical link per route.
 * Impact if changed: Changing siteUrl or tag names alters search engine snippets and social share previews across all pages.
 */
import { Injectable, inject } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { Title, Meta } from '@angular/platform-browser';

@Injectable({
  providedIn: 'root'
})
export class SeoService {
  private titleService = inject(Title);
  private metaService = inject(Meta);
  private document = inject(DOCUMENT);

  private readonly siteUrl = 'https://manoj-kumar-selvam.github.io/MomentsFreeze';
  private readonly defaultTitle = 'Moments Freeze — Digital Marketing, 4K Reels & Short Films';
  private readonly defaultDescription = 'Moments Freeze helps local brands grow with 4K reels, short films, commercial photoshoots, SEO, and paid social ads. Freeze your golden moments.';
  private readonly defaultImage = 'https://manoj-kumar-selvam.github.io/MomentsFreeze/assets/photos/posters/college-landscape.jpg';

  /**
   * Updates page title, SEO meta tags, Open Graph/Twitter cards, and canonical URL.
   */
  updateMeta(title?: string, description?: string, ogImage?: string, routePath = '/'): void {
    const fullTitle = title
      ? (title.includes('Moments Freeze') ? title : `${title} | Moments Freeze`)
      : this.defaultTitle;
    const finalDesc = description || this.defaultDescription;
    const canonicalUrl = `${this.siteUrl}${routePath.startsWith('/') ? routePath : '/' + routePath}`;
    const resolvedImage = ogImage
      ? (/^https?:\/\//i.test(ogImage) ? ogImage : `${this.siteUrl}${ogImage.startsWith('/') ? ogImage : '/' + ogImage}`)
      : this.defaultImage;

    this.titleService.setTitle(fullTitle);

    this.metaService.updateTag({ name: 'description', content: finalDesc });
    this.metaService.updateTag({ property: 'og:title', content: fullTitle });
    this.metaService.updateTag({ property: 'og:description', content: finalDesc });
    this.metaService.updateTag({ property: 'og:url', content: canonicalUrl });
    this.metaService.updateTag({ property: 'og:image', content: resolvedImage });

    this.metaService.updateTag({ name: 'twitter:card', content: 'summary_large_image' });
    this.metaService.updateTag({ name: 'twitter:title', content: fullTitle });
    this.metaService.updateTag({ name: 'twitter:description', content: finalDesc });
    this.metaService.updateTag({ name: 'twitter:image', content: resolvedImage });

    this.setCanonicalLink(canonicalUrl);
  }

  private setCanonicalLink(url: string): void {
    let canonical = this.document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonical) {
      canonical = this.document.createElement('link') as HTMLLinkElement;
      canonical.setAttribute('rel', 'canonical');
      this.document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', url);
  }
}
