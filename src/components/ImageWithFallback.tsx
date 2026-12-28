import { useState } from 'react';
import { Sprout } from 'lucide-react';
import { resolveImage } from '../lib/images';

interface ImageWithFallbackProps {
  imageKey?: string;
  src?: string;
  alt: string;
  className?: string;
  editorialMono?: boolean;
}

export function ImageWithFallback({
  imageKey,
  src,
  alt,
  className = '',
  editorialMono = true,
}: ImageWithFallbackProps) {
  const [failed, setFailed] = useState(false);
  const resolved = src || resolveImage(imageKey);

  if (failed || !resolved) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-neutral-100 text-neutral-500 p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Sprout className="w-7 h-7 stroke-[1.5] mb-2 text-neutral-400" />
        <span className="text-xs leading-snug max-w-[180px]">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={resolved}
      alt={alt}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`${className} ${editorialMono ? 'photo-bloom' : ''}`}
    />
  );
}
