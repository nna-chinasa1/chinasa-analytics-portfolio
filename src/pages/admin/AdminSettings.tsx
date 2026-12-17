import { useState, type FormEvent } from 'react';
import { Save, CheckCircle2, AlertCircle } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { useContent } from '@/context/ContentContext';import { AdminShell } from './AdminShell';
import UploadField from './UploadField';
import PlaceholderImage from '@/components/PlaceholderImage';

const inputClass =
  'w-full rounded-md border border-brand-chocolate/20 bg-white px-4 py-2.5 text-sm text-brand-chocolate focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-goldmetal';

export default function AdminSettings() {
  const { settings, setSettingsOverride } = useContent();
  const [form, setForm] = useState(settings);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  if (!form) {
    return (
      <AdminShell>
        <p className="text-brand-rich">Loading settings…</p>
      </AdminShell>
    );
  }

  function field<K extends keyof NonNullable<typeof form>>(key: K, label: string, opts?: { textarea?: boolean; rows?: number; hint?: string }) {
    return (
      <div>
        <label htmlFor={`settings-${key}`} className="mb-1.5 block text-sm font-medium text-brand-chocolate">{label}</label>
        {opts?.textarea ? (
          <textarea
            id={`settings-${key}`}
            rows={opts.rows ?? 4}
            className={inputClass}
            value={form![key] as string}
            onChange={(e) => setForm({ ...form!, [key]: e.target.value } as NonNullable<typeof form>)}
          />
        ) : (
          <input
            id={`settings-${key}`}
            type="text"
            className={inputClass}
            value={form![key] as string}
            onChange={(e) => setForm({ ...form!, [key]: e.target.value } as NonNullable<typeof form>)}
          />
        )}
        {opts?.hint && <p className="mt-1 text-xs text-brand-rich/70">{opts.hint}</p>}
      </div>
    );
  }

  async function handleSave(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    setSaved(false);
    setError(null);
    const { error: updateError } = await supabase
      .from('site_settings')
      .update({
        hero_title: form!.hero_title,
        hero_subtitle: form!.hero_subtitle,
        hero_statement: form!.hero_statement,
        about_bio: form!.about_bio,
        about_interests: form!.about_interests,
        about_career: form!.about_career,
        email: form!.email,
        linkedin_url: form!.linkedin_url,
        github_url: form!.github_url,
        cv_url: form!.cv_url,
        hero_image_path: form!.hero_image_path,
        about_image_path: form!.about_image_path,
        updated_at: new Date().toISOString(),
      })
      .eq('id', 1);
    setBusy(false);
    if (updateError) {
      setError(updateError.message);
      return;
    }
    setSettingsOverride(form!);
    setSaved(true);
  }

  return (
    <AdminShell>
      <form onSubmit={handleSave} className="space-y-10">
        {error && (
          <div className="flex items-start gap-2 rounded-md border border-red-600/30 bg-red-50 p-3 text-sm text-red-800" role="alert">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            {error}
          </div>
        )}
        {saved && (
          <div className="flex items-center gap-2 rounded-md border border-green-700/30 bg-green-50 p-3 text-sm text-green-900" role="status">
            <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
            Settings saved. The public site reflects these changes immediately.
          </div>
        )}

        <section className="card p-6">
          <h2 className="font-serif text-lg font-semibold text-brand-chocolate">Personal Photographs</h2>
          <p className="mt-1 text-sm text-brand-rich/80">
            Replace both photo placeholders here. Uploads appear on the live site immediately — no code changes needed.
          </p>
          <div className="mt-6 grid gap-8 sm:grid-cols-2">
            <div>
              <PlaceholderImage path={form.hero_image_path} alt="Homepage professional portrait preview" internalLabel="Homepage Professional Portrait" className="mb-4 aspect-[4/5] w-full rounded-lg border border-brand-goldmetal/30" />
              <UploadField
                bucketPath="photos/homepage-portrait"
                label="Homepage Professional Portrait"
                hint="Recommended: portrait orientation, e.g. 800 × 1000 px, JPG or PNG, under 10 MB."
                onUploaded={(path) => setForm({ ...form, hero_image_path: path })}
              />
            </div>
            <div>
              <PlaceholderImage path={form.about_image_path} alt="About me professional photograph preview" internalLabel="About Me Professional Photograph" className="mb-4 aspect-[4/5] w-full rounded-lg border border-brand-goldmetal/30" />
              <UploadField
                bucketPath="photos/about-photograph"
                label="About Me Professional Photograph"
                hint="Recommended: portrait orientation, e.g. 800 × 1000 px, JPG or PNG, under 10 MB."
                onUploaded={(path) => setForm({ ...form, about_image_path: path })}
              />
            </div>
          </div>
        </section>

        <section className="card p-6">
          <h2 className="font-serif text-lg font-semibold text-brand-chocolate">Hero &amp; Introduction</h2>
          <div className="mt-4 space-y-4">
            {field('hero_title', 'Full name')}
            {field('hero_subtitle', 'Professional identity line')}
            {field('hero_statement', 'Supporting statement', { textarea: true, rows: 3 })}
          </div>
        </section>

        <section className="card p-6">
          <h2 className="font-serif text-lg font-semibold text-brand-chocolate">About Me Content</h2>
          <div className="mt-4 space-y-4">
            {field('about_bio', 'Professional biography', { textarea: true, rows: 6, hint: 'Separate paragraphs with a blank line.' })}
            {field('about_interests', 'Analytical interests', { textarea: true, rows: 6, hint: 'One interest per line.' })}
            {field('about_career', 'Career direction', { textarea: true, rows: 3 })}
          </div>
        </section>

        <section className="card p-6">
          <h2 className="font-serif text-lg font-semibold text-brand-chocolate">Contact, Profiles &amp; CV</h2>
          <div className="mt-4 space-y-4">
            {field('email', 'Email address', { hint: 'Leave empty until the correct address is ready; the site shows a neutral placeholder meanwhile.' })}
            {field('linkedin_url', 'LinkedIn profile URL')}
            {field('github_url', 'GitHub profile URL')}
            <div>
              <label htmlFor="settings-cv" className="mb-1.5 block text-sm font-medium text-brand-chocolate">CV document</label>
              <p className="mb-2 text-xs text-brand-rich/70">Upload the CV once; re-upload any time to replace it. The Download CV buttons update automatically.</p>
              <UploadField
                bucketPath="documents/cv"
                label="CV file (PDF or Word)"
                accept=".pdf,.doc,.docx"
                onUploaded={(path) => {
                  const { data } = supabase.storage.from('portfolio-media').getPublicUrl(path);
                  setForm({ ...form, cv_url: data.publicUrl });
                }}
              />
              {form.cv_url && (
                <p className="mt-2 text-xs text-green-800">
                  <CheckCircle2 className="mr-1 inline h-3.5 w-3.5" aria-hidden="true" />
                  CV uploaded. Save to apply.
                </p>
              )}
            </div>
          </div>
        </section>

        <button type="submit" className="btn-primary" disabled={busy}>
          <Save className="h-4 w-4" aria-hidden="true" />
          {busy ? 'Saving…' : 'Save all settings'}
        </button>
      </form>
    </AdminShell>
  );
}
