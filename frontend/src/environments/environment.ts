/**
 * Purpose: Local development environment settings (empty mediaBaseUrl for local video/image assets).
 * Impact if changed: Changing mediaBaseUrl redirects video asset paths while running ng serve.
 */
export const environment = {
  production: false,
  // Leave empty locally to serve high-res MP4s from public/assets/videos/demos.
  // For live hosting of large >100MB reels, set your CDN URL (e.g. Cloudflare R2) here.
  mediaBaseUrl: ''
};
