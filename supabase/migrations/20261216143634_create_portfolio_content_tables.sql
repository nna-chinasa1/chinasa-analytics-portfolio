/*
# Create portfolio content tables and enable authentication (retry 3: helper function moved after table creation)

1. Purpose
   Full content management structure for the portfolio website of
   Nna Chinasa Promise, plus a secure admin area gated by Supabase
   email/password sign-in. All content is manageable through the admin
   dashboard after generation, without touching website code.

2. New Tables
   - `site_settings` — single-row site-wide configuration including the two
     personal photo placeholder paths ("Homepage Professional Portrait" and
     "About Me Professional Photograph"), CV link, email, LinkedIn, GitHub.
   - `projects` — case studies with all rich-text sections, draft/published
     status, tools, GitHub and documentation links, display order.
   - `project_categories` — expandable category list.
   - `gallery_items` — dashboard/visualization gallery, optional embed URL,
     publish flag.
   - `experience` — professional experience timeline entries.
   - `certifications` — certification records.
   - `articles` — insights/research posts with publish flag and reading time.
   - `contact_messages` — public contact form messages with read flag.
   - `profiles` — extends auth.users with is_admin flag; auto-created on
     sign-up via trigger.

3. Modified Tables
   - No existing tables modified (fresh schema).

4. Security
   - RLS ENABLED on every table.
   - Public content: SELECT for everyone; writes only for authenticated
     admins, checked server-side by the is_admin() SECURITY DEFINER function
     (locked search_path; EXECUTE granted only to authenticated).
   - contact_messages: INSERT for anyone (public form); SELECT/UPDATE/DELETE
     for admins only.
   - profiles: users read/update only their own row; is_admin is excluded
     from what the app can rely on for self-promotion — promotion is a
     one-off database update by the owner.
   - handle_new_user trigger function: SECURITY DEFINER, locked search_path.

5. Important Notes
   - No content is seeded — no invented projects, statistics, employers, or
     credentials. Sections start empty and are populated via the admin
     dashboard.
   - Structured lists (tools, objectives, findings) are newline-separated
     text.
*/

