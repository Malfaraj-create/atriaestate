import { useEffect, useState } from 'react';
import { SmartImage } from '../common/SmartImage';

interface PropertyGalleryProps {
  images?: string[];
  title: string;
}

export function PropertyGallery({ images, title }: PropertyGalleryProps) {
  const list = images && images.length > 0 ? images : [undefined];
  const [active, setActive] = useState(0);
  const [lightbox, setLightbox] = useState(false);

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(false);
      if (e.key === 'ArrowRight') setActive((a) => (a + 1) % list.length);
      if (e.key === 'ArrowLeft') setActive((a) => (a - 1 + list.length) % list.length);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [lightbox, list.length]);

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <button
          type="button"
          onClick={() => setLightbox(true)}
          className="sm:col-span-2 rounded-3xl overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-ink-950 focus-visible:ring-offset-2"
          aria-label="Open photo gallery"
        >
          <SmartImage src={list[active]} alt={title} ratio="wide" />
        </button>
        {list.length > 1 && (
          <div className="grid grid-cols-3 sm:grid-cols-1 gap-3">
            {list.slice(0, 3).map((src, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setActive(i)}
                aria-current={i === active}
                aria-label={`View image ${i + 1}`}
                className={`rounded-2xl overflow-hidden transition-all ${
                  i === active ? 'ring-2 ring-ink-950 ring-offset-2' : 'opacity-80 hover:opacity-100'
                }`}
              >
                <SmartImage src={src} alt={`${title} — ${i + 1}`} ratio="card" />
              </button>
            ))}
          </div>
        )}
      </div>

      {lightbox && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink-950/90 backdrop-blur-sm p-4 animate-fade-in"
          onClick={() => setLightbox(false)}
          role="dialog"
          aria-modal="true"
        >
          <button
            type="button"
            className="absolute top-5 right-5 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
            onClick={() => setLightbox(false)}
            aria-label="Close gallery"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 6l12 12M6 18 18 6" />
            </svg>
          </button>
          <div className="max-w-5xl w-full" onClick={(e) => e.stopPropagation()}>
            <SmartImage src={list[active]} alt={title} ratio="wide" className="rounded-3xl" />
            {list.length > 1 && (
              <div className="mt-4 flex justify-center gap-2">
                {list.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActive(i)}
                    aria-label={`Image ${i + 1} of ${list.length}`}
                    aria-current={i === active}
                    className={`h-1.5 rounded-full transition-all ${
                      i === active ? 'w-8 bg-white' : 'w-4 bg-white/40 hover:bg-white/70'
                    }`}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
