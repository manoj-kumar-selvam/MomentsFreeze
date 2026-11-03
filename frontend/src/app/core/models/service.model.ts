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
