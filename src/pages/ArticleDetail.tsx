import { useMemo } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, Clock, CalendarDays, ExternalLink } from 'lucide-react';
import { useContent } from '@/context/ContentContext';
import { formatDate } from '@/lib/helpers';

export default function ArticleDetail() {
  const { slug } = useParams<{ slug: string }>();
  const { publishedArticles } = useContent();
  const article = useMemo(() => publishedArticles.find((a) => a.slug === slug), [publishedArticles, slug]);

  if (!article) {
    if (publishedArticles.length > 0) return <Navigate to="/insights" replace />;
    return (
      <div className="py-16 text-center">
        <p className="text-brand-rich">This article is not available.</p>
        <Link to="/insights" className="btn-outline mt-6 inline-flex">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to insights
        </Link>
      </div>
    );
  }

  const paragraphs = article.content.trim().split(/\n{2,}|\n/).filter(Boolean);

  return (
    <article className="py-12 lg:py-16">
      <div className="container-site max-w-3xl">
        <Link to="/insights" className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-goldmetal hover:underline">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          All insights
        </Link>

        <header className="mt-6">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-brand-goldmetal">{article.category}</p>
          <h1 className="text-3xl font-bold leading-tight text-brand-chocolate sm:text-4xl">{article.title}</h1>
          <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-brand-rich/80">
            {article.published_date && (
              <span className="inline-flex items-center gap-1.5">
                <CalendarDays className="h-4 w-4" aria-hidden="true" />
                {formatDate(article.published_date)}
              </span>
            )}
            {article.reading_time && (
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4" aria-hidden="true" />
                {article.reading_time} min read
              </span>
            )}
          </div>
        </header>

        {article.cover_image_url && (
          <img
            src={article.cover_image_url}
            alt={`Cover image for ${article.title}`}
            className="mt-8 aspect-[16/8] w-full rounded-xl border border-brand-chocolate/10 object-cover shadow-card"
          />
        )}

        {article.summary && <p className="mt-8 text-lg font-medium leading-relaxed text-brand-rich">{article.summary}</p>}

        <div className="prose-portfolio mt-6">
          {paragraphs.length > 0 ? (
            paragraphs.map((para, i) => <p key={i}>{para}</p>)
          ) : (
            <p className="italic text-brand-rich/60">Full article content to be added.</p>
          )}
        </div>

        {article.references_text && (
          <section className="mt-10 rounded-xl border border-brand-goldmetal/30 bg-brand-cream/60 p-6">
            <h2 className="mb-3 font-serif text-lg font-semibold text-brand-chocolate">References</h2>
            <ul className="list-inside list-disc space-y-1 text-sm text-brand-rich">
              {article.references_text.split('\n').filter(Boolean).map((ref, i) => (
                <li key={i}>{ref}</li>
              ))}
            </ul>
          </section>
        )}

        {article.external_url && (
          <a
            href={article.external_url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-1.5 text-sm font-medium text-brand-goldmetal hover:underline"
          >
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
            View original publication
          </a>
        )}
      </div>
    </article>
  );
}
