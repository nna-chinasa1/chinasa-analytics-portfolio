import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowUpRight,
  Database,
  GitMerge,
  Search,
  ShieldCheck,
  BarChart3,
  FileSpreadsheet,
  CheckCircle2,
} from 'lucide-react';

const repository =
  'https://github.com/nna-chinasa1/learner-data-integration-and-analysis';

const datasets = [
  {
    number: '01',
    title: 'Learner Demographics',
    description:
      'Learner-level demographic information used to examine the composition and characteristics of the learner population.',
  },
  {
    number: '02',
    title: 'Registration and Enrolment',
    description:
      'Registration and enrolment records used to connect learner information with programme participation.',
  },
  {
    number: '03',
    title: 'Organisation Programmes',
    description:
      'Organisation and programme information used to provide additional context for the integrated learner records.',
  },
];

const workflow = [
  {
    number: '01',
    title: 'Dataset Review',
    description:
      'Reviewed the three source datasets to understand their structure and the information available for integration.',
    icon: Database,
  },
  {
    number: '02',
    title: 'Data Integration',
    description:
      'Combined related learner, registration and programme information into an integrated dataset.',
    icon: GitMerge,
  },
  {
    number: '03',
    title: 'Data Quality Assessment',
    description:
      'Examined duplicate records, missing learner information, gender values and whitespace-related quality issues.',
    icon: ShieldCheck,
  },
  {
    number: '04',
    title: 'Exploratory and Business Analysis',
    description:
      'Reviewed the integrated records and examined application and completion information.',
    icon: Search,
  },
];

const qualityChecks = [
  {
    label: 'Total integrated records',
    value: '32,601',
    description: 'Records in the merged dataset.',
  },
  {
    label: 'Age information available',
    value: '31,915',
    description: '97.90% of records contained age information.',
  },
  {
    label: 'Missing age values',
    value: '686',
    description: '2.10% of records had missing age information.',
  },
  {
    label: 'Negative age values',
    value: '340',
    description: 'Values identified for further data-quality review.',
  },
  {
    label: 'Missing gender values',
    value: '4,093',
    description: '12.55% of the integrated records.',
  },
  {
    label: 'Blank learner names',
    value: '0',
    description: 'No blank learner names were identified.',
  },
];

const evidenceSections = [
  {
    number: '01',
    title: 'Source Data Profiling',
    description:
      'Initial examination of the source data before integration. This stage helps establish the structure and characteristics of the available records.',
    images: [
      {
        src: '/learner-project/01_source_data_profiling.jpg',
        alt: 'Source data profiling screenshot',
        caption: 'Source data profiling',
      },
    ],
  },
  {
    number: '02',
    title: 'Data Integration',
    description:
      'The integration stage brings related information from the learner, registration and organisation programme datasets together.',
    images: [
      {
        src: '/learner-project/02_data_integration.jpg',
        alt: 'Data integration screenshot',
        caption: 'Integrated learner and programme data',
      },
    ],
  },
  {
    number: '03',
    title: 'Initial Data Validation',
    description:
      'Initial validation checks were used to examine duplicate records and missing learner foreign-key information before the cleaning process.',
    images: [
      {
        src: '/learner-project/03_initial_validation_duplicate_check.jpg',
        alt: 'Initial duplicate validation screenshot',
        caption: 'Duplicate record validation',
      },
      {
        src: '/learner-project/04_initial_validation_missing_learner_fk.jpg',
        alt: 'Missing learner foreign-key validation screenshot',
        caption: 'Missing learner foreign-key validation',
      },
    ],
  },
  {
    number: '04',
    title: 'Data Cleaning',
    description:
      'The cleaning stage included gender standardisation and whitespace quality checks to improve consistency across the integrated records.',
    images: [
      {
        src: '/learner-project/05_gender_standardisation.jpg',
        alt: 'Gender standardisation screenshot',
        caption: 'Gender standardisation',
      },
      {
        src: '/learner-project/06_whitespace_quality_check.jpg',
        alt: 'Whitespace quality check screenshot',
        caption: 'Whitespace quality assessment',
      },
    ],
  },
  {
    number: '05',
    title: 'Post-Cleaning Validation',
    description:
      'After cleaning, row-count validation was carried out to review the number of records in the resulting dataset.',
    images: [
      {
        src: '/learner-project/07_post_cleaning_row_count_validation.jpg',
        alt: 'Post-cleaning row count validation screenshot',
        caption: 'Post-cleaning row-count validation',
      },
    ],
  },
  {
    number: '06',
    title: 'Exploratory Data Analysis',
    description:
      'The integrated dataset was examined to review gender completeness and understand the availability of demographic information.',
    images: [
      {
        src: '/learner-project/08_integrated_eda_gender_completeness.jpg',
        alt: 'Integrated exploratory data analysis showing gender completeness',
        caption: 'Gender completeness analysis',
      },
    ],
  },
  {
    number: '07',
    title: 'Business Analysis',
    description:
      'The final analysis examined application and completion information to explore learner progression and recorded completion outcomes.',
    images: [
      {
        src: '/learner-project/09_business_analysis_application_vs_completion.jpg',
        alt: 'Business analysis comparing applications and completions',
        caption: 'Application versus completion analysis',
      },
    ],
  },
];

