import { Award, ExternalLink, FileBadge } from 'lucide-react';
import { useContent } from '@/context/ContentContext';
import { useAuth } from '@/context/AuthContext';
import { Link } from 'react-router-dom';
import SectionHeading from '@/components/SectionHeading';

export default function Certifications() {
  const { certifications } = useContent();
  const { isAdmin } = useAuth();

  return (
    <div className="py-12 lg:py-16">
      <div className="container-site">
        <SectionHeading
          eyebrow="Certifications"
          title="Certifications & Credentials"
          description="Formal certifications and credentials, with verification links where available."
        />

        {certifications.length === 0 ? (
          <div className="card mx-auto max-w-2xl p-10 text-center">
            <Award className="mx-auto mb-4 h-10 w-10 text-brand-goldmetal" aria-hidden="true" />
            <p className="text-brand-rich/80">
              Certifications will appear here once added. No credentials are invented or displayed as placeholders.
            </p>
            {isAdmin && (
              <Link to="/admin" className="btn-outline mt-4 inline-flex">Add certifications in the admin dashboard</Link>
            )}
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {certifications.map((cert) => (
              <div key={cert.id} className="card card-hoverable flex flex-col p-6">
                {cert.certificate_url ? (
                  <img
                    src={cert.certificate_url}
                    alt={`Certificate: ${cert.name}`}
                    className="mb-4 aspect-[4/3] w-full rounded-md border border-brand-chocolate/10 object-cover"
                    loading="lazy"
                  />
                ) : (
                  <div className="mb-4 flex aspect-[4/3] w-full items-center justify-center rounded-md border border-dashed border-brand-goldmetal/40 bg-brand-cream/60">
                    <FileBadge className="h-10 w-10 text-brand-goldmetal" aria-hidden="true" />
                  </div>
                )}
                <h3 className="font-serif text-lg font-semibold leading-snug text-brand-chocolate">{cert.name}</h3>
                {cert.issuer && <p className="mt-1 text-sm font-medium text-brand-goldmetal">{cert.issuer}</p>}
                {cert.date_obtained && <p className="mt-0.5 text-sm text-brand-rich/80">{cert.date_obtained}</p>}
                {cert.verification_url && (
                  <a
                    href={cert.verification_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-brand-goldmetal hover:underline"
                  >
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    Verify credential
                  </a>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
