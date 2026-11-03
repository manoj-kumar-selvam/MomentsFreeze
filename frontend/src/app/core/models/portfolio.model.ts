export interface ProjectMetric {
  label: string;
  value: string;
  note?: string;
}

export interface PortfolioItem {
  id: string;
  slug: string;
  title: string;
  client: string;
  industry: 'Retail' | 'Hospitality' | 'Real Estate' | 'Healthcare' | 'Education' | 'Lifestyle';
  service: string;
  thumbnailUrl: string;
  featured: boolean;
  summary: string;
  challenge: string;
  solution: string;
  metrics: ProjectMetric[];
  galleryUrls: string[];
  completionDate: string;
}