const businessResults = [
  {
    application_status: 'Accepted',
    completion_status: 'In Progress',
    enrollment_count: 811,
    percentage: '40.01%',
  },
  {
    application_status: 'Accepted',
    completion_status: 'Completed',
    enrollment_count: 802,
    percentage: '39.57%',
  },
  {
    application_status: 'Accepted',
    completion_status: 'Dropped Out',
    enrollment_count: 414,
    percentage: '20.42%',
  },
  {
    application_status: 'Applied',
    completion_status: 'N/A',
    enrollment_count: 1023,
    percentage: '100.00%',
  },
  {
    application_status: 'Completed',
    completion_status: 'N/A',
    enrollment_count: 1023,
    percentage: '100.00%',
  },
  {
    application_status: 'Enrolled',
    completion_status: 'Completed',
    enrollment_count: 958,
    percentage: '41.53%',
  },
  {
    application_status: 'Enrolled',
    completion_status: 'In Progress',
    enrollment_count: 820,
    percentage: '48.17%',
  },
  {
    application_status: 'Enrolled',
    completion_status: 'Dropped Out',
    enrollment_count: 276,
    percentage: '10.30%',
  },
  {
    application_status: 'Pending',
    completion_status: 'N/A',
    enrollment_count: 994,
    percentage: '100.00%',
  },
  {
    application_status: 'Rejected',
    completion_status: 'N/A',
    enrollment_count: 977,
    percentage: '100.00%',
  },
  {
    application_status: 'Withdrawn',
    completion_status: 'N/A',
    enrollment_count: 996,
    percentage: '100.00%',
  },
];

