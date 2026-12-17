import AdminManager, { type FieldDef } from './AdminManager';
import { useContent } from '@/context/ContentContext';

export function AdminProjects() {
  const { projects, refresh } = useContent();
  const fields: FieldDef[] = [
    { key: 'title', label: 'Project title', required: true },
    { key: 'slug', label: 'URL slug', hint: 'Lowercase with dashes, e.g. waste-water-quality-analysis. Must be unique.' },
    { key: 'category_id', label: 'Category ID', hint: 'Copy the category ID from the Categories tab. Leave empty for none.' },
    { key: 'cover_image_url', label: 'Cover image URL', type: 'image' },
    { key: 'description', label: 'Short description', type: 'textarea', rows: 3 },
    { key: 'status', label: 'Status', type: 'select', options: ['draft', 'published'] },
    { key: 'display_order', label: 'Display order', type: 'number' },
    { key: 'tools', label: 'Tools & technologies', type: 'textarea', rows: 2, hint: 'One per line.' },
    { key: 'background', label: 'Background and context', type: 'textarea', rows: 4 },
    { key: 'problem_statement', label: 'Problem statement', type: 'textarea', rows: 4 },
    { key: 'objectives', label: 'Objectives', type: 'textarea', rows: 4, hint: 'One per line.' },
    { key: 'dataset_description', label: 'Dataset description', type: 'textarea', rows: 4 },
    { key: 'data_sources', label: 'Data sources', type: 'textarea', rows: 3 },
    { key: 'data_preparation', label: 'Data cleaning & preparation', type: 'textarea', rows: 4 },
    { key: 'data_quality', label: 'Data quality assessment', type: 'textarea', rows: 4 },
    { key: 'methodology', label: 'Analytical methodology', type: 'textarea', rows: 4 },
    { key: 'sql_analysis', label: 'SQL analysis', type: 'textarea', rows: 4 },
    { key: 'eda', label: 'Exploratory data analysis', type: 'textarea', rows: 4 },
    { key: 'statistical_analysis', label: 'Statistical analysis', type: 'textarea', rows: 4 },
    { key: 'esg_metrics', label: 'ESG metrics & indicators', type: 'textarea', rows: 4, hint: 'Only shown when filled in.' },
    { key: 'sustainability_assessment', label: 'Sustainability performance assessment', type: 'textarea', rows: 4, hint: 'Only shown when filled in.' },
    { key: 'key_findings', label: 'Key findings', type: 'textarea', rows: 4, hint: 'One per line.' },
    { key: 'recommendations', label: 'Recommendations', type: 'textarea', rows: 4, hint: 'One per line.' },
    { key: 'limitations', label: 'Limitations', type: 'textarea', rows: 3 },
    { key: 'conclusion', label: 'Conclusion', type: 'textarea', rows: 3 },
    { key: 'dataset_info', label: 'Dataset information (card display)', type: 'textarea', rows: 2 },
    { key: 'github_url', label: 'GitHub repository URL', type: 'url' },
    { key: 'documentation_url', label: 'Technical documentation URL', type: 'url' },
  ];
  return (
    <AdminManager
      table="projects"
      title="Projects"
      description="Full case studies. Only projects with status “published” appear on the public site. Empty sections are hidden on the project page automatically."
      fields={fields}
      rows={projects as unknown as Record<string, unknown>[]}
      titleKey="title"
      subtitleKey="slug"
      emptyText="No projects yet. Add your first project — it stays private until you set its status to published."
      onSaved={refresh}
      defaults={{ status: 'draft', display_order: 0 }}
    />
  );
}

export function AdminCategories() {
  const { categories, refresh } = useContent();
  const fields: FieldDef[] = [
    { key: 'name', label: 'Category name', required: true },
    { key: 'slug', label: 'Slug', hint: 'Lowercase with dashes, e.g. esg-analysis.' },
    { key: 'description', label: 'Description', type: 'textarea', rows: 2 },
    { key: 'display_order', label: 'Display order', type: 'number' },
  ];
  return (
    <AdminManager
      table="project_categories"
      title="Project Categories"
      description="Expandable list of portfolio categories. New categories immediately appear as filters on the projects page."
      fields={fields}
      rows={categories as unknown as Record<string, unknown>[]}
      titleKey="name"
      subtitleKey="slug"
      emptyText="No categories yet. Suggested starters: Environmental Analytics, ESG Analysis, Sustainability Analytics, Business Analytics, Business Intelligence, Data Visualization, Data Quality, Research and Statistical Analysis, Energy and Infrastructure."
      onSaved={refresh}
      defaults={{ display_order: 0 }}
    />
  );
}

