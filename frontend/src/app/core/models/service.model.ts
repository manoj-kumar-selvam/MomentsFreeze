/**
 * Purpose: TypeScript interfaces for service categories, sub-services, short film samples, client showcases, and photoshoot styles.
 * Impact if changed: Modifying field names affects ServiceDataService, HomeComponent pillar cards, and ServiceDetailComponent templates.
 */
export interface ServiceProcessStep {
  step: number;
  title: string;
  description: string;
}

export interface ServiceDeliverable {
  title: string;
  description: string;
  icon?: string;
}

export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  iconSvg: string;
  heroImage: string;
  deliverables: ServiceDeliverable[];
  process: ServiceProcessStep[];
  targetAudience: string;
  roiHighlight: string;
}

export interface ClientWorkShowcase {
  clientName: string;
  industry: string;
  projectTitle: string;
  metric: string;
  metricLabel: string;
  description: string;
  imageUrl: string;
  videoUrl?: string;
  aspectRatio?: '9:16' | '16:9';
  deliverables: string[];
}

export interface CreativeCategory {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  shortDesc: string;
  fullDesc: string;
  iconSvg: string;
  imageUrl: string;
  targetSectionId: string;
  highlights: string[];
  clientWork?: ClientWorkShowcase[];
}

export interface ShortFilmSample {
  title: string;
  client: string;
  duration: string;
  category: string;
  thumbnailUrl: string;
  videoUrl?: string;
  aspectRatio?: '9:16' | '16:9';
  description: string;
}

export interface PhotoshootStyle {
  title: string;
  subtitle: string;
  description: string;
  imageUrl: string;
  imagePosition?: string;
  deliverables: string[];
}
