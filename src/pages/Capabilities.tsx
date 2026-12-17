import SectionHeading from '@/components/SectionHeading';
import { BarChart3, Leaf, Building2, ShieldCheck, Database } from 'lucide-react';

const CATEGORIES = [
  {
    icon: BarChart3,
    title: 'Data Analytics',
    items: [
      'Data collection and preparation',
      'Data cleaning and transformation',
      'Exploratory data analysis',
      'SQL-based analysis',
      'Data validation',
      'Statistical analysis',
      'Interpretation and reporting',
    ],
  },
  {
    icon: Building2,
    title: 'Business Intelligence',
    items: [
      'Dashboard development',
      'KPI monitoring',
      'Business performance analysis',
      'Data visualization',
      'Analytical reporting',
    ],
  },
  {
    icon: Leaf,
    title: 'Environmental Analytics',
    items: [
      'Environmental data analysis',
      'Environmental monitoring data',
      'Pollution and incident analysis',
      'Environmental risk assessment',
      'Environmental reporting',
      'Environmental performance assessment',
    ],
  },
  {
    icon: ShieldCheck,
    title: 'ESG Analysis',
    items: [
      'Environmental, Social and Governance data analysis',
      'ESG data collection and assessment',
      'ESG metrics and indicator analysis',
      'Sustainability performance reporting',
      'Environmental and social risk assessment',
      'ESG data quality and validation',
      'Governance-related data analysis',
      'Data-driven sustainability reporting',
    ],
  },
  {
    icon: Database,
    title: 'Data Quality',
    items: [
      'Data consistency checks',
      'Missing-value assessment',
      'Duplicate identification',
      'Data validation',
      'Data integrity checks',
      'Documentation of data preparation processes',
    ],
  },
];

export default function Capabilities() {
  return (
    <div className="py-12 lg:py-16">
      <div className="container-site">
        <SectionHeading
          eyebrow="Professional Capabilities"
          title="What I Bring to Analytical Work"
          description="Capabilities organised into five practice areas, from data preparation through to ESG and sustainability reporting."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {CATEGORIES.map((cat, idx) => {
            const Icon = cat.icon;
            return (
              <div key={cat.title} className={`card card-hoverable p-8 ${idx === 3 ? 'md:col-span-2' : ''}`}>
                <div className="mb-4 flex items-center gap-3">
                  <span className="rounded-md bg-brand-cream p-2.5">
                    <Icon className="h-6 w-6 text-brand-goldmetal" aria-hidden="true" />
                  </span>
                  <h3 className="font-serif text-xl font-semibold text-brand-chocolate">{cat.title}</h3>
                </div>
                <ul className={`grid gap-x-6 gap-y-2 text-sm text-brand-rich ${idx === 3 ? 'sm:grid-cols-2' : ''}`}>
                  {cat.items.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-gold" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
