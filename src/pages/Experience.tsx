import { Briefcase, FileText } from 'lucide-react';
import { useContent } from '@/context/ContentContext';
import { useAuth } from '@/context/AuthContext';
import { Link } from 'react-router-dom';
import SectionHeading from '@/components/SectionHeading';
import { splitLines } from '@/lib/helpers';

export default function Experience() {
  const { experience } = useContent();
  const { isAdmin } = useAuth();

  return (
    <div className="py-12 lg:py-16">
      <div className="container-site">
        <SectionHeading
          eyebrow="Experience"
          title="Professional Experience"
          description="Employment, internships, analytical assignments, research experience and relevant professional projects."
        />

        {experience.length === 0 ? (
          <div className="card mx-auto max-w-2xl p-10 text-center">
            <Briefcase className="mx-auto mb-4 h-10 w-10 text-brand-goldmetal" aria-hidden="true" />
            <p className="text-brand-rich/80">
              Experience entries will appear here once added. No employment details are invented or displayed as
              placeholders.
            </p>
            {isAdmin && (
              <Link to="/admin" className="btn-outline mt-4 inline-flex">Add experience in the admin dashboard</Link>
            )}
          </div>
        ) : (
          <ol className="relative mx-auto max-w-3xl">
            <div className="absolute bottom-4 left-1.5 top-2 w-px bg-brand-goldmetal/40" aria-hidden="true" />
            {experience.map((entry) => (
              <li key={entry.id} className="relative mb-8 pl-8 last:mb-0">
                <span className="absolute left-0 top-2 h-3.5 w-3.5 rounded-full border-2 border-brand-goldmetal bg-brand-ivory" aria-hidden="true" />
                <div className="card card-hoverable p-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-serif text-lg font-semibold text-brand-chocolate">{entry.role}</h3>
                    {entry.duration && (
                      <span className="rounded-full bg-brand-cream px-3 py-1 text-xs font-medium text-brand-rich">{entry.duration}</span>
                    )}
                  </div>
                  <p className="mt-1 text-sm font-medium text-brand-goldmetal">
                    {entry.organisation}
                    <span className="font-normal text-brand-rich/70"> — {entry.engagement_type}</span>
                  </p>
                  {entry.description && <p className="mt-3 text-sm leading-relaxed text-brand-rich">{entry.description}</p>}
                  {splitLines(entry.contributions).length > 0 && (
                    <div className="mt-3">
                      <p className="text-xs font-semibold uppercase tracking-wider text-brand-rich/70">Contributions</p>
                      <ul className="mt-1.5 space-y-1 text-sm text-brand-rich">
                        {splitLines(entry.contributions).map((c, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-gold" aria-hidden="true" />
                            {c}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {entry.tools && (
                    <p className="mt-3 text-sm text-brand-rich/80">
                      <span className="font-semibold">Tools: </span>
                      {entry.tools}
                    </p>
                  )}
                  {entry.documentation_url && (
                    <a
                      href={entry.documentation_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-brand-goldmetal hover:underline"
                    >
                      <FileText className="h-4 w-4" aria-hidden="true" />
                      Supporting documentation
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ol>
        )}
      </div>
    </div>
  );
}
