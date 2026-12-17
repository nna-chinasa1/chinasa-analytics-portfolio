export interface SiteSettings {
  id: number;
  hero_title: string;
  hero_subtitle: string;
  hero_statement: string;
  about_bio: string;
  about_interests: string;
  about_career: string;
  email: string;
  linkedin_url: string;
  github_url: string;
  cv_url: string;
  hero_image_path: string;
  about_image_path: string;
}

export interface ProjectCategory {
  id: string;
  name: string;
  slug: string;
  description: string;
  display_order: number;
}

export interface Project {
  id: string;
  title: string;
  slug: string;
  category_id: string | null;
  cover_image_url: string;
  description: string;
  background: string;
  problem_statement: string;
  objectives: string;
  dataset_description: string;
  data_sources: string;
  data_preparation: string;
  data_quality: string;
  methodology: string;
  sql_analysis: string;
  eda: string;
  statistical_analysis: string;
  esg_metrics: string;
  sustainability_assessment: string;
  key_findings: string;
  recommendations: string;
  limitations: string;
  conclusion: string;
  tools: string;
  dataset_info: string;
  status: 'draft' | 'published';
  github_url: string;
  documentation_url: string;
  display_order: number;
}

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  category: string;
  image_url: string;
  embed_url: string;
  published: boolean;
  display_order: number;
}

export interface ExperienceEntry {
  id: string;
  organisation: string;
  role: string;
  engagement_type: string;
  duration: string;
  description: string;
  tools: string;
  contributions: string;
  documentation_url: string;
  display_order: number;
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  date_obtained: string;
  certificate_url: string;
  verification_url: string;
  display_order: number;
}

export interface Article {
  id: string;
  title: string;
  slug: string;
  category: string;
  cover_image_url: string;
  summary: string;
  content: string;
  references_text: string;
  external_url: string;
  published: boolean;
  published_date: string | null;
  reading_time: number | null;
  display_order: number;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  read: boolean;
  created_at: string;
}
