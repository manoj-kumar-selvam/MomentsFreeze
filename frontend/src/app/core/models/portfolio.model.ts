export interface ProjectMetric {
  label: string;
  value: string;
  note?: string;
}

export type PortfolioIndustry =
  | 'College'
  | 'Model'
  | 'Photoshoot'
  | 'Cafe'
  | 'Lifestyle'
  | 'Future'
  | 'Retail'
  | 'Hospitality'
  | 'Real Estate'
  | 'Healthcare'
  | 'Education';

export interface PortfolioItem {
  id: string;
  slug: string;
  title: string;
  client: string;
  industry: PortfolioIndustry;
  service: string;
  mediaType?: 'video' | 'photo' | 'upcoming';
  thumbnailUrl: string;
  videoUrl?: string;
  aspectRatio?: '9:16' | '16:9';
  duration?: string;
  featured: boolean;
  summary: string;
  challenge: string;
  solution: string;
  metrics: ProjectMetric[];
  galleryUrls: string[];
  completionDate: string;
}
