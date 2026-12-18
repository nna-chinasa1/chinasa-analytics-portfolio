import { useState } from 'react';
import {
  ArrowRight,
  ArrowUp,
  BarChart3,
  Database,
  Github,
  Linkedin,
  Menu,
  X,
  Leaf,
  LineChart,
  Search,
  Activity,
} from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import LearnerProjectPage from './pages/LearnerProjectPage';

const navigation = [
  { label: 'Home', href: '#home' },
  { label: 'About Me', href: '#about' },
  { label: 'Capabilities', href: '#capabilities' },
  { label: 'Projects', href: '#projects' },
  { label: 'Workflow', href: '#workflow' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Insights', href: '#insights' },
  { label: 'Contact', href: '#contact' },
];

const capabilities = [
  {
    icon: BarChart3,
    title: 'Data Analytics',
    description:
      'Preparing, exploring and analysing datasets to identify patterns, relationships and useful findings that support informed decisions.',
  },
  {
    icon: LineChart,
    title: 'Business Intelligence',
    description:
      'Developing analytical reports, dashboards and visualisations that make business performance and operational information easier to understand.',
  },
  {
    icon: Leaf,
    title: 'Environmental Analytics',
    description:
      'Applying data analysis to environmental challenges, including pollution, oil spills, environmental monitoring and resource management.',
  },
  {
    icon: Activity,
    title: 'ESG Analysis',
    description:
      'Working with environmental, social and governance indicators to examine sustainability performance and environmental responsibilities.',
  },
  {
    icon: Search,
    title: 'Data Quality',
    description:
      'Cleaning, validating and auditing datasets to identify inconsistencies, improve reliability and establish confidence in analytical outputs.',
  },
];

const workflow = [
  {
    number: '01',
    title: 'Problem Definition',
    description:
      'Establishing the research question, analytical objectives and information required to address the problem.',
  },
  {
    number: '02',
    title: 'Data Collection',
    description:
      'Identifying relevant data sources and examining the structure, completeness and suitability of available datasets.',
  },
  {
    number: '03',
    title: 'Data Preparation',
    description:
      'Cleaning, transforming, standardising and validating information before analysis.',
  },
  {
    number: '04',
    title: 'Data Analysis',
    description:
      'Using SQL queries, exploratory analysis and appropriate statistical methods to investigate the data.',
  },
  {
    number: '05',
    title: 'Visualisation',
    description:
      'Presenting analytical findings through dashboards, charts and structured reports.',
  },
  {
    number: '06',
    title: 'Documentation',
    description:
      'Recording methodology, assumptions, limitations and findings for transparency and future reference.',
  },
];

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="mb-12 max-w-2xl">
      <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-brand-goldmetal">
        {eyebrow}
      </p>

      <h2 className="font-serif text-3xl font-semibold leading-tight text-brand-chocolate sm:text-4xl">
        {title}
      </h2>

      {description && (
        <p className="mt-4 leading-7 text-brand-chocolate/65">
          {description}
        </p>
      )}
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [hasEntered, setHasEntered] = useState(false);

  // PROJECT DETAILS ROUTE
  const location = useLocation();

  if (location.pathname === '/projects/learner-data-integration') {
    return <LearnerProjectPage />;
  }

  // WELCOME SCREEN
  if (!hasEntered) {
    return (
      <section className="relative flex min-h-screen items-center overflow-hidden bg-[#3B2418] px-5 py-12 text-[#FAF7F0] sm:px-6 sm:py-16">
        <div
          className="pointer-events-none absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              'radial-gradient(#D4AF6A 1px, transparent 1px)',
            backgroundSize: '30px 30px',
          }}
        />

        <div className="relative mx-auto grid w-full max-w-6xl items-center gap-10 lg:grid-cols-2 lg:gap-14">
          {/* WELCOME TEXT */}
          <div className="text-center lg:text-left">
            <p className="mb-6 text-xs font-semibold uppercase tracking-[0.35em] text-[#D4AF6A]">
              Welcome to
            </p>

            <h1 className="font-serif text-4xl font-bold leading-tight sm:text-6xl lg:text-7xl">
              Chinasa's
              <span className="mt-2 block text-[#D4AF6A]">
                Portfolio.
              </span>
            </h1>

            <div className="mx-auto my-8 h-px w-24 bg-[#D4AF6A] lg:mx-0" />

            <h2 className="text-base font-medium leading-7 text-[#E8D5A3] sm:text-lg">
              Data Analyst | Environmental, ESG & Business Intelligence
            </h2>

            <p className="mx-auto mt-6 max-w-lg text-sm leading-8 text-[#FAF7F0]/70 lg:mx-0">
              Explore my professional background, analytical capabilities,
              technical skills, experience and approach to working with data.
            </p>

            <button
              onClick={() => setHasEntered(true)}
              className="mt-10 inline-flex items-center gap-3 bg-[#D4AF6A] px-8 py-4 text-sm font-bold text-[#3B2418] transition duration-300 hover:bg-[#E8D5A3] hover:shadow-lg"
            >
              Explore My Portfolio
              <ArrowRight size={18} />
            </button>

            <p className="mt-8 text-[10px] uppercase tracking-[0.2em] text-[#FAF7F0]/40">
              Data · Environment · Insight
            </p>
          </div>

          {/* WELCOME PROFESSIONAL PHOTO */}
          <div className="mx-auto w-full max-w-sm">
            <div className="border border-[#D4AF6A]/40 bg-[#5A3825] p-3 shadow-2xl">
              <img
                src="/images/chinasa-profile.jpeg"
                alt="Nna Chinasa Promise professional portrait"
                className="aspect-[4/5] w-full border border-[#D4AF6A]/50 object-cover object-center"
              />

              <p className="mt-4 text-center text-xs uppercase tracking-[0.2em] text-[#E8D5A3]">
                Nna Chinasa Promise
              </p>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <div className="min-h-screen bg-brand-ivory text-brand-chocolate">
      {/* NAVIGATION */}
      <header className="sticky top-0 z-50 border-b border-brand-chocolate/10 bg-brand-ivory/95 backdrop-blur">
        <div className="container-site flex h-20 items-center justify-between">
          <a href="#home" className="flex flex-col">
            <span className="font-serif text-xl font-bold tracking-tight">
              NCP<span className="text-brand-goldmetal">.</span>
            </span>

            <span className="text-[9px] uppercase tracking-[0.2em] text-brand-chocolate/55">
              Data & Environmental Intelligence
            </span>
          </a>

          <nav className="hidden items-center gap-5 lg:flex">
            {navigation.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-xs font-medium text-brand-chocolate/70 transition hover:text-brand-goldmetal"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <a
            href="#contact"
            className="btn-primary hidden !px-5 !py-3 lg:inline-flex"
          >
            Let's Connect <ArrowRight size={15} />
          </a>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="rounded-md p-2 lg:hidden"
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>

        {menuOpen && (
          <nav className="border-t border-brand-chocolate/10 bg-brand-ivory px-6 py-5 lg:hidden">
            {navigation.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="block border-b border-brand-chocolate/10 py-3 text-sm"
              >
                {item.label}
              </a>
            ))}
          </nav>
        )}
      </header>

      <main>
        {/* HERO SECTION */}
        <section id="home" className="relative overflow-hidden bg-brand-ivory">
          <div className="pointer-events-none absolute inset-0 bg-data-grid opacity-50" />

          <div className="container-site relative grid min-h-[680px] items-center gap-12 py-16 sm:py-20 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-brand-goldmetal/30 bg-brand-cream px-4 py-2">
                <span className="h-2 w-2 rounded-full bg-brand-goldmetal" />
                <span className="text-[10px] font-semibold uppercase tracking-[0.17em]">
                  Data Analytics & Environmental Intelligence
                </span>
              </div>

              <p className="mb-4 text-sm font-medium tracking-wide text-brand-rich">
                Hello, I am
              </p>

              <h1 className="max-w-3xl font-serif text-4xl font-bold leading-[1.12] tracking-tight sm:text-6xl lg:text-7xl">
                Nna Chinasa
                <span className="block text-brand-goldmetal">Promise.</span>
              </h1>

              <h2 className="mt-7 text-lg font-semibold text-brand-rich sm:text-xl">
                Data Analyst | Environmental, ESG & Business Intelligence
              </h2>

              <p className="mt-6 max-w-xl text-base leading-8 text-brand-chocolate/70">
                I work with data to examine real-world problems, uncover
                meaningful patterns and communicate findings through
                analytical reports and visualisations. My interests span
                environmental analysis, sustainability, business intelligence
                and data quality.
              </p>

              <div className="mt-9 flex flex-wrap gap-4">
                <a href="#about" className="btn-primary">
                  Discover More <ArrowRight size={16} />
                </a>
                <a href="#contact" className="btn-outline">
                  Contact Me
                </a>
              </div>

              <div className="mt-12 flex flex-wrap items-center gap-6">
                <a
                  href="https://www.linkedin.com/in/nna-chinasa-promise"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 text-sm text-brand-chocolate/65 transition hover:text-brand-goldmetal"
                >
                  <Linkedin size={17} />
                  LinkedIn
                </a>

                <a
                  href="https://github.com/nna-chinasa1"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 text-sm text-brand-chocolate/65 transition hover:text-brand-goldmetal"
                >
                  <Github size={17} />
                  GitHub
                </a>
              </div>
            </div>

            {/* MAIN HOMEPAGE PROFESSIONAL PHOTO */}
            <div className="mx-auto w-full max-w-sm">
              <div className="relative border border-brand-goldmetal/30 bg-brand-cream p-3 shadow-card">
                <img
                  src="/images/chinasa-profile.jpeg"
                  alt="Nna Chinasa Promise"
                  className="aspect-[4/5] w-full border border-brand-goldmetal/50 object-cover object-center"
                />

                <div className="absolute -bottom-5 -left-2 bg-brand-chocolate px-4 py-4 text-brand-ivory shadow-card sm:-left-5 sm:px-5">
                  <p className="text-[9px] uppercase tracking-[0.2em] text-brand-gold">
                    Areas of focus
                  </p>
                  <p className="mt-1 font-serif text-base sm:text-lg">
                    Data. Environment. Insight.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ABOUT ME */}
        <section id="about" className="py-20 sm:py-24">
          <div className="container-site grid items-center gap-12 lg:grid-cols-2 lg:gap-14">
            <div>
              <SectionHeading
                eyebrow="About Me"
                title="A little about my background and interests."
              />

              <div className="space-y-5 text-sm leading-8 text-brand-chocolate/70">
                <p>
                  I have always been interested in understanding how things work
                  and finding ways to make sense of information. That interest,
                  together with my academic background in Environmental Biology,
                  led me to explore data analytics.
                </p>
                <p>
                  Over time, I have developed practical skills in working with
                  data, from cleaning and organising datasets to analysing
                  information and presenting findings through reports and
                  dashboards. I work with tools such as Excel, Power Query, SQL,
                  PostgreSQL, SPSS and Power BI.
                </p>
                <p>
                  I enjoy working with data because it allows me to look beyond
                  figures and understand the stories they tell. I am particularly
                  interested in environmental issues, sustainability, energy
                  infrastructure and business performance, where good information
                  can help people understand problems and make better decisions.
                </p>
                <p>
                  I am continuing to build my experience through practical
                  projects, research and learning. My goal is to produce work
                  that is accurate, useful and easy for others to understand.
                </p>
              </div>

              <a
                href="#contact"
                className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-brand-goldmetal hover:text-brand-rich"
              >
                Get in touch <ArrowRight size={16} />
              </a>
            </div>

            {/* ABOUT ME PHOTO */}
            <div className="mx-auto w-full max-w-lg">
              <div className="border border-brand-goldmetal/30 bg-brand-cream p-3 sm:p-4">
                <img
                  src="/images/chinasa-about.jpeg"
                  alt="Nna Chinasa Promise"
                  className="aspect-[5/4] w-full border border-brand-goldmetal/50 object-cover object-center"
                />
              </div>
            </div>
          </div>
        </section>

        {/* PROFESSIONAL CAPABILITIES */}
        <section id="capabilities" className="bg-brand-cream py-20 sm:py-24">
          <div className="container-site">
            <SectionHeading
              eyebrow="Professional Capabilities"
              title="Areas of analytical focus."
              description="My analytical interests combine technical data skills with environmental and business applications."
            />

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {capabilities.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="card p-7">
                    <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-md bg-brand-cream text-brand-goldmetal">
                      <Icon size={23} />
                    </div>
                    <h3 className="font-serif text-xl font-semibold">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-brand-chocolate/65">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* PROJECT PORTFOLIO */}
        <section id="projects" className="py-20 sm:py-24">
          <div className="container-site">
            <SectionHeading
              eyebrow="Project Portfolio"
              title="Research, analysis and practical projects."
              description="Selected analytical projects demonstrating practical work in data integration, data quality assessment, exploratory analysis and reporting."
            />

            <div className="grid gap-8 md:grid-cols-2">
              <article className="card overflow-hidden">
                <div className="bg-brand-chocolate px-7 py-10 text-brand-ivory">
                  <Database size={38} className="mb-5 text-brand-gold" />
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-gold">
                    Data Analytics | Excelerate Team Nine
                  </p>
                  <h3 className="mt-3 font-serif text-2xl font-semibold leading-snug">
                    Learner Data Integration, Quality Review & Business Analysis
                  </h3>
                </div>

                <div className="p-7">
                  <p className="text-sm leading-7 text-brand-chocolate/70">
                    An analytical project involving three related datasets:
                    learner demographics, registration and enrolment, and
                    organisational programme information. The work examines
                    data integration, quality issues, validation and patterns
                    across the combined learner records using SQL and PostgreSQL.
                  </p>

                  <div className="mt-6">
                    <h4 className="text-sm font-semibold text-brand-chocolate">
                      Tools & Technologies
                    </h4>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {[
                        'SQL',
                        'PostgreSQL',
                        'pgAdmin 4',
                        'Data Integration',
                        'Data Quality',
                        'Exploratory Data Analysis',
                      ].map((skill) => (
                        <span
                          key={skill}
                          className="rounded-md bg-brand-cream px-3 py-2 text-xs text-brand-chocolate"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-7 flex flex-wrap gap-3 border-t border-brand-chocolate/10 pt-6">
                    <Link
                      to="/projects/learner-data-integration"
                      className="btn-primary inline-flex"
                    >
                      View Project Details
                      <ArrowRight size={16} />
                    </Link>

                    <a
                      href="https://github.com/nna-chinasa1/learner-data-integration-and-analysis"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-outline inline-flex"
                    >
                      View on GitHub
                      <Github size={16} />
                    </a>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* ANALYTICAL WORKFLOW */}
        <section
          id="workflow"
          className="bg-brand-chocolate py-20 text-brand-ivory sm:py-24"
        >
          <div className="container-site">
            <div className="mb-12 max-w-2xl">
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-brand-gold">
                Analytical Workflow
              </p>
              <h2 className="font-serif text-3xl font-semibold leading-tight sm:text-4xl">
                From raw data to meaningful findings.
              </h2>
              <p className="mt-4 text-sm leading-7 text-brand-ivory/65">
                A structured approach to working with data, from defining the
                problem to communicating the results.
              </p>
            </div>

            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {workflow.map((item) => (
                <div
                  key={item.number}
                  className="border-t border-brand-gold/40 pt-6"
                >
                  <span className="font-serif text-3xl text-brand-gold">
                    {item.number}
                  </span>
                  <h3 className="mt-4 font-serif text-xl font-semibold">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-brand-ivory/65">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SKILLS & TECHNOLOGIES */}
        <section id="skills" className="bg-brand-ivory py-20">
          <div className="container-site">
            <div className="mb-12 text-center">
              <p className="text-sm font-semibold uppercase tracking-widest text-brand-goldmetal">
                Technical Expertise
              </p>
              <h2 className="mt-3 font-serif text-3xl font-bold text-brand-chocolate sm:text-4xl">
                Skills & Technologies
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-brand-rich">
                Technical skills, analytical methods and digital tools used for
                data analysis, data management, business intelligence and
                environmental research.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              <div className="card p-6">
                <h3 className="mb-4 text-xl font-semibold text-brand-chocolate">
                  Data Analysis & Spreadsheets
                </h3>
                <div className="flex flex-wrap gap-2">
                  {[
                    'Microsoft Excel',
                    'Google Sheets',
                    'Power Query',
                    'SPSS',
                  ].map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md bg-brand-cream px-3 py-2 text-sm"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="card p-6">
                <h3 className="mb-4 text-xl font-semibold text-brand-chocolate">
                  Database Management & Querying
                </h3>
                <div className="flex flex-wrap gap-2">
                  {[
                    'SQL',
                    'PostgreSQL',
                    'pgAdmin 4',
                    'MySQL',
                    'MySQL Workbench',
                  ].map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md bg-brand-cream px-3 py-2 text-sm"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="card p-6">
                <h3 className="mb-4 text-xl font-semibold text-brand-chocolate">
                  Business Intelligence & Visualisation
                </h3>
                <div className="flex flex-wrap gap-2">
                  {[
                    'Power BI',
                    'DAX',
                    'Looker Studio',
                    'Interactive Dashboards',
                    'Data Visualisation',
                  ].map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md bg-brand-cream px-3 py-2 text-sm"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="card p-6">
                <h3 className="mb-4 text-xl font-semibold text-brand-chocolate">
                  Data Management & Quality
                </h3>
                <div className="flex flex-wrap gap-2">
                  {[
                    'ETL (Extract, Transform, Load)',
                    'Data Integration',
                    'Data Cleaning',
                    'Data Transformation',
                    'Data Validation',
                    'Missing Value Assessment',
                    'Data Standardisation',
                    'Data Consistency Checks',
                    'Duplicate Detection',
                    'Data Quality Auditing',
                    'Data Profiling',
                    'Data Preparation',
                  ].map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md bg-brand-cream px-3 py-2 text-sm"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="card p-6">
                <h3 className="mb-4 text-xl font-semibold text-brand-chocolate">
                  Statistical & Analytical Methods
                </h3>
                <div className="flex flex-wrap gap-2">
                  {[
                    'ANOVA',
                    'Exploratory Data Analysis',
                    'Descriptive Statistics',
                    'Hypothesis Testing',
                    'Trend Analysis',
                    'Statistical Interpretation',
                  ].map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md bg-brand-cream px-3 py-2 text-sm"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="card p-6">
                <h3 className="mb-4 text-xl font-semibold text-brand-chocolate">
                  Environmental & ESG Analytics
                </h3>
                <div className="flex flex-wrap gap-2">
                  {[
                    'Environmental Data Analysis',
                    'Environmental Monitoring',
                    'ESG Data Analysis',
                    'ESG Metrics & Indicators',
                    'Sustainability Reporting',
                    'Environmental Performance Analysis',
                  ].map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md bg-brand-cream px-3 py-2 text-sm"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="card p-6 md:col-span-2 lg:col-span-3">
                <h3 className="mb-5 text-xl font-semibold text-brand-chocolate">
                  AI Tools, Models & Research Platforms
                </h3>
                <div className="grid gap-6 md:grid-cols-3">
                  <div>
                    <h4 className="mb-3 font-semibold text-brand-rich">
                      AI Assistants
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {['ChatGPT', 'Claude', 'Google Gemini'].map((skill) => (
                        <span
                          key={skill}
                          className="rounded-md bg-brand-cream px-3 py-2 text-sm"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="mb-3 font-semibold text-brand-rich">
                      AI Platforms & Model Routing
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {[
                        'OmniRoute',
                        'OpenRouter',
                        'Groq',
                        'Google AI Studio',
                      ].map((skill) => (
                        <span
                          key={skill}
                          className="rounded-md bg-brand-cream px-3 py-2 text-sm"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="mb-3 font-semibold text-brand-rich">
                      AI-Assisted Applications
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {[
                        'Research & Information Gathering',
                        'SQL Development Support',
                        'Data Interpretation',
                        'Technical Documentation',
                        'Research Summarisation',
                      ].map((skill) => (
                        <span
                          key={skill}
                          className="rounded-md bg-brand-cream px-3 py-2 text-sm"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CERTIFICATIONS */}
        <section id="certifications" className="bg-brand-cream py-20">
          <div className="container-site">
            <div className="mb-12 text-center">
              <p className="text-sm font-semibold uppercase tracking-widest text-brand-goldmetal">
                Professional Development
              </p>
              <h2 className="mt-3 font-serif text-3xl font-bold text-brand-chocolate sm:text-4xl">
                Certifications & Professional Development
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-brand-rich">
                Professional qualifications and training supporting my
                development in data analytics and health, safety and
                environmental practice.
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              <div className="card overflow-hidden p-5">
                <div className="mb-4">
                  <span className="text-sm font-semibold uppercase tracking-wide text-brand-goldmetal">
                    Data Analytics
                  </span>
                  <h3 className="mt-2 text-xl font-semibold text-brand-chocolate">
                    Introduction to Power Query in Excel Basics Course
                  </h3>
                  <p className="mt-2 text-sm text-brand-rich">Simplilearn</p>
                </div>
                <iframe
                  src="/certificates/simplilearn-power-query.pdf"
                  title="Simplilearn Power Query Certificate"
                  className="h-64 w-full rounded-lg border border-brand-gold/30"
                />
                <a
                  href="/certificates/simplilearn-power-query.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-block rounded-md bg-brand-chocolate px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-rich"
                >
                  View Full Certificate
                </a>
              </div>

              <div className="card overflow-hidden p-5">
                <div className="mb-4">
                  <span className="text-sm font-semibold uppercase tracking-wide text-brand-goldmetal">
                    Data Analytics
                  </span>
                  <h3 className="mt-2 text-xl font-semibold text-brand-chocolate">
                    TechBridge Certificate
                  </h3>
                  <p className="mt-2 text-sm text-brand-rich">TechBridge</p>
                </div>
                <iframe
                  src="/certificates/techbridge-certificate.pdf"
                  title="TechBridge Certificate"
                  className="h-64 w-full rounded-lg border border-brand-gold/30"
                />
                <a
                  href="/certificates/techbridge-certificate.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-block rounded-md bg-brand-chocolate px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-rich"
                >
                  View Full Certificate
                </a>
              </div>

              <div className="card overflow-hidden p-5">
                <div className="mb-4">
                  <span className="text-sm font-semibold uppercase tracking-wide text-brand-goldmetal">
                    Health, Safety & Environment
                  </span>
                  <h3 className="mt-2 text-xl font-semibold text-brand-chocolate">
                    HSE Levels 1, 2, 3 & Advanced HSE
                  </h3>
                  <p className="mt-2 text-sm text-brand-rich">
                    Onshore and Offshore Safety Institute of Nigeria
                  </p>
                  <p className="mt-1 text-sm text-brand-rich">2024</p>
                </div>
                <iframe
                  src="/certificates/hse-certificates.pdf"
                  title="HSE Certificate"
                  className="h-64 w-full rounded-lg border border-brand-gold/30"
                />
                <a
                  href="/certificates/hse-certificates.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-block rounded-md bg-brand-chocolate px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-rich"
                >
                  View Full Certificate
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* PROFESSIONAL EXPERIENCE */}
        <section id="experience" className="bg-brand-ivory py-20 sm:py-24">
          <div className="container-site">
            <div className="mb-12 text-center">
              <p className="text-sm font-semibold uppercase tracking-widest text-brand-goldmetal">
                Career Background
              </p>
              <h2 className="mt-3 font-serif text-3xl font-bold text-brand-chocolate sm:text-4xl">
                Professional Experience
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-brand-rich">
                Professional experience across data analytics, data
                visualisation, education and customer engagement.
              </p>
            </div>

            <div className="mx-auto max-w-4xl space-y-8">
              <article className="card border-l-4 border-brand-gold p-6">
                <h3 className="text-xl font-bold text-brand-chocolate">
                  Data Analytics Trainee
                </h3>
                <p className="mt-1 font-medium text-brand-rich">TechBridge</p>
                <ul className="mt-5 list-disc space-y-2 pl-5 text-brand-rich">
                  <li>
                    Built three dashboards using Excel, SQL and Power BI to
                    analyse sales performance, employee attrition and workforce
                    turnover.
                  </li>
                  <li>
                    Processed three datasets and performed data cleaning and
                    transformations to prepare source tables for reporting.
                  </li>
                  <li>
                    Developed SQL queries and interactive reports to examine
                    sales trends and employee retention patterns.
                  </li>
                </ul>
              </article>

              <article className="card border-l-4 border-brand-gold p-6">
                <h3 className="text-xl font-bold text-brand-chocolate">
                  Data Visualization Associate
                </h3>
                <p className="mt-1 font-medium text-brand-rich">
                  Excelerate | Team Nine
                </p>
                <p className="mt-1 text-sm text-brand-goldmetal">
                  Remote Internship | Ongoing
                </p>
                <ul className="mt-5 list-disc space-y-2 pl-5 text-brand-rich">
                  <li>
                    Worked with learner demographics, registration and
                    enrolment, and organisational programme datasets.
                  </li>
                  <li>
                    Integrated three datasets containing 32,601 records for
                    exploratory data analysis and data quality assessment.
                  </li>
                  <li>
                    Assessed missing values, negative age entries, data
                    completeness and name standardisation.
                  </li>
                </ul>
              </article>

              <article className="card border-l-4 border-brand-gold p-6">
                <h3 className="text-xl font-bold text-brand-chocolate">
                  Biology / Geography Teacher
                </h3>
                <p className="mt-1 font-medium text-brand-rich">
                  Edo Community Grammar School, Okpella, Edo State
                </p>
                <p className="mt-1 text-sm text-brand-goldmetal">
                  NYSC | 2 January – 29 October
                </p>
                <ul className="mt-5 list-disc space-y-2 pl-5 text-brand-rich">
                  <li>
                    Taught Biology and Geography across SS1–SS3, supporting
                    approximately 300 students across three classes.
                  </li>
                  <li>
                    Prepared lesson notes, classroom exercises, assignments,
                    tests and examination questions.
                  </li>
                  <li>
                    Marked assessments, recorded student scores and used
                    Microsoft Excel and Word for academic documentation.
                  </li>
                </ul>
              </article>

              <article className="card border-l-4 border-brand-gold p-6">
                <h3 className="text-xl font-bold text-brand-chocolate">
                  Marketing Support
                </h3>
                <p className="mt-1 font-medium text-brand-rich">
                  AIICO Insurance
                </p>
                <p className="mt-1 text-sm text-brand-goldmetal">
                  February – September 2025 | Part-time
                </p>
                <ul className="mt-5 list-disc space-y-2 pl-5 text-brand-rich">
                  <li>
                    Supported a 30-person marketing team with customer
                    engagement and insurance product information.
                  </li>
                  <li>
                    Handled interactions with over 200 customers through
                    telephone calls and WhatsApp follow-ups.
                  </li>
                  <li>
                    Explained insurance products and policy options and
                    supported application and policy documentation processes.
                  </li>
                </ul>
              </article>
            </div>
          </div>
        </section>

        {/* INSIGHTS AND RESEARCH */}
        <section id="insights" className="bg-brand-cream py-20 sm:py-24">
          <div className="container-site">
            <SectionHeading
              eyebrow="Insights & Research"
              title="Observations beyond the dashboard."
              description="A space for environmental research, analytical commentary and data-led perspectives on issues affecting Nigeria and beyond."
            />

            <div className="grid gap-6 md:grid-cols-2">
              <div className="card p-7">
                <Leaf size={27} className="text-brand-goldmetal" />
                <h3 className="mt-5 font-serif text-xl font-semibold">
                  Environmental Analysis
                </h3>
                <p className="mt-3 text-sm leading-7 text-brand-chocolate/65">
                  Research and analysis on pollution, oil spills,
                  environmental monitoring, sustainability and natural
                  resource management.
                </p>
                <span className="mt-5 inline-block text-xs font-semibold text-brand-goldmetal">
                  Insights will be published here
                </span>
              </div>

              <div className="card p-7">
                <BarChart3 size={27} className="text-brand-goldmetal" />
                <h3 className="mt-5 font-serif text-xl font-semibold">
                  Data & Business Intelligence
                </h3>
                <p className="mt-3 text-sm leading-7 text-brand-chocolate/65">
                  Analytical observations, data quality discussions,
                  visualisation approaches and the use of data in
                  decision-making.
                </p>
                <span className="mt-5 inline-block text-xs font-semibold text-brand-goldmetal">
                  Insights will be published here
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section
          id="contact"
          className="bg-brand-chocolate py-20 text-brand-ivory sm:py-24"
        >
          <div className="container-site">
            <div className="mx-auto max-w-3xl text-center">
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.22em] text-brand-gold">
                Contact
              </p>
              <h2 className="font-serif text-3xl font-semibold leading-tight sm:text-5xl">
                Let's connect and discuss meaningful work.
              </h2>
              <p className="mx-auto mt-6 max-w-xl text-sm leading-8 text-brand-ivory/65">
                Open to professional conversations, opportunities,
                collaborations and projects involving data analytics,
                environmental analysis, ESG and business intelligence.
              </p>
              <div className="mt-9 flex flex-wrap justify-center gap-4">
                <a
                  href="https://www.linkedin.com/in/nna-chinasa-promise"
                  target="_blank"
                  rel="noreferrer"
                  className="btn-gold"
                >
                  <Linkedin size={17} />
                  Connect on LinkedIn
                </a>
                <a
                  href="https://github.com/nna-chinasa1"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 border border-brand-gold/40 px-6 py-3 text-sm font-semibold text-brand-ivory transition hover:bg-brand-rich"
                >
                  <Github size={17} />
                  View GitHub
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-brand-ivory/10 bg-brand-chocolate py-8 text-brand-ivory/60">
        <div className="container-site flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="font-serif text-sm">
            Nna Chinasa Promise
            <span className="text-brand-gold">.</span>
          </p>
          <p className="text-xs">
            ©️ {new Date().getFullYear()} All rights reserved.
          </p>
          <a
            href="#home"
            className="flex items-center gap-2 text-xs transition hover:text-brand-gold"
          >
            Back to top
            <ArrowUp size={14} />
          </a>
        </div>
      </footer>
    </div>
  );
}

export default App;