-- ============ site_settings (single row, id = 1) ============
CREATE TABLE IF NOT EXISTS site_settings (
  id integer PRIMARY KEY DEFAULT 1 CHECK (id = 1),
  hero_title text NOT NULL DEFAULT 'Nna Chinasa Promise',
  hero_subtitle text NOT NULL DEFAULT 'Data Analyst | Environmental, ESG & Business Intelligence',
  hero_statement text NOT NULL DEFAULT 'Using data analytics, statistical methods, and visualization to investigate complex problems, assess environmental and sustainability performance, and support evidence-based decisions.',
  about_bio text NOT NULL DEFAULT '',
  about_interests text NOT NULL DEFAULT '',
  about_career text NOT NULL DEFAULT '',
  email text NOT NULL DEFAULT '',
  linkedin_url text NOT NULL DEFAULT 'https://linkedin.com/in/nna-chinasa-promise',
  github_url text NOT NULL DEFAULT 'https://github.com/nna-chinasa1',
  cv_url text NOT NULL DEFAULT '',
  hero_image_path text NOT NULL DEFAULT '',
  about_image_path text NOT NULL DEFAULT '',
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- ============ project_categories ============
CREATE TABLE IF NOT EXISTS project_categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  slug text NOT NULL UNIQUE,
  description text NOT NULL DEFAULT '',
  display_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- ============ projects ============
CREATE TABLE IF NOT EXISTS projects (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  slug text NOT NULL UNIQUE,
  category_id uuid REFERENCES project_categories(id) ON DELETE SET NULL,
  cover_image_url text NOT NULL DEFAULT '',
  description text NOT NULL DEFAULT '',
  background text NOT NULL DEFAULT '',
  problem_statement text NOT NULL DEFAULT '',
  objectives text NOT NULL DEFAULT '',
  dataset_description text NOT NULL DEFAULT '',
  data_sources text NOT NULL DEFAULT '',
  data_preparation text NOT NULL DEFAULT '',
  data_quality text NOT NULL DEFAULT '',
  methodology text NOT NULL DEFAULT '',
  sql_analysis text NOT NULL DEFAULT '',
  eda text NOT NULL DEFAULT '',
  statistical_analysis text NOT NULL DEFAULT '',
  esg_metrics text NOT NULL DEFAULT '',
  sustainability_assessment text NOT NULL DEFAULT '',
  key_findings text NOT NULL DEFAULT '',
  recommendations text NOT NULL DEFAULT '',
  limitations text NOT NULL DEFAULT '',
  conclusion text NOT NULL DEFAULT '',
  tools text NOT NULL DEFAULT '',
  dataset_info text NOT NULL DEFAULT '',
  status text NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published')),
  github_url text NOT NULL DEFAULT '',
  documentation_url text NOT NULL DEFAULT '',
  display_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- ============ gallery_items ============
CREATE TABLE IF NOT EXISTS gallery_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  caption text NOT NULL DEFAULT '',
  category text NOT NULL DEFAULT 'Other',
  image_url text NOT NULL DEFAULT '',
  embed_url text NOT NULL DEFAULT '',
  published boolean NOT NULL DEFAULT false,
  display_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- ============ experience ============
CREATE TABLE IF NOT EXISTS experience (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  organisation text NOT NULL,
  role text NOT NULL,
  engagement_type text NOT NULL DEFAULT 'Employment',
  duration text NOT NULL DEFAULT '',
  description text NOT NULL DEFAULT '',
  tools text NOT NULL DEFAULT '',
  contributions text NOT NULL DEFAULT '',
  documentation_url text NOT NULL DEFAULT '',
  display_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- ============ certifications ============
CREATE TABLE IF NOT EXISTS certifications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  issuer text NOT NULL DEFAULT '',
  date_obtained text NOT NULL DEFAULT '',
  certificate_url text NOT NULL DEFAULT '',
  verification_url text NOT NULL DEFAULT '',
  display_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- ============ articles ============
CREATE TABLE IF NOT EXISTS articles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  slug text NOT NULL UNIQUE,
  category text NOT NULL DEFAULT 'General',
  cover_image_url text NOT NULL DEFAULT '',
  summary text NOT NULL DEFAULT '',
  content text NOT NULL DEFAULT '',
  references_text text NOT NULL DEFAULT '',
  external_url text NOT NULL DEFAULT '',
  published boolean NOT NULL DEFAULT false,
  published_date date,
  reading_time integer,
  display_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- ============ contact_messages ============
CREATE TABLE IF NOT EXISTS contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  subject text NOT NULL DEFAULT '',
  message text NOT NULL,
  read boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- ============ profiles (admin gate) ============
CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  is_admin boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- ============ Functions ============
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS boolean
LANGUAGE sql
SECURITY DEFINER SET search_path = public
STABLE
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.profiles
    WHERE id = auth.uid() AND is_admin = true
  );
$$;

REVOKE EXECUTE ON FUNCTION public.is_admin() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.is_admin() TO authenticated;

CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, is_admin) VALUES (NEW.id, false);
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
AFTER INSERT ON auth.users
FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- ============ Indexes ============
CREATE INDEX IF NOT EXISTS idx_projects_category ON projects(category_id);
CREATE INDEX IF NOT EXISTS idx_projects_status ON projects(status);
CREATE INDEX IF NOT EXISTS idx_articles_published ON articles(published, published_date);
CREATE INDEX IF NOT EXISTS idx_gallery_published ON gallery_items(published);

-- ============ RLS ============
ALTER TABLE site_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE project_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE gallery_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE experience ENABLE ROW LEVEL SECURITY;
ALTER TABLE certifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE articles ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

-- ============ Grants ============
GRANT SELECT ON site_settings, project_categories, projects, gallery_items, experience, certifications, articles TO anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON project_categories, projects, gallery_items, experience, certifications, articles TO authenticated;
GRANT UPDATE ON site_settings TO authenticated;
GRANT INSERT ON contact_messages TO anon, authenticated;
GRANT SELECT, UPDATE, DELETE ON contact_messages TO authenticated;

-- ============ Policies: site settings ============
DROP POLICY IF EXISTS "Public read site_settings" ON site_settings;
CREATE POLICY "Public read site_settings" ON site_settings FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "Admin update site_settings" ON site_settings;
CREATE POLICY "Admin update site_settings" ON site_settings FOR UPDATE TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());

