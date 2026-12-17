import { useMemo } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, Github, FileText, ExternalLink } from 'lucide-react';
import { useContent } from '@/context/ContentContext';
import { splitLines } from '@/lib/helpers';

interface SectionDef {
  key: keyof ProjectSections;
  heading: string;
  list?: boolean;
}

// keyof shim for readable typing of section keys
interface ProjectSections {
  [key: string]: string;
}

const ALL_SECTIONS: SectionDef[] = [
  { key: 'background', heading: 'Background and Context' },
  { key: 'problem_statement', heading: 'Problem Statement' },
  { key: 'objectives', heading: 'Project Objectives', list: true },
  { key: 'dataset_description', heading: 'Dataset Description' },
  { key: 'data_sources', heading: 'Data Sources' },
  { key: 'data_preparation', heading: 'Data Cleaning and Preparation' },
  { key: 'data_quality', heading: 'Data Quality Assessment' },
  { key: 'methodology', heading: 'Analytical Methodology' },
  { key: 'sql_analysis', heading: 'SQL Analysis' },
  { key: 'eda', heading: 'Exploratory Data Analysis' },
  { key: 'statistical_analysis', heading: 'Statistical Analysis' },
  { key: 'esg_metrics', heading: 'ESG Metrics and Indicators' },
  { key: 'sustainability_assessment', heading: 'Sustainability Performance Assessment' },
  { key: 'key_findings', heading: 'Key Findings', list: true },
  { key: 'recommendations', heading: 'Recommendations', list: true },
  { key: 'limitations', heading: 'Limitations' },
  { key: 'conclusion', heading: 'Conclusion' },
];

export default function ProjectDetail() {
  const { slug } = useParams<{ slug: string }>();
  const { publishedProjects, categories } = useContent();
  const project = useMemo(() => publishedProjects.find((p) => p.slug === slug), [publishedProjects, slug]);

  if (!project) {
    if (publishedProjects.length > 0) {
      return <Navigate to="/projects" replace />;
    }
    return (
      <div className="py-16 text-center">
        <p className="text-brand-rich">This project is not available.</p>
        <Link to="/projects" className="btn-outline mt-6 inline-flex">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to all projects
        </Link>
      </div>
    );
  }

  const category = categories.find((c) => c.id === project.category_id);
  const tools = splitLines(project.tools);
  const visibleSections = ALL_SECTIONS.filter((s) => (project[s.key as keyof typeof project] as string ?? '').trim() !== '');

  return (
    <article className="py-12 lg:py-16">
      <div className="container-site max-w-4xl">
        <Link to="/projects" className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-goldmetal hover:underline">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          All projects
        </Link>

        <header className="mt-6">
          {category && <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-brand-goldmetal">{category.name}</p>}
          <h1 className="text-3xl font-bold leading-tight text-brand-chocolate sm:text-4xl">{project.title}</h1>
          <span className="mt-3 inline-block rounded-full bg-brand-cream px-3 py-1 text-xs font-medium text-brand-rich">
            Status: {project.status === 'published' ? 'Completed / Published' : 'Draft'}
          </span>
          {project.description && <p className="mt-4 text-lg leading-relaxed text-brand-rich">{project.description}</p>}
        </header>

        {project.cover_image_url && (
          <img
            src={project.cover_image_url}
            alt={`Cover image for ${project.title}`}
            className="mt-8 aspect-[16/8] w-full rounded-xl border border-brand-chocolate/10 object-cover shadow-card"
          />
        )}

        {(tools.length > 0 || project.github_url || project.documentation_url) && (
          <div className="card mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 p-5">
            {tools.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {tools.map((tool) => (
                  <span key={tool} className="rounded-full border border-brand-goldmetal/30 bg-brand-cream/70 px-3 py-1 text-xs font-medium text-brand-chocolate">
                    {tool}
                  </span>
                ))}
              </div>
            )}
            {project.github_url && (
              <a href={project.github_url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-goldmetal hover:underline">
                <Github className="h-4 w-4" aria-hidden="true" />
                GitHub Repository
              </a>
            )}
            {project.documentation_url && (
              <a href={project.documentation_url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-goldmetal hover:underline">
                <FileText className="h-4 w-4" aria-hidden="true" />
                Technical Documentation
              </a>
            )}
          </div>
        )}

        <div className="prose-portfolio mt-12">
          {visibleSections.map((section, idx) => (
            <section key={section.key} className={idx > 0 ? 'mt-10' : ''}>
              <h2 className="mb-4 text-2xl font-bold text-brand-chocolate">{section.heading}</h2>
              {section.list ? (
                <ul className="space-y-2">
                  {splitLines(project[section.key as keyof typeof project] as string).map((item, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-gold" aria-hidden="true" />
                      <span className="leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                (project[section.key as keyof typeof project] as string).trim().split(/\n{2,}|\n/).filter(Boolean).map((para, i) => (
                  <p key={i}>{para}</p>
                ))
              )}
            </section>
          ))}
        </div>

        <div className="mt-12 rounded-xl border border-brand-goldmetal/30 bg-brand-cream/60 p-6">
          <p className="text-sm text-brand-rich">
            Questions about this project?{' '}
            <Link to="/contact" className="font-semibold text-brand-goldmetal underline underline-offset-2">Get in touch</Link>
            {' '}or view the{' '}
            <Link to="/gallery" className="font-semibold text-brand-goldmetal underline underline-offset-2">dashboard gallery</Link>
            {' '}for related visualizations.
          </p>
        </div>
      </div>
    </article>
  );
}
