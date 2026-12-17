import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { supabase } from '@/lib/supabase';
import type { SiteSettings, Project, ProjectCategory, GalleryItem, ExperienceEntry, Certification, Article } from '@/lib/types';

interface ContentContextValue {
  settings: SiteSettings | null;
  projects: Project[];
  categories: ProjectCategory[];
  gallery: GalleryItem[];
  experience: ExperienceEntry[];
  certifications: Certification[];
  articles: Article[];
  loading: boolean;
  error: string | null;
  publishedProjects: Project[];
  publishedArticles: Article[];
  publishedGallery: GalleryItem[];
  setSettingsOverride: (s: SiteSettings) => void;
  refresh: () => Promise<void>;
}

const ContentContext = createContext<ContentContextValue | undefined>(undefined);

const DEFAULT_SETTINGS: SiteSettings = {
  id: 1,
  hero_title: 'Nna Chinasa Promise',
  hero_subtitle: 'Data Analyst | Environmental, ESG & Business Intelligence',
  hero_statement:
    'Using data analytics, statistical methods, and visualization to investigate complex problems, assess environmental and sustainability performance, and support evidence-based decisions.',
  about_bio: '',
  about_interests: '',
  about_career: '',
  email: '',
  linkedin_url: 'https://linkedin.com/in/nna-chinasa-promise',
  github_url: 'https://github.com/nna-chinasa1',
  cv_url: '',
  hero_image_path: '',
  about_image_path: '',
};

export function ContentProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const [projects, setProjects] = useState<Project[]>([]);
  const [categories, setCategories] = useState<ProjectCategory[]>([]);
  const [gallery, setGallery] = useState<GalleryItem[]>([]);
  const [experience, setExperience] = useState<ExperienceEntry[]>([]);
  const [certifications, setCertifications] = useState<Certification[]>([]);
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      setLoading(true);
      setError(null);
      const [settingsRes, projectsRes, categoriesRes, galleryRes, expRes, certRes, artRes] = await Promise.all([
        supabase.from('site_settings').select('*').eq('id', 1).maybeSingle(),
        supabase.from('projects').select('*').order('display_order'),
        supabase.from('project_categories').select('*').order('display_order'),
        supabase.from('gallery_items').select('*').order('display_order'),
        supabase.from('experience').select('*').order('display_order'),
        supabase.from('certifications').select('*').order('display_order'),
        supabase.from('articles').select('*').order('display_order'),
      ]);
      const failed = [settingsRes, projectsRes, categoriesRes, galleryRes, expRes, certRes, artRes].find((r) => r.error);
      if (failed?.error) {
        setError(failed.error.message);
      }
      setSettings({ ...DEFAULT_SETTINGS, ...(settingsRes.data ?? {}) });
      setProjects((projectsRes.data as Project[]) ?? []);
      setCategories((categoriesRes.data as ProjectCategory[]) ?? []);
      setGallery((galleryRes.data as GalleryItem[]) ?? []);
      setExperience((expRes.data as ExperienceEntry[]) ?? []);
      setCertifications((certRes.data as Certification[]) ?? []);
      setArticles((artRes.data as Article[]) ?? []);
      setLoading(false);
    }
    load();
  }, []);

  async function refresh() {
    const [projectsRes, categoriesRes, galleryRes, expRes, certRes, artRes] = await Promise.all([
      supabase.from('projects').select('*').order('display_order'),
      supabase.from('project_categories').select('*').order('display_order'),
      supabase.from('gallery_items').select('*').order('display_order'),
      supabase.from('experience').select('*').order('display_order'),
      supabase.from('certifications').select('*').order('display_order'),
      supabase.from('articles').select('*').order('display_order'),
    ]);
    setProjects((projectsRes.data as Project[]) ?? []);
    setCategories((categoriesRes.data as ProjectCategory[]) ?? []);
    setGallery((galleryRes.data as GalleryItem[]) ?? []);
    setExperience((expRes.data as ExperienceEntry[]) ?? []);
    setCertifications((certRes.data as Certification[]) ?? []);
    setArticles((artRes.data as Article[]) ?? []);
  }

  const publishedProjects = projects.filter((p) => p.status === 'published');
  const publishedArticles = articles.filter((a) => a.published);
  const publishedGallery = gallery.filter((g) => g.published);

  return (
    <ContentContext.Provider
      value={{
        settings,
        projects,
        categories,
        gallery,
        experience,
        certifications,
        articles,
        loading,
        error,
        publishedProjects,
        publishedArticles,
        publishedGallery,
        setSettingsOverride: setSettings,
        refresh,
      }}
    >
      {children}
    </ContentContext.Provider>
  );
}

export function useContent() {
  const ctx = useContext(ContentContext);
  if (!ctx) throw new Error('useContent must be used within ContentProvider');
  return ctx;
}
