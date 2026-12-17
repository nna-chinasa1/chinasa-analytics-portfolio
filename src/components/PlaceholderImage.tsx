import { useState } from 'react';
import { User } from 'lucide-react';
import { publicMediaUrl } from '@/lib/supabase';

interface Props {
  path: string;
  alt: string;
  internalLabel: string;
  className?: string;
}

/**
 * Editable photograph placeholder. Renders the uploaded photo when a path is
 * set (via the admin dashboard), otherwise a neutral branded placeholder.
 */
export default function PlaceholderImage({ path, alt, internalLabel, className = '' }: Props) {
  const [failed, setFailed] = useState(false);
  const url = publicMediaUrl(path);
  const hasImage = url !== '' && !failed;

  return (
    <div className={`relative overflow-hidden ${className}`} aria-label={internalLabel} role="img">
      {hasImage ? (
        <img src={url} alt={alt} className="h-full w-full object-cover" onError={() => setFailed(true)} loading="lazy" />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-brand-cream to-brand-goldpale/60 text-brand-rich">
          <User className="h-16 w-16 text-brand-goldmetal" strokeWidth={1.25} aria-hidden="true" />
          <p className="px-4 text-center text-xs font-medium uppercase tracking-widest text-brand-rich/70">{internalLabel}</p>
        </div>
      )}
    </div>
  );
}
