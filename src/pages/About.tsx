import { Link } from 'react-router-dom';
import { Compass, Wrench, Target, ListChecks } from 'lucide-react';
import { useContent } from '@/context/ContentContext';
import PlaceholderImage from '@/components/PlaceholderImage';
import SectionHeading from '@/components/SectionHeading';
import { splitLines } from '@/lib/helpers';

export default function About() {
  const { settings } = useContent();

  const bio = settings?.about_bio?.trim()
    ? settings.about_bio.trim().split(/\n{2,}|\n/).filter(Boolean)
    : [];
  const interests = splitLines(settings?.about_interests);
  const career = settings?.about_career?.trim();

  return (
    <div className="py-12 lg:py-16">
      <div className="container-site">
        <SectionHeading eyebrow="About Me" title="Professional Profile" align="left" />

        <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <div className="overflow-hidden rounded-2xl border border-brand-goldmetal/30 shadow-card">
              {/* About Me Professional Photograph */}
              <PlaceholderImage
                path={settings?.about_image_path ?? ''}
                alt={`Professional photograph of ${settings?.hero_title ?? 'Nna Chinasa Promise'}`}
                internalLabel="About Me Professional Photograph"
                className="aspect-[4/5] w-full"
              />
            </div>
          </div>

          <div className="prose-portfolio text-brand-rich">
            <h3 className="font-serif text-2xl font-semibold text-brand-chocolate">{settings?.hero_title}</h3>
            <p className="!mb-6 font-serif text-lg text-brand-goldmetal">{settings?.hero_subtitle}</p>

            {bio.length > 0 ? (
              bio.map((para, i) => <p key={i}>{para}</p>)
            ) : (
              <p className="rounded-md border border-dashed border-brand-goldmetal/50 bg-brand-cream/60 p-4 italic">
                Professional biography to be added. This text is editable through the admin dashboard without touching
                website code.
              </p>
            )}

            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              <div className="card p-6">
                <div className="mb-3 flex items-center gap-2">
                  <ListChecks className="h-5 w-5 text-brand-goldmetal" aria-hidden="true" />
                  <h4 className="font-serif text-lg font-semibold text-brand-chocolate">Analytical Interests</h4>
                </div>
                {interests.length > 0 ? (
                  <ul className="space-y-1.5 text-sm">
                    {interests.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-gold" aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-sm italic text-brand-rich/60">Interests to be added in the admin dashboard.</p>
                )}
              </div>

              <div className="card p-6">
                <div className="mb-3 flex items-center gap-2">
                  <Compass className="h-5 w-5 text-brand-goldmetal" aria-hidden="true" />
                  <h4 className="font-serif text-lg font-semibold text-brand-chocolate">Career Direction</h4>
                </div>
                {career ? (
                  <p className="text-sm leading-relaxed">{career}</p>
                ) : (
                  <p className="text-sm italic text-brand-rich/60">Career direction to be added in the admin dashboard.</p>
                )}
              </div>
            </div>

            <div className="card mt-6 border-brand-goldmetal/30 bg-brand-cream/50 p-6">
              <div className="mb-3 flex items-center gap-2">
                <Wrench className="h-5 w-5 text-brand-goldmetal" aria-hidden="true" />
                <h4 className="font-serif text-lg font-semibold text-brand-chocolate">Technical Capabilities</h4>
              </div>
              <p className="text-sm leading-relaxed">
                Analytical work spans data preparation in Excel and Power Query, SQL-based analysis in PostgreSQL and
                MySQL, dashboard development in Power BI and Looker Studio, statistical analysis with SPSS, and ESG and
                environmental indicator assessment. The{' '}
                <Link to="/skills" className="font-semibold text-brand-goldmetal underline underline-offset-2">Skills &amp; Technologies</Link>{' '}
                page sets out the full toolkit.
              </p>
            </div>

            <div className="mt-6 card border-brand-goldmetal/30 bg-brand-cream/50 p-6">
              <div className="mb-3 flex items-center gap-2">
                <Target className="h-5 w-5 text-brand-goldmetal" aria-hidden="true" />
                <h4 className="font-serif text-lg font-semibold text-brand-chocolate">Approach</h4>
              </div>
              <p className="text-sm leading-relaxed">
                Evidence-based and quality-first: every analysis starts with clearly framed questions, documented data
                preparation, and validated inputs before conclusions are drawn. The{' '}
                <Link to="/workflow" className="font-semibold text-brand-goldmetal underline underline-offset-2">Analytical Workflow</Link>{' '}
                page describes the full process.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
