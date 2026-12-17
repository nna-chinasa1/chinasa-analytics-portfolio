import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FolderOpen, ExternalLink } from 'lucide-react';
import { useContent } from '@/context/ContentContext';
import { useAuth } from '@/context/AuthContext';
import SectionHeading from '@/components/SectionHeading';

export default function Projects() {
  const { publishedProjects, categories } = useContent();
  const { isAdmin } = useAuth();
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const filtered =
    activeCategory === 'all' ? publishedProjects : publishedProjects.filter((p) => p.category_id === activeCategory);

  return (
    <div className="py-12 lg:py-16">
      <div className="container-site">
        <SectionHeading
          eyebrow="Projects Portfolio"
          title="Analytical Projects & Case Studies"
          description="Published analytical work across environmental analytics, ESG, business intelligence and more. Open any project for the full case study."
        />

        <div className="mb-10 flex flex-wrap justify-center gap-2" role="group" aria-label="Filter projects by category">
          <button
            type="button"
            onClick={() => setActiveCategory('all')}
            className={`rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ${
              activeCategory === 'all'
                ? 'border-brand-chocolate bg-brand-chocolate text-brand-ivory'
                : 'border-brand-goldmetal/40 bg-transparent text-brand-chocolate hover:bg-brand-cream'
            }`}
            aria-pressed={activeCategory === 'all'}
          >
            All
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCategory(cat.id)}
              className={`rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ${
                activeCategory === cat.id
                  ? 'border-brand-chocolate bg-brand-chocolate text-brand-ivory'
                  : 'border-brand-goldmetal/40 bg-transparent text-brand-chocolate hover:bg-brand-cream'
              }`}
              aria-pressed={activeCategory === cat.id}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div className="card mx-auto max-w-2xl p-10 text-center">
            <FolderOpen className="mx-auto mb-4 h-10 w-10 text-brand-goldmetal" aria-hidden="true" />
            <p className="text-brand-rich/80">
              {publishedProjects.length === 0
                ? 'No projects published yet. Projects added through the admin dashboard will appear here once published.'
                : 'No projects in this category yet.'}
            </p>
            {isAdmin && (
              <Link to="/admin" className="btn-outline mt-4 inline-flex">Manage projects in the admin dashboard</Link>
            )}
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((project) => {
              const cat = categories.find((c) => c.id === project.category_id);
              return (
                <Link key={project.id} to={`/projects/${project.slug}`} className="card card-hoverable group overflow-hidden">
                  <div className="aspect-[16/9] overflow-hidden bg-brand-cream">
                    {project.cover_image_url ? (
                      <img
                        src={project.cover_image_url}
                        alt={`Cover image for ${project.title}`}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                        loading="lazy"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center px-4 text-center font-serif text-sm text-brand-goldmetal">
                        {cat?.name ?? 'Project'}
                      </div>
                    )}
                  </div>
                  <div className="p-5">
                    {cat && <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-brand-goldmetal">{cat.name}</p>}
                    <h3 className="text-lg font-semibold leading-snug text-brand-chocolate">{project.title}</h3>
                    {project.description && (
                      <p className="mt-2 line-clamp-3 text-sm text-brand-rich/90">{project.description}</p>
                    )}
                    <span className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-brand-goldmetal">
                      Read case study
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
