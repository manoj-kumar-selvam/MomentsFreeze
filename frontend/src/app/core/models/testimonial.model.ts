export interface TestimonialItem {
  id: string;
  clientName: string;
  role: string;
  company: string;
  industry: string;
  quote: string;
  rating: number; // 1 to 5
  avatarUrl?: string;
  videoUrl?: string;
  featured: boolean;
  date: string;
  serviceCategory?: string; // Digital Marketing | Short Films | Photoshoot | General
  recommendation?: boolean;
}
