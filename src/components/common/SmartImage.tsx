import { useState } from 'react';
import type { ImgHTMLAttributes } from 'react';

const FALLBACK =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600"><rect width="800" height="600" fill="#f4f4f5"/><g fill="none" stroke="#d4d4d8" stroke-width="2"><path d="M180 380 350 240 510 360 630 280 720 340"/></g><circle cx="220" cy="220" r="34" fill="#e4e4e7"/><text x="50%" y="92%" text-anchor="middle" font-family="serif" font-size="20" fill="#a1a1aa" font-style="italic">atria estate</text></svg>`
  );

interface SmartImageProps extends ImgHTMLAttributes<HTMLImageElement> {
  src?: string;
  alt: string;
  ratio?: 'square' | 'video' | 'card' | 'wide' | 'tall';
}

const ratioClass = {
  square: 'aspect-square',
  video: 'aspect-video',
  card: 'aspect-[4/3]',
  wide: 'aspect-[16/10]',
  tall: 'aspect-[3/4]',
};

export function SmartImage({
  src,
  alt,
  ratio = 'card',
  className = '',
  ...rest
}: SmartImageProps) {
  const [errored, setErrored] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const finalSrc = !src || errored ? FALLBACK : src;

  return (
    <div className={`relative overflow-hidden bg-ink-100 ${ratioClass[ratio]} ${className}`}>
      {!loaded && <div className="absolute inset-0 skeleton" aria-hidden="true" />}
      <img
        src={finalSrc}
        alt={alt}
        loading="lazy"
        decoding="async"
        onError={() => setErrored(true)}
        onLoad={() => setLoaded(true)}
        className={`h-full w-full object-cover transition-opacity duration-500 ${loaded ? 'opacity-100' : 'opacity-0'}`}
        {...rest}
      />
    </div>
  );
}
