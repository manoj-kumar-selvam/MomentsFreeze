/**
 * Purpose: Production environment settings swapped in automatically during ng build.
 * Impact if changed: Controls the external CDN base URL (mediaBaseUrl) for large demo videos.
 */
export const environment = {
  production: true,
  // Set this to your Cloudflare R2 / video CDN base URL when hosting large MP4s externally.
  mediaBaseUrl: ''
};
