import { Link } from 'react-router-dom';
import { Download, Linkedin, Github, ArrowRight, FolderCheck, Database, Wrench, FlaskConical } from 'lucide-react';
import { useContent } from '@/context/ContentContext';
import { useAuth } from '@/context/AuthContext';
import PlaceholderImage from '@/components/PlaceholderImage';
import SectionHeading from '@/components/SectionHeading';

const CAPABILITY_PREVIEWS = [
  {
    title: 'Data Analytics',
    description: 'Data collection, cleaning, transformation, exploratory analysis, SQL-based analysis, validation, statistical analysis, interpretation and reporting.',
  },
  {
    title: 'Business Intelligence',
    description: 'Dashboard development, KPI monitoring, business performance analysis, data visualization and analytical reporting.',
  },
  {
    title: 'Environmental Analytics',
    description: 'Environmental data analysis, monitoring data, pollution and incident analysis, risk assessment and environmental reporting.',
  },
  {
    title: 'ESG Analysis',
    description: 'ESG data collection and assessment, metrics and indicator analysis, sustainability performance reporting and data-driven sustainability reporting.',
  },
  {
    title: 'Data Quality',
    description: 'Consistency checks, missing-value assessment, duplicate identification, validation, integrity checks and documented preparation processes.',
  },
];

