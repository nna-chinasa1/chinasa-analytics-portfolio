import { Link } from 'react-router-dom';
import { Newspaper, Clock, CalendarDays } from 'lucide-react';
import { useContent } from '@/context/ContentContext';
import { useAuth } from '@/context/AuthContext';
import SectionHeading from '@/components/SectionHeading';
import { formatDate } from '@/lib/helpers';

export default function Insights() {
  const { publishedArticles } = useContent();
  const { isAdmin } = useAuth();

  return (
    <div className="py-12 lg:py-16">
      <div className="container-site">
        <SectionHeading
          eyebrow="Insights & Research"
          title="Articles, Research & Commentary"
          description="Data analytics articles, environmental and ESG research summaries, technical reports, and data-driven commentary."
        />

        {publishedArticles.length === 0 ? (
          <div className="card mx-auto max-w-2xl p-10 text-center">
            <Newspaper className="mx-auto mb-4 h-10 w-10 text-brand-goldmetal" aria-hidden="true" />
            <p className="text-brand-rich/80">
              Articles and research summaries will appear here once published through the admin dashboard.
            </p>
            {isAdmin && (
              <Link to="/admin" className="btn-outline mt-4 inline-flex">Add articles</Link>
            )}
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {publishedArticles.map((article) => (
              <Link key={article.id} to={`/insights/${article.slug}`} className="card card-hoverable overflow-hidden">
                <div className="aspect-[16/9] bg-brand-cream">
                  {article.cover_image_url ? (
                    <img src={article.cover_image_url} alt={`Cover image for ${article.title}`} className="h-full w-full object-cover" loading="lazy" />
                  ) : (
                    <div className="flex h-full items-center justify-center font-serif text-sm text-brand-goldmetal">{article.category}</div>
                  )}
                </div>
                <div className="p-5">
                  <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-brand-goldmetal">{article.category}</p>
                  <h3 className="text-lg font-semibold leading-snug text-brand-chocolate">{article.title}</h3>
                  {article.summary && <p className="mt-2 line-clamp-3 text-sm text-brand-rich/90">{article.summary}</p>}
                  <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-brand-rich/70">
                    {article.published_date && (
                      <span className="inline-flex items-center gap-1">
                        <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
                        {formatDate(article.published_date)}
                      </span>
                    )}
                    {article.reading_time && (
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                        {article.reading_time} min read
                      </span>
                    )}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
