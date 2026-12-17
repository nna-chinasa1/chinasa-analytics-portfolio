import { useState, type ReactNode } from 'react';
import { Plus, Pencil, Trash2, Loader2, X, AlertCircle } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { useContent } from '@/context/ContentContext';

export interface FieldDef {
  key: string;
  label: string;
  type?: 'text' | 'textarea' | 'url' | 'number' | 'select' | 'image';
  rows?: number;
  hint?: string;
  options?: string[];
  required?: boolean;
}

export interface AdminManagerProps {
  table: string;
  title: string;
  description: string;
  fields: FieldDef[];
  rows: Record<string, unknown>[];
  titleKey: string;
  subtitleKey?: string;
  emptyText: string;
  onSaved: () => Promise<void>;
  defaults?: Record<string, unknown>;
}

const inputClass =
  'w-full rounded-md border border-brand-chocolate/20 bg-white px-3 py-2 text-sm text-brand-chocolate focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-goldmetal';

export default function AdminManager({
  table,
  title,
  description,
  fields,
  rows,
  titleKey,
  subtitleKey,
  emptyText,
  onSaved,
  defaults = {},
}: AdminManagerProps) {
  const [editing, setEditing] = useState<Record<string, unknown> | null>(null);
  const [creating, setCreating] = useState(false);
  const [form, setForm] = useState<Record<string, unknown>>({});
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { refresh } = useContent();

  function openCreate() {
    setForm({ ...defaults });
    setEditing(null);
    setCreating(true);
    setError(null);
  }

  function openEdit(row: Record<string, unknown>) {
    setForm({ ...row });
    setEditing(row);
    setCreating(false);
    setError(null);
  }

  function close() {
    setCreating(false);
    setEditing(null);
    setError(null);
  }

  async function handleSave() {
    setBusy(true);
    setError(null);
    let result;
    if (editing) {
      result = await supabase.from(table).update(form).eq('id', editing.id as string);
    } else {
      result = await supabase.from(table).insert(form);
    }
    if (result.error) {
      setError(result.error.message);
      setBusy(false);
      return;
    }
    await onSaved();
    await refresh();
    setBusy(false);
    close();
  }

  async function handleDelete(row: Record<string, unknown>) {
    const confirmed = window.confirm('Delete this entry permanently? This cannot be undone.');
    if (!confirmed) return;
    setBusy(true);
    const { error: deleteError } = await supabase.from(table).delete().eq('id', row.id as string);
    if (deleteError) {
      setError(deleteError.message);
      setBusy(false);
      return;
    }
    await onSaved();
    await refresh();
    setBusy(false);
  }

  function renderField(f: FieldDef) {
    const value = (form[f.key] ?? '') as string | number;
    const setValue = (v: unknown) => setForm((prev) => ({ ...prev, [f.key]: v }));
    return (
      <div key={f.key} className={f.type === 'textarea' ? 'sm:col-span-2' : ''}>
        <label htmlFor={`field-${f.key}`} className="mb-1 block text-sm font-medium text-brand-chocolate">
          {f.label}
          {f.required && <span aria-hidden="true"> *</span>}
        </label>
        {f.type === 'textarea' ? (
          <textarea id={`field-${f.key}`} rows={f.rows ?? 4} className={inputClass} value={String(value)} onChange={(e) => setValue(e.target.value)} />
        ) : f.type === 'select' ? (
          <select id={`field-${f.key}`} className={inputClass} value={String(value)} onChange={(e) => setValue(e.target.value)}>
            {f.options?.map((opt) => (
              <option key={opt} value={opt}>{opt}</option>
            ))}
          </select>
        ) : f.type === 'number' ? (
          <input id={`field-${f.key}`} type="number" className={inputClass} value={String(value)} onChange={(e) => setValue(e.target.value === '' ? null : Number(e.target.value))} />
        ) : f.type === 'image' ? (
          <div>
            <input
              id={`field-${f.key}`}
              type="text"
              placeholder="Paste an image URL, or upload a file"
              className={inputClass}
              value={String(value)}
              onChange={(e) => setValue(e.target.value)}
            />
            <label className="mt-2 inline-flex cursor-pointer items-center gap-2 rounded-md border border-brand-goldmetal/40 bg-brand-cream/70 px-3 py-1.5 text-xs font-medium text-brand-chocolate hover:bg-brand-cream">
              Upload image
              <input
                type="file"
                accept="image/*"
                className="sr-only"
                onChange={async (e) => {
                  const file = e.target.files?.[0];
                  e.target.value = '';
                  if (!file) return;
                  const ext = file.name.split('.').pop() ?? 'jpg';
                  const path = `images/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
                  const { error: upErr } = await supabase.storage
                    .from('portfolio-media')
                    .upload(path, file, { contentType: file.type });
                  if (upErr) {
                    setError(upErr.message);
                    return;
                  }
                  const { data } = supabase.storage.from('portfolio-media').getPublicUrl(path);
                  setValue(data.publicUrl);
                }}
              />
            </label>
          </div>
        ) : (
          <input id={`field-${f.key}`} type={f.type === 'url' ? 'url' : 'text'} className={inputClass} value={String(value)} onChange={(e) => setValue(e.target.value)} />
        )}
        {f.hint && <p className="mt-1 text-xs text-brand-rich/70">{f.hint}</p>}
      </div>
    );
  }

  const isOpen = creating || editing !== null;

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-serif text-xl font-bold text-brand-chocolate">{title}</h2>
          <p className="mt-1 max-w-xl text-sm text-brand-rich/80">{description}</p>
        </div>
        {!isOpen && (
          <button type="button" onClick={openCreate} className="btn-primary !px-4 !py-2 text-sm">
            <Plus className="h-4 w-4" aria-hidden="true" />
            Add new
          </button>
        )}
      </div>

      {error && !isOpen && (
        <div className="mb-4 flex items-start gap-2 rounded-md border border-red-600/30 bg-red-50 p-3 text-sm text-red-800" role="alert">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          {error}
        </div>
      )}

      {isOpen ? (
        <div className="card p-6">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-serif text-lg font-semibold text-brand-chocolate">
              {editing ? 'Edit entry' : 'New entry'}
            </h3>
            <button type="button" onClick={close} className="rounded-md p-1.5 text-brand-rich hover:bg-brand-cream" aria-label="Cancel editing">
              <X className="h-5 w-5" />
            </button>
          </div>
          {error && (
            <div className="mb-4 flex items-start gap-2 rounded-md border border-red-600/30 bg-red-50 p-3 text-sm text-red-800" role="alert">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              {error}
            </div>
          )}
          <div className="grid gap-4 sm:grid-cols-2">{fields.map(renderField)}</div>
          <div className="mt-6 flex gap-3">
            <button type="button" onClick={handleSave} className="btn-primary !px-5 !py-2 text-sm" disabled={busy}>
              {busy && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
              {editing ? 'Save changes' : 'Create entry'}
            </button>
            <button type="button" onClick={close} className="btn-outline !px-5 !py-2 text-sm">Cancel</button>
          </div>
        </div>
      ) : rows.length === 0 ? (
        <div className="card p-8 text-center text-sm text-brand-rich/80">{emptyText}</div>
      ) : (
        <ul className="space-y-3">
          {rows.map((row) => (
            <li key={String(row.id)} className="card flex items-center justify-between gap-4 p-4">
              <div className="min-w-0">
                <p className="truncate font-medium text-brand-chocolate">{String(row[titleKey] ?? 'Untitled')}</p>
                {subtitleKey && row[subtitleKey] ? (
                  <p className="truncate text-sm text-brand-rich/70">{String(row[subtitleKey])}</p>
                ) : null}
              </div>
              <div className="flex shrink-0 gap-1">
                <button type="button" onClick={() => openEdit(row)} className="rounded-md p-2 text-brand-rich hover:bg-brand-cream" aria-label={`Edit ${String(row[titleKey])}`}>
                  <Pencil className="h-4 w-4" />
                </button>
                <button type="button" onClick={() => handleDelete(row)} className="rounded-md p-2 text-red-800 hover:bg-red-50" aria-label={`Delete ${String(row[titleKey])}`}>
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