export default function Home() {
  const { settings, publishedProjects, categories, experience, certifications } = useContent();
  const { isAdmin } = useAuth();

  // Statistics are derived from actual published content only. Unverified
  // metrics show neutral placeholders (an em dash) instead of invented numbers.
  const datasetsAnalysed = publishedProjects.filter((p) => p.dataset_description.trim() !== '').length;
  const researchAreas = new Set(publishedProjects.map((p) => p.category_id)).size;
  const stats = [
    { label: 'Completed Projects', value: publishedProjects.length > 0 ? String(publishedProjects.length) : '—', icon: FolderCheck },
    { label: 'Datasets Analysed', value: datasetsAnalysed > 0 ? String(datasetsAnalysed) : '—', icon: Database },
    { label: 'Research Areas', value: researchAreas > 0 ? String(researchAreas) : '—', icon: FlaskConical },
    { label: 'Roles & Engagements', value: experience.length > 0 ? String(experience.length) : '—', icon: Wrench },
  ];

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-brand-ivory bg-data-grid">
        <div className="container-site grid items-center gap-10 py-16 lg:grid-cols-[1.4fr_1fr] lg:py-24">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-brand-goldmetal">Data Analytics Portfolio</p>
            <h1 className="text-4xl font-bold leading-tight text-brand-chocolate sm:text-5xl lg:text-6xl">{settings?.hero_title ?? 'Nna Chinasa Promise'}</h1>
            <p className="mt-3 font-serif text-xl text-brand-goldmetal sm:text-2xl">{settings?.hero_subtitle}</p>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-brand-rich">{settings?.hero_statement}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/projects" className="btn-primary">
                Explore Projects
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={settings?.cv_url || '#'}
                className="btn-gold"
                onClick={(e) => { if (!settings?.cv_url) e.preventDefault(); }}
                title={settings?.cv_url ? 'Download CV' : 'CV not yet uploaded'}
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download CV
              </a>
            </div>
            <div className="mt-6 flex gap-3">
              {settings?.linkedin_url && (
                <a href={settings.linkedin_url} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" className="rounded-md p-2 text-brand-chocolate transition-colors hover:bg-brand-cream hover:text-brand-goldmetal">
                  <Linkedin className="h-5 w-5" />
                </a>
              )}
              {settings?.github_url && (
                <a href={settings.github_url} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" className="rounded-md p-2 text-brand-chocolate transition-colors hover:bg-brand-cream hover:text-brand-goldmetal">
                  <Github className="h-5 w-5" />
                </a>
              )}
            </div>
          </div>

          <div className="mx-auto w-full max-w-sm lg:max-w-md">
            <div className="overflow-hidden rounded-2xl border border-brand-goldmetal/30 shadow-card">
              {/* Homepage Professional Portrait */}
              <PlaceholderImage
                path={settings?.hero_image_path ?? ''}
                alt={`Professional portrait of ${settings?.hero_title ?? 'Nna Chinasa Promise'}`}
                internalLabel="Homepage Professional Portrait"
                className="aspect-[4/5] w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Metrics */}
      <section className="border-y border-brand-chocolate/10 bg-brand-cream">
        <div className="container-site grid grid-cols-2 gap-6 py-12 sm:grid-cols-4">
          {stats.map(({ label, value, icon: Icon }) => (
            <div key={label} className="text-center">
              <Icon className="mx-auto mb-2 h-5 w-5 text-brand-goldmetal" aria-hidden="true" />
              <p className="font-serif text-3xl font-bold text-brand-chocolate">{value}</p>
              <p className="mt-1 text-xs font-medium uppercase tracking-wider text-brand-rich/80">{label}</p>
            </div>
          ))}
        </div>
        {publishedProjects.length === 0 && (
          <p className="container-site pb-6 text-center text-xs italic text-brand-rich/60">
            Metrics are drawn from published portfolio content and will populate as projects are added.
          </p>
        )}
      </section>

      {/* Capabilities preview */}
      <section className="py-16 lg:py-20">
        <div className="container-site">
          <SectionHeading eyebrow="What I Do" title="Professional Capabilities" description="Five connected practice areas spanning data analytics, business intelligence, environmental analytics, ESG analysis and data quality." />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {CAPABILITY_PREVIEWS.map((cap) => (
              <div key={cap.title} className="card card-hoverable p-6">
                <h3 className="text-lg font-semibold text-brand-chocolate">{cap.title}</h3>
                <div className="my-3 h-0.5 w-10 bg-brand-gold" aria-hidden="true" />
                <p className="text-sm leading-relaxed text-brand-rich/90">{cap.description}</p>
              </div>
            ))}
            <Link to="/capabilities" className="card card-hoverable flex flex-col items-start justify-center gap-2 border-brand-goldmetal/40 bg-brand-cream/50 p-6 text-brand-chocolate">
              <span className="font-serif text-lg font-semibold">View all capabilities</span>
              <span className="inline-flex items-center gap-1 text-sm font-medium text-brand-goldmetal">
                Full capability detail <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Workflow preview */}
      <section className="bg-brand-chocolate py-16 text-brand-ivory lg:py-20">
        <div className="container-site">
          <div className="mb-10 text-center">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-brand-gold">Method</p>
            <h2 className="text-3xl font-bold sm:text-4xl">How I Approach Data Analysis</h2>
            <div className="mx-auto mt-3 h-0.5 w-16 bg-brand-gold" aria-hidden="true" />
          </div>
          <ol className="mx-auto grid max-w-4xl gap-3 text-sm sm:grid-cols-2 lg:grid-cols-3">
            {['Problem Identification', 'Data Collection', 'Cleaning & Preparation', 'Data Quality Assessment', 'Exploratory Data Analysis', 'SQL-Based Analysis', 'Statistical Analysis', 'Data Visualization', 'Reporting & Recommendations'].map((step, i) => (
              <li key={step} className="flex items-center gap-3 rounded-md border border-brand-ivory/10 bg-brand-rich/40 px-4 py-3">
                <span className="font-serif text-lg font-bold text-brand-gold">{String(i + 1).padStart(2, '0')}</span>
                {step}
              </li>
            ))}
          </ol>
          <div className="mt-8 text-center">
            <Link to="/workflow" className="btn-gold">
              See the full workflow
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Latest projects */}
      <section className="py-16 lg:py-20">
        <div className="container-site">
          <SectionHeading eyebrow="Portfolio" title="Featured Projects" description="A selection of published analytical work. Each project opens as a full case study." />
          {publishedProjects.length === 0 ? (
            <div className="card p-10 text-center">
              <p className="text-brand-rich/80">Projects are being prepared and will appear here once published.</p>
              {isAdmin && (
                <Link to="/admin" className="btn-outline mt-4 inline-flex">Open admin dashboard</Link>
              )}
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {publishedProjects.slice(0, 3).map((project) => {
                const cat = categories.find((c) => c.id === project.category_id);
                return (
                  <Link key={project.id} to={`/projects/${project.slug}`} className="card card-hoverable overflow-hidden">
                    <div className="aspect-[16/9] bg-brand-cream">
                      {project.cover_image_url ? (
                        <img src={project.cover_image_url} alt={`Cover image for ${project.title}`} className="h-full w-full object-cover" loading="lazy" />
                      ) : (
                        <div className="flex h-full items-center justify-center font-serif text-sm text-brand-goldmetal">{cat?.name ?? 'Project'}</div>
                      )}
                    </div>
                    <div className="p-5">
                      {cat && <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-brand-goldmetal">{cat.name}</p>}
                      <h3 className="text-lg font-semibold text-brand-chocolate">{project.title}</h3>
                      <p className="mt-2 line-clamp-2 text-sm text-brand-rich/90">{project.description}</p>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
          <div className="mt-8 text-center">
            <Link to="/projects" className="btn-outline">View all projects</Link>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="pb-16 lg:pb-20">
        <div className="container-site">
          <div className="rounded-2xl border border-brand-goldmetal/30 bg-brand-cream p-8 text-center sm:p-12">
            <h2 className="text-2xl font-bold text-brand-chocolate sm:text-3xl">Let&rsquo;s talk about data</h2>
            <p className="mx-auto mt-3 max-w-xl text-brand-rich">
              Open to analytical opportunities, research collaboration, and questions about the work on this site.
            </p>
            <Link to="/contact" className="btn-primary mt-6">Get in touch</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