export function AdminGallery() {
  const { gallery, refresh } = useContent();
  const fields: FieldDef[] = [
    { key: 'title', label: 'Title', required: true },
    { key: 'caption', label: 'Caption', type: 'textarea', rows: 2 },
    {
      key: 'category',
      label: 'Type',
      type: 'select',
      options: [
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
      ],
    },
    { key: 'image_url', label: 'Image', type: 'image' },
    { key: 'embed_url', label: 'Interactive embed URL (optional)', type: 'url', hint: 'e.g. a Power BI “Publish to web” link.' },
    { key: 'published', label: 'Published (true/false)', hint: 'Type true or false.' },
    { key: 'display_order', label: 'Display order', type: 'number' },
  ];
  return (
    <AdminManager
      table="gallery_items"
      title="Dashboard & Visualization Gallery"
      description="Dashboards, charts, maps and analytical screenshots. Unpublished items stay private."
      fields={fields}
      rows={gallery as unknown as Record<string, unknown>[]}
      titleKey="title"
      subtitleKey="category"
      emptyText="No gallery items yet."
      onSaved={refresh}
      defaults={{ category: 'Power BI Dashboards', published: false, display_order: 0 }}
    />
  );
}

export function AdminExperience() {
  const { experience, refresh } = useContent();
  const fields: FieldDef[] = [
    { key: 'organisation', label: 'Organisation', required: true },
    { key: 'role', label: 'Role', required: true },
    {
      key: 'engagement_type',
      label: 'Engagement type',
      type: 'select',
      options: ['Employment', 'Internship', 'Analytical Assignment', 'Research Experience', 'Professional Project'],
    },
    { key: 'duration', label: 'Duration', hint: 'Free text, e.g. “Jun 2024 – Present”.' },
    { key: 'description', label: 'Description', type: 'textarea', rows: 4 },
    { key: 'tools', label: 'Tools used', type: 'textarea', rows: 2 },
    { key: 'contributions', label: 'Contributions', type: 'textarea', rows: 4, hint: 'One per line.' },
    { key: 'documentation_url', label: 'Supporting documentation URL', type: 'url' },
    { key: 'display_order', label: 'Display order', type: 'number' },
  ];
  return (
    <AdminManager
      table="experience"
      title="Professional Experience"
      description="Employment, internships, analytical assignments, research experience and professional projects."
      fields={fields}
      rows={experience as unknown as Record<string, unknown>[]}
      titleKey="role"
      subtitleKey="organisation"
      emptyText="No experience entries yet."
      onSaved={refresh}
      defaults={{ engagement_type: 'Employment', display_order: 0 }}
    />
  );
}

export function AdminCertifications() {
  const { certifications, refresh } = useContent();
  const fields: FieldDef[] = [
    { key: 'name', label: 'Certification name', required: true },
    { key: 'issuer', label: 'Issuing organisation' },
    { key: 'date_obtained', label: 'Date obtained', hint: 'Free text, e.g. “March 2025”.' },
    { key: 'certificate_url', label: 'Certificate image or PDF', type: 'image' },
    { key: 'verification_url', label: 'Verification link', type: 'url' },
    { key: 'display_order', label: 'Display order', type: 'number' },
  ];
  return (
    <AdminManager
      table="certifications"
      title="Certifications"
      description="Certifications and credentials with optional certificate image and verification link."
      fields={fields}
      rows={certifications as unknown as Record<string, unknown>[]}
      titleKey="name"
      subtitleKey="issuer"
      emptyText="No certifications yet."
      onSaved={refresh}
      defaults={{ display_order: 0 }}
    />
  );
}

export function AdminArticles() {
  const { articles, refresh } = useContent();
  const fields: FieldDef[] = [
    { key: 'title', label: 'Title', required: true },
    { key: 'slug', label: 'URL slug', hint: 'Lowercase with dashes. Must be unique.' },
    { key: 'category', label: 'Category', hint: 'e.g. Data Analytics, ESG Research, Technical Report.' },
    { key: 'cover_image_url', label: 'Cover image', type: 'image' },
    { key: 'summary', label: 'Summary', type: 'textarea', rows: 3 },
    { key: 'content', label: 'Article content', type: 'textarea', rows: 12, hint: 'Separate paragraphs with a blank line.' },
    { key: 'references_text', label: 'References', type: 'textarea', rows: 4, hint: 'One per line.' },
    { key: 'external_url', label: 'External link (e.g. LinkedIn article)', type: 'url' },
    { key: 'published', label: 'Published (true/false)', hint: 'Type true or false.' },
    { key: 'published_date', label: 'Publication date', hint: 'Format YYYY-MM-DD, e.g. 2026-01-15.' },
    { key: 'reading_time', label: 'Reading time (minutes)', type: 'number' },
    { key: 'display_order', label: 'Display order', type: 'number' },
  ];
  return (
    <AdminManager
      table="articles"
      title="Insights & Research"
      description="Articles, research summaries, technical reports and commentary with individual pages."
      fields={fields}
      rows={articles as unknown as Record<string, unknown>[]}
      titleKey="title"
      subtitleKey="category"
      emptyText="No articles yet."
      onSaved={refresh}
      defaults={{ published: false, category: 'Data Analytics' }}
    />
  );
}
