import { useEffect, useState } from 'react';
import { X, ZoomIn, MonitorPlay } from 'lucide-react';
import { useContent } from '@/context/ContentContext';
import { useAuth } from '@/context/AuthContext';
import { Link } from 'react-router-dom';
import SectionHeading from '@/components/SectionHeading';

const GALLERY_CATEGORIES = [
  'Power BI Dashboards',
  'Excel Dashboards',
  'Statistical Charts',
  'Environmental Visualizations',
  'ESG Performance',
  'Sustainability Indicators',
  'Maps',
  'Data Quality Reports',
  'Analytical Screenshots',
  'Other',
];

export default function Gallery() {
  const { publishedGallery } = useContent();
  const { isAdmin } = useAuth();
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selected, setSelected] = useState<number | null>(null);

  const inUseCategories = Array.from(new Set(publishedGallery.map((g) => g.category)));
  const filterOptions = ['all', ...GALLERY_CATEGORIES.filter((c) => inUseCategories.includes(c)), ...inUseCategories.filter((c) => !GALLERY_CATEGORIES.includes(c) && c !== 'Other' && !GALLERY_CATEGORIES.includes(c))].filter(
    (v, i, arr) => arr.indexOf(v) === i
  );

  const filtered =
    activeCategory === 'all' ? publishedGallery : publishedGallery.filter((g) => g.category === activeCategory);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') setSelected(null);
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const selectedItem = selected !== null ? filtered[selected] : null;

  return (
    <div className="py-12 lg:py-16">
      <div className="container-site">
        <SectionHeading
          eyebrow="Dashboard & Visualization Gallery"
          title="Dashboards, Charts & Data Visualizations"
          description="Power BI and Excel dashboards, statistical charts, environmental and ESG visualizations, maps and data quality reports."
        />

        {publishedGallery.length === 0 ? (
          <div className="card mx-auto max-w-2xl p-10 text-center">
            <MonitorPlay className="mx-auto mb-4 h-10 w-10 text-brand-goldmetal" aria-hidden="true" />
            <p className="text-brand-rich/80">
              Gallery items will appear here once added and published through the admin dashboard. Dashboards can also
              embed interactive Power BI reports.
            </p>
            {isAdmin && (
              <Link to="/admin" className="btn-outline mt-4 inline-flex">Add gallery items</Link>
            )}
          </div>
        ) : (
          <>
            <div className="mb-8 flex flex-wrap justify-center gap-2" role="group" aria-label="Filter gallery by type">
              {filterOptions.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setActiveCategory(opt)}
                  aria-pressed={activeCategory === opt}
                  className={`rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ${
                    activeCategory === opt
                      ? 'border-brand-chocolate bg-brand-chocolate text-brand-ivory'
                      : 'border-brand-goldmetal/40 bg-transparent text-brand-chocolate hover:bg-brand-cream'
                  }`}
                >
                  {opt === 'all' ? 'All' : opt}
                </button>
              ))}
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((item, idx) => (
                <figure key={item.id} className="card card-hoverable overflow-hidden">
                  <button
                    type="button"
                    className="group relative block w-full"
                    onClick={() => setSelected(idx)}
                    aria-label={`Enlarge image: ${item.title}`}
                  >
                    {item.image_url ? (
                      <img
                        src={item.image_url}
                        alt={item.caption || item.title}
                        className="aspect-[4/3] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                        loading="lazy"
                      />
                    ) : (
                      <div className="flex aspect-[4/3] w-full items-center justify-center bg-brand-cream font-serif text-sm text-brand-goldmetal">
                        {item.category}
                      </div>
                    )}
                    <span className="absolute right-3 top-3 rounded-full bg-brand-chocolate/80 p-2 text-brand-ivory opacity-0 transition-opacity group-hover:opacity-100">
                      <ZoomIn className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </button>
                  <figcaption className="p-4">
                    <p className="text-sm font-semibold text-brand-chocolate">{item.title}</p>
                    {item.caption && <p className="mt-1 text-xs leading-relaxed text-brand-rich/80">{item.caption}</p>}
                    <p className="mt-2 text-xs font-medium uppercase tracking-wider text-brand-goldmetal">{item.category}</p>
                    {item.embed_url && (
                      <a
                        href={item.embed_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-brand-goldmetal hover:underline"
                      >
                        <MonitorPlay className="h-3.5 w-3.5" aria-hidden="true" />
                        Open interactive version
                      </a>
                    )}
                  </figcaption>
                </figure>
              ))}
            </div>
          </>
        )}
      </div>

      {selectedItem && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-brand-chocolate/90 p-4"
          role="dialog"
          aria-modal="true"
          aria-label={`Enlarged view: ${selectedItem.title}`}
          onClick={() => setSelected(null)}
        >
          <div className="relative max-h-full max-w-5xl overflow-auto rounded-xl bg-brand-ivory p-3" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              onClick={() => setSelected(null)}
              className="absolute right-3 top-3 z-10 rounded-full bg-brand-chocolate p-2 text-brand-ivory hover:bg-brand-rich"
              aria-label="Close enlarged view"
            >
              <X className="h-5 w-5" />
            </button>
            {selectedItem.image_url && (
              <img src={selectedItem.image_url} alt={selectedItem.caption || selectedItem.title} className="max-h-[75vh] w-full rounded-lg object-contain" />
            )}
            <div className="p-4">
              <p className="font-serif text-lg font-semibold text-brand-chocolate">{selectedItem.title}</p>
              {selectedItem.caption && <p className="mt-1 text-sm text-brand-rich">{selectedItem.caption}</p>}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
