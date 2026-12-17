import SectionHeading from '@/components/SectionHeading';
import { FileSpreadsheet, PieChart, Sigma, Bot } from 'lucide-react';

const SKILL_GROUPS = [
  {
    icon: FileSpreadsheet,
    title: 'Data Preparation and Analysis',
    skills: ['Microsoft Excel', 'Power Query', 'SQL', 'PostgreSQL', 'MySQL'],
  },
  {
    icon: PieChart,
    title: 'Business Intelligence and Visualization',
    skills: ['Power BI', 'DAX', 'Dashboard Development', 'Data Visualization', 'Looker Studio'],
  },
  {
    icon: Sigma,
    title: 'Statistical Analysis and Research',
    skills: [
      'SPSS',
      'Exploratory Data Analysis',
      'Statistical Analysis',
      'Data Interpretation',
      'ESG Data Analysis',
      'ESG Metrics and Indicators',
      'Sustainability Reporting',
      'Environmental Performance Analysis',
    ],
  },
  {
    icon: Bot,
    title: 'AI-Assisted Research and Productivity',
    skills: ['ChatGPT', 'Claude', 'Gemini', 'Other relevant AI models and tools'],
  },
];

export default function Skills() {
  return (
    <div className="py-12 lg:py-16">
      <div className="container-site">
        <SectionHeading
          eyebrow="Skills & Technologies"
          title="Analytical Toolkit"
          description="Technologies and methods used across analytical work, organised by purpose. Proficiency is demonstrated through the projects on this site rather than percentage ratings."
        />

        <div className="grid gap-6 sm:grid-cols-2">
          {SKILL_GROUPS.map((group) => {
            const Icon = group.icon;
            return (
              <div key={group.title} className="card card-hoverable p-8">
                <div className="mb-5 flex items-center gap-3">
                  <span className="rounded-md bg-brand-cream p-2.5">
                    <Icon className="h-6 w-6 text-brand-goldmetal" aria-hidden="true" />
                  </span>
                  <h3 className="font-serif text-lg font-semibold text-brand-chocolate">{group.title}</h3>
                </div>
                <ul className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-full border border-brand-goldmetal/30 bg-brand-cream/70 px-3.5 py-1.5 text-sm font-medium text-brand-chocolate"
                    >
                      {skill}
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
