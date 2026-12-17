import { useRef, useState } from 'react';
import { Upload, Check, Loader2 } from 'lucide-react';
import { supabase, MEDIA_BUCKET } from '@/lib/supabase';

interface Props {
  bucketPath: string;
  onUploaded: (path: string) => void;
  label: string;
  hint?: string;
  accept?: string;
}

export default function UploadField({ bucketPath, onUploaded, label, hint, accept = 'image/*' }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleFile(file: File) {
    setError(null);
    setBusy(true);
    const ext = file.name.split('.').pop() ?? 'bin';
    const base = bucketPath.replace(/\.[^.]+$/, '');
    const path = `${base}.${ext}`;
    const { error: uploadError } = await supabase.storage
      .from(MEDIA_BUCKET)
      .upload(path, file, { upsert: true, contentType: file.type });
    setBusy(false);
    if (uploadError) {
      setError(uploadError.message);
      return;
    }
    onUploaded(path);
  }

  return (
    <div>
      <p className="mb-1.5 block text-sm font-medium text-brand-chocolate">{label}</p>
      {hint && <p className="mb-2 text-xs text-brand-rich/70">{hint}</p>}
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        className="sr-only"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) handleFile(file);
          e.target.value = '';
        }}
      />
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        disabled={busy}
        className="inline-flex items-center gap-2 rounded-md border border-brand-goldmetal/40 bg-brand-cream/70 px-4 py-2 text-sm font-medium text-brand-chocolate transition-colors hover:bg-brand-cream disabled:opacity-60"
      >
        {busy ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : <Upload className="h-4 w-4" aria-hidden="true" />}
        {busy ? 'Uploading…' : 'Upload file'}
      </button>
      {error && <p className="mt-1.5 text-xs text-red-700" role="alert">{error}</p>}
    </div>
  );
}