function EvidenceSection({
  section,
}: {
  section: (typeof evidenceSections)[number];
}) {
  return (
    <section className="border-b border-brand-chocolate/10 py-14 last:border-b-0">
      <div className="mb-8">
        <p className="text-sm font-semibold uppercase tracking-widest text-brand-goldmetal">
          Stage {section.number}
        </p>

        <h3 className="mt-3 text-2xl font-semibold">
          {section.title}
        </h3>

        <p className="mt-4 max-w-3xl leading-8 text-brand-chocolate/70">
          {section.description}
        </p>
      </div>

      <div
        className={`grid gap-7 ${
          section.images.length > 1 ? 'md:grid-cols-2' : 'grid-cols-1'
        }`}
      >
        {section.images.map((image) => (
          <figure
            key={image.src}
            className="overflow-hidden rounded-2xl border border-brand-chocolate/10 bg-white p-3 shadow-sm"
          >
            <a href={image.src} target="_blank" rel="noopener noreferrer">
              <img
                src={image.src}
                alt={image.alt}
                loading="lazy"
                className="h-auto w-full rounded-xl object-contain"
              />
            </a>

            <figcaption className="px-3 py-4 text-sm font-medium text-brand-chocolate/75">
              {image.caption}
            </figcaption>
          </figure>
        ))}
      </div>

      {section.number === '07' && (
        <div className="mt-10">
          <h4 className="text-xl font-semibold">
            Application and Completion Status Distribution
          </h4>

          <p className="mt-4 max-w-3xl leading-8 text-brand-chocolate/70">
            The SQL analysis grouped distinct enrollment records by
            application status and completion status. The percentages
            show the distribution of completion statuses within each
            application-status group.
          </p>

          <div className="mt-7 overflow-x-auto rounded-2xl border border-brand-chocolate/10 bg-white">
            <table className="w-full min-w-[600px] text-left text-sm">
              <thead className="bg-brand-chocolate text-brand-ivory">
                <tr>
                  <th className="px-5 py-4 font-semibold">
                    Application Status
                  </th>
                  <th className="px-5 py-4 font-semibold">
                    Completion Status
                  </th>
                  <th className="px-5 py-4 font-semibold">
                    Enrollments
                  </th>
                  <th className="px-5 py-4 font-semibold">
                    Percentage
                  </th>
                </tr>
              </thead>

              <tbody>
                {businessResults.map((result) => (
                  <tr
                    key={`${result.application_status}-${result.completion_status}`}
                    className="border-t border-brand-chocolate/10"
                  >
                    <td className="px-5 py-4 font-medium">
                      {result.application_status}
                    </td>
                    <td className="px-5 py-4">
                      {result.completion_status}
                    </td>
                    <td className="px-5 py-4">
                      {result.enrollment_count.toLocaleString()}
                    </td>
                    <td className="px-5 py-4">
                      {result.percentage}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <article className="rounded-2xl bg-white p-7 shadow-sm">
              <p className="text-sm font-semibold uppercase tracking-wider text-brand-goldmetal">
                Accepted Status Records
              </p>

              <p className="mt-4 text-3xl font-semibold">2,027</p>

              <p className="mt-3 leading-7 text-brand-chocolate/65">
                39.57% were completed, 40.01% remained in progress,
                and 20.42% were recorded as dropped out.
              </p>
            </article>

            <article className="rounded-2xl bg-white p-7 shadow-sm">
              <p className="text-sm font-semibold uppercase tracking-wider text-brand-goldmetal">
                Enrolled Status Records
              </p>

              <p className="mt-4 text-3xl font-semibold">2,054</p>

              <p className="mt-3 leading-7 text-brand-chocolate/65">
                41.53% were completed, 48.17% remained in progress,
                and 10.30% were recorded as dropped out.
              </p>
            </article>
          </div>

          <div className="mt-8 rounded-2xl border border-brand-chocolate/10 p-7">
            <h4 className="text-lg font-semibold">
              Business Interpretation
            </h4>

            <p className="mt-4 leading-8 text-brand-chocolate/70">
              The enrolled group recorded a higher completion share
              and a lower dropout share than the accepted group.
              These distributions provide insight into recorded
              learner progression and attrition across the two
              application-status categories.
            </p>
          </div>
        </div>
      )}
    </section>
  );
}

export default function LearnerProjectPage() {
  return (
    <main className="min-h-screen bg-brand-ivory text-brand-chocolate">
      <header className="border-b border-brand-chocolate/10 px-6 py-5">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-medium"
          >
            <ArrowLeft size={16} />
            Back to portfolio
          </Link>

          <a
            href={repository}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-brand-chocolate px-5 py-3 text-sm text-brand-ivory"
          >
            GitHub repository
            <ArrowUpRight size={16} />
          </a>
        </div>
      </header>

      {/* Project introduction */}
      <section className="bg-brand-chocolate px-6 py-24 text-brand-ivory">
        <div className="mx-auto max-w-7xl">
          <p className="mb-5 text-sm uppercase tracking-widest text-brand-goldmetal">
            SQL · Data Integration · Data Quality · Exploratory Analysis
          </p>

          <h1 className="max-w-4xl text-4xl font-semibold leading-tight md:text-6xl">
            Learner Data Integration, Quality Review & Business Analysis
          </h1>

          <p className="mt-7 max-w-3xl text-base leading-8 text-brand-ivory/75">
            An analytical project involving the integration and examination
            of learner demographics, registration and enrolment records,
            and organisation programme information.
          </p>

          <div className="mt-10 flex flex-wrap gap-3">
            <span className="rounded-full border border-brand-ivory/20 px-4 py-2 text-sm">
              32,601 Records
            </span>
            <span className="rounded-full border border-brand-ivory/20 px-4 py-2 text-sm">
              3 Datasets
            </span>
            <span className="rounded-full border border-brand-ivory/20 px-4 py-2 text-sm">
              Data Quality Review
            </span>
          </div>
        </div>
      </section>

      {/* Project overview */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-12 md:grid-cols-2">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-brand-goldmetal">
              About the project
            </p>

            <h2 className="text-3xl font-semibold">Project Overview</h2>

            <p className="mt-6 leading-8 text-brand-chocolate/70">
              This project focused on bringing together three related
              datasets to create a more connected view of learner
              demographics, registration and enrolment information, and
              organisation programmes.
            </p>

            <p className="mt-5 leading-8 text-brand-chocolate/70">
              Beyond combining the datasets, the work involved examining
              the quality and completeness of the resulting records.
              This included reviewing missing information, identifying
              questionable age values and checking the consistency of
              learner names.
            </p>
          </div>

          <div className="rounded-2xl bg-white p-8 shadow-sm">
            <h3 className="text-xl font-semibold">Project at a glance</h3>

            <div className="mt-7 space-y-6">
              <div>
                <p className="text-sm text-brand-chocolate/50">
                  Project focus
                </p>
                <p className="mt-1 font-medium">
                  Learner Data Integration and Analysis
                </p>
              </div>

              <div>
                <p className="text-sm text-brand-chocolate/50">
                  Dataset size
                </p>
                <p className="mt-1 font-medium">32,601 records</p>
              </div>

              <div>
                <p className="text-sm text-brand-chocolate/50">
                  Data sources
                </p>
                <p className="mt-1 font-medium">Three related datasets</p>
              </div>

              <div>
                <p className="text-sm text-brand-chocolate/50">
                  Main areas of work
                </p>
                <p className="mt-1 font-medium">
                  Integration, quality assessment and exploratory analysis
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Project objectives */}
      <section className="bg-white px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-brand-goldmetal">
            Project direction
          </p>

          <h2 className="text-3xl font-semibold">Project Objectives</h2>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              'Integrate learner, registration and organisation programme information.',
              'Assess the completeness and consistency of the combined records.',
              'Examine the integrated dataset to identify patterns and areas requiring further review.',
            ].map((objective, index) => (
              <div
                key={objective}
                className="rounded-2xl border border-brand-chocolate/10 p-7"
              >
                <span className="text-sm font-semibold text-brand-goldmetal">
                  0{index + 1}
                </span>
                <p className="mt-5 leading-7">{objective}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dataset description */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-brand-goldmetal">
          Data sources
        </p>

        <h2 className="text-3xl font-semibold">The Three Datasets</h2>

        <p className="mt-5 max-w-3xl leading-8 text-brand-chocolate/70">
          The analysis brought together three datasets containing related
          information about learners, their registration and enrolment,
          and the organisations and programmes associated with them.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {datasets.map((dataset) => (
            <article
              key={dataset.number}
              className="rounded-2xl bg-white p-8 shadow-sm"
            >
              <span className="text-sm font-semibold text-brand-goldmetal">
                DATASET {dataset.number}
              </span>

              <h3 className="mt-5 text-xl font-semibold">
                {dataset.title}
              </h3>

              <p className="mt-4 leading-7 text-brand-chocolate/65">
                {dataset.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Workflow */}
      <section className="bg-brand-chocolate px-6 py-20 text-brand-ivory">
        <div className="mx-auto max-w-7xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-brand-goldmetal">
            Methodology
          </p>

          <h2 className="text-3xl font-semibold">Project Workflow</h2>

          <p className="mt-5 max-w-3xl leading-8 text-brand-ivory/65">
            The work followed a sequence of dataset review, integration,
            data-quality assessment and exploratory analysis.
          </p>

          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {workflow.map((step) => {
              const Icon = step.icon;

              return (
                <article
                  key={step.number}
                  className="rounded-2xl border border-brand-ivory/15 p-8"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-brand-goldmetal">
                      STEP {step.number}
                    </span>
                    <Icon size={24} className="text-brand-goldmetal" />
                  </div>

                  <h3 className="mt-6 text-xl font-semibold">
                    {step.title}
                  </h3>

                  <p className="mt-4 leading-7 text-brand-ivory/65">
                    {step.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Data quality findings */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-brand-goldmetal">
          Data quality assessment
        </p>

        <h2 className="text-3xl font-semibold">
          Data Quality Findings
        </h2>

        <p className="mt-5 max-w-3xl leading-8 text-brand-chocolate/70">
          The integrated dataset contained 32,601 records. The quality
          assessment examined age completeness, invalid age entries,
          missing gender information and learner-name completeness.
        </p>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {qualityChecks.map((item) => (
            <article
              key={item.label}
              className="rounded-2xl bg-white p-7 shadow-sm"
            >
              <p className="text-sm text-brand-chocolate/55">
                {item.label}
              </p>

              <p className="mt-3 text-3xl font-semibold">
                {item.value}
              </p>

              <p className="mt-3 text-sm leading-6 text-brand-chocolate/60">
                {item.description}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-8 rounded-2xl border border-brand-chocolate/10 p-7">
          <h3 className="flex items-center gap-3 text-lg font-semibold">
            <ShieldCheck size={21} />
            Additional age review
          </h3>

          <p className="mt-4 leading-7 text-brand-chocolate/70">
            The age field had a minimum recorded value of -4 and a maximum
            of 35, with an average of 22.31. The 340 negative age values
            were identified as requiring further investigation rather
            than being treated as valid learner ages.
          </p>
        </div>
      </section>

      {/* Screenshot evidence gallery */}
      <section className="bg-white px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-brand-goldmetal">
            Project evidence
          </p>

          <h2 className="text-3xl font-semibold">
            Analysis and Documentation
          </h2>

          <p className="mt-5 max-w-3xl leading-8 text-brand-chocolate/70">
            The following screenshots document the different stages of
            the project, from initial source-data profiling through
            integration, validation, cleaning and analysis.
          </p>

          <div className="mt-8">
            {evidenceSections.map((section) => (
              <EvidenceSection
                key={section.number}
                section={section}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Tools */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-brand-goldmetal">
          Technical approach
        </p>

        <h2 className="text-3xl font-semibold">
          Tools and Technologies
        </h2>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-brand-chocolate/10 p-7">
            <Database size={28} />
            <h3 className="mt-5 text-xl font-semibold">SQL</h3>
            <p className="mt-3 leading-7 text-brand-chocolate/65">
              Used for working with structured data and supporting
              the analytical process.
            </p>
          </div>

          <div className="rounded-2xl border border-brand-chocolate/10 p-7">
            <FileSpreadsheet size={28} />
            <h3 className="mt-5 text-xl font-semibold">
              Data Integration
            </h3>
            <p className="mt-3 leading-7 text-brand-chocolate/65">
              Used to bring related learner and programme information
              together for review.
            </p>
          </div>

          <div className="rounded-2xl border border-brand-chocolate/10 p-7">
            <BarChart3 size={28} />
            <h3 className="mt-5 text-xl font-semibold">
              Exploratory Analysis
            </h3>
            <p className="mt-3 leading-7 text-brand-chocolate/65">
              Used to examine the integrated records and assess
              patterns and data-quality conditions.
            </p>
          </div>
        </div>
      </section>

      {/* Key observations */}
      <section className="bg-white px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-brand-goldmetal">
            Project observations
          </p>

          <h2 className="text-3xl font-semibold">Key Observations</h2>

          <div className="mt-10 space-y-5">
            {[
              'The integrated dataset contained 32,601 records from three related datasets.',
              'Age information was available for 97.90% of the integrated records.',
              'The age field contained 340 negative values that required further review.',
              'Gender information was missing from 4,093 records.',
              'No blank learner names were identified across the integrated records.',
              'Among accepted enrollment records, 39.57% were marked Completed and 20.42% were marked Dropped Out.',
              'Among enrolled records, 41.53% were marked Completed and 10.30% were marked Dropped Out.',
            ].map((observation) => (
              <div key={observation} className="flex gap-4">
                <CheckCircle2
                  size={21}
                  className="mt-1 shrink-0 text-brand-goldmetal"
                />
                <p className="leading-7 text-brand-chocolate/75">
                  {observation}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Repository */}
      <section className="bg-brand-chocolate px-6 py-20 text-brand-ivory">
        <div className="mx-auto max-w-4xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-brand-goldmetal">
            Project repository
          </p>

          <h2 className="text-3xl font-semibold">
            Explore the Project on GitHub
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-8 text-brand-ivory/65">
            Explore the project repository for the available analysis
            files, queries and supporting project materials.
          </p>

          <a
            href={repository}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-3 rounded-full bg-brand-goldmetal px-7 py-4 font-medium text-brand-chocolate"
          >
            View GitHub Repository
            <ArrowUpRight size={18} />
          </a>
        </div>
      </section>

      <footer className="border-t border-brand-chocolate/10 px-6 py-8 text-center text-sm text-brand-chocolate/60">
        Learner Data Integration, Quality Review & Business Analysis
      </footer>
    </main>
  );
}