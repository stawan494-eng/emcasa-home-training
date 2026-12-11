import { useState } from 'react';
import { Sparkles } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  fallbackSubtitle?: string;
  aspectClass?: string;
  loading?: 'lazy' | 'eager';
  protectInteractions?: boolean;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  fallbackSubtitle,
  aspectClass = 'aspect-[4/3]',
  loading = 'lazy',
  protectInteractions = false,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center rounded-xl border border-purple-200 bg-gradient-to-br from-purple-950 via-purple-800 to-fuchsia-700 p-6 text-center text-white ${aspectClass} ${className}`}
      >
        <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-white/10">
          <Sparkles className="h-5 w-5 text-amber-200" aria-hidden="true" />
        </div>
        <p className="font-display text-xl font-bold tracking-tight text-white">
          {fallbackTitle || alt}
        </p>
        {fallbackSubtitle ? (
          <p className="mt-1 text-xs text-purple-100/85">{fallbackSubtitle}</p>
        ) : null}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      draggable={protectInteractions ? false : undefined}
      onContextMenu={(event) => { if (protectInteractions) event.preventDefault(); }}
      onDragStart={(event) => { if (protectInteractions) event.preventDefault(); }}
      style={protectInteractions ? { WebkitTouchCallout: 'none' } : undefined}
      onError={() => setHasError(true)}
      className={`${protectInteractions ? 'pointer-events-none select-none' : ''} ${className}`}
    />
  );
}