-- ============ Policies: project categories ============
DROP POLICY IF EXISTS "Public read categories" ON project_categories;
CREATE POLICY "Public read categories" ON project_categories FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "Admin insert categories" ON project_categories;
CREATE POLICY "Admin insert categories" ON project_categories FOR INSERT TO authenticated WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "Admin update categories" ON project_categories;
CREATE POLICY "Admin update categories" ON project_categories FOR UPDATE TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "Admin delete categories" ON project_categories;
CREATE POLICY "Admin delete categories" ON project_categories FOR DELETE TO authenticated USING (public.is_admin());

-- ============ Policies: projects ============
DROP POLICY IF EXISTS "Public read projects" ON projects;
CREATE POLICY "Public read projects" ON projects FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "Admin insert projects" ON projects;
CREATE POLICY "Admin insert projects" ON projects FOR INSERT TO authenticated WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "Admin update projects" ON projects;
CREATE POLICY "Admin update projects" ON projects FOR UPDATE TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "Admin delete projects" ON projects;
CREATE POLICY "Admin delete projects" ON projects FOR DELETE TO authenticated USING (public.is_admin());

-- ============ Policies: gallery ============
DROP POLICY IF EXISTS "Public read gallery" ON gallery_items;
CREATE POLICY "Public read gallery" ON gallery_items FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "Admin insert gallery" ON gallery_items;
CREATE POLICY "Admin insert gallery" ON gallery_items FOR INSERT TO authenticated WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "Admin update gallery" ON gallery_items;
CREATE POLICY "Admin update gallery" ON gallery_items FOR UPDATE TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "Admin delete gallery" ON gallery_items;
CREATE POLICY "Admin delete gallery" ON gallery_items FOR DELETE TO authenticated USING (public.is_admin());

-- ============ Policies: experience ============
DROP POLICY IF EXISTS "Public read experience" ON experience;
CREATE POLICY "Public read experience" ON experience FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "Admin insert experience" ON experience;
CREATE POLICY "Admin insert experience" ON experience FOR INSERT TO authenticated WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "Admin update experience" ON experience;
CREATE POLICY "Admin update experience" ON experience FOR UPDATE TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "Admin delete experience" ON experience;
CREATE POLICY "Admin delete experience" ON experience FOR DELETE TO authenticated USING (public.is_admin());

-- ============ Policies: certifications ============
DROP POLICY IF EXISTS "Public read certifications" ON certifications;
CREATE POLICY "Public read certifications" ON certifications FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "Admin insert certifications" ON certifications;
CREATE POLICY "Admin insert certifications" ON certifications FOR INSERT TO authenticated WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "Admin update certifications" ON certifications;
CREATE POLICY "Admin update certifications" ON certifications FOR UPDATE TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "Admin delete certifications" ON certifications;
CREATE POLICY "Admin delete certifications" ON certifications FOR DELETE TO authenticated USING (public.is_admin());

-- ============ Policies: articles ============
DROP POLICY IF EXISTS "Public read articles" ON articles;
CREATE POLICY "Public read articles" ON articles FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "Admin insert articles" ON articles;
CREATE POLICY "Admin insert articles" ON articles FOR INSERT TO authenticated WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "Admin update articles" ON articles;
CREATE POLICY "Admin update articles" ON articles FOR UPDATE TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "Admin delete articles" ON articles;
CREATE POLICY "Admin delete articles" ON articles FOR DELETE TO authenticated USING (public.is_admin());

-- ============ Policies: contact messages ============
DROP POLICY IF EXISTS "Anyone can submit contact message" ON contact_messages;
CREATE POLICY "Anyone can submit contact message" ON contact_messages FOR INSERT TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "Admin read contact messages" ON contact_messages;
CREATE POLICY "Admin read contact messages" ON contact_messages FOR SELECT TO authenticated USING (public.is_admin());

DROP POLICY IF EXISTS "Admin update contact messages" ON contact_messages;
CREATE POLICY "Admin update contact messages" ON contact_messages FOR UPDATE TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "Admin delete contact messages" ON contact_messages;
CREATE POLICY "Admin delete contact messages" ON contact_messages FOR DELETE TO authenticated USING (public.is_admin());

-- ============ Policies: profiles ============
DROP POLICY IF EXISTS "Users read own profile" ON profiles;
CREATE POLICY "Users read own profile" ON profiles FOR SELECT TO authenticated USING (auth.uid() = id);

DROP POLICY IF EXISTS "Users update own profile" ON profiles;
CREATE POLICY "Users update own profile" ON profiles FOR UPDATE TO authenticated USING (auth.uid() = id) WITH CHECK (auth.uid() = id);
