import SectionHeading from '@/components/SectionHeading';

const STAGES = [
  {
    title: 'Problem Identification',
    description: 'Clarify the question being asked, the decisions the analysis should support, and the measures of success before any data work begins.',
  },
  {
    title: 'Data Collection',
    description: 'Identify and gather relevant datasets from the right sources, with attention to how the data was produced and what it represents.',
  },
  {
    title: 'Data Cleaning and Preparation',
    description: 'Transform raw data into an analysable form: resolving inconsistencies, handling missing values, and structuring tables for analysis.',
  },
  {
    title: 'Data Quality Assessment',
    description: 'Check completeness, consistency, duplicates and integrity so conclusions rest on validated inputs rather than unexamined data.',
  },
  {
    title: 'Exploratory Data Analysis',
    description: 'Profile distributions, relationships and anomalies to understand the shape of the data and generate grounded hypotheses.',
  },
  {
    title: 'SQL-Based Analysis',
    description: 'Query, join and aggregate data in SQL to answer structured questions and build reproducible analytical datasets.',
  },
  {
    title: 'Statistical Analysis',
    description: 'Apply appropriate statistical methods to test relationships and quantify confidence in the results.',
  },
  {
    title: 'Environmental and ESG Indicator Assessment',
    description: 'Where relevant, assess environmental and ESG indicators against recognised frameworks and performance expectations.',
  },
  {
    title: 'Data Visualization',
    description: 'Design charts and dashboards that make findings legible to the intended audience without distorting the underlying data.',
  },
  {
    title: 'Interpretation of Results',
    description: 'Read results in context, distinguishing what the data shows from what it suggests, and noting limitations honestly.',
  },
  {
    title: 'Reporting and Recommendations',
    description: 'Communicate findings and recommendations clearly, with the evidence and assumptions behind each conclusion made explicit.',
  },
];

export default function Workflow() {
  return (
    <div className="py-12 lg:py-16">
      <div className="container-site">
        <SectionHeading
          eyebrow="Analytical Workflow"
          title="How I Approach Data Analysis"
          description="A structured, quality-first process from problem framing through to reporting. Later stages apply where relevant to the project."
        />

        <ol className="relative mx-auto max-w-3xl">
          <div className="absolute bottom-4 left-5 top-4 w-px bg-brand-goldmetal/40 sm:left-6" aria-hidden="true" />
          {STAGES.map((stage, idx) => (
            <li key={stage.title} className="relative mb-6 flex gap-5 last:mb-0">
              <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-brand-goldmetal bg-brand-ivory font-serif text-sm font-bold text-brand-goldmetal sm:h-12 sm:w-12">
                {String(idx + 1).padStart(2, '0')}
              </div>
              <div className="card card-hoverable flex-1 p-5">
                <h3 className="text-base font-semibold text-brand-chocolate">{stage.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-brand-rich/90">{stage.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
