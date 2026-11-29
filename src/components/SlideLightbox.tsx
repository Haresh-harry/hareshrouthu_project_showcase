import { useEffect } from 'react';
import { ArrowLeft, ArrowRight, Download, X } from 'lucide-react';
import type { TransformationSlide } from '../data/portfolioData';
import { ResilientImage } from './ResilientImage';

export type LightboxFocus = 'split' | 'before' | 'after';

interface SlideLightboxProps {
  slide: TransformationSlide | null;
  focus: LightboxFocus;
  onChangeFocus: (focus: LightboxFocus) => void;
  onClose: () => void;
  onPrevProject?: () => void;
  onNextProject?: () => void;
  hasProjectNavigation?: boolean;
}

export function SlideLightbox({
  slide,
  focus,
  onChangeFocus,
  onClose,
  onPrevProject,
  onNextProject,
  hasProjectNavigation = true,
}: SlideLightboxProps) {
  useEffect(() => {
    if (!slide) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft' && onPrevProject) {
        onPrevProject();
      } else if (e.key === 'ArrowRight' && onNextProject) {
        onNextProject();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [slide, onClose, onPrevProject, onNextProject]);

  if (!slide) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-light-on-surface/85 backdrop-blur-sm p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        className="w-full max-w-6xl max-h-[92vh] overflow-y-auto rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-5 sm:p-8 flex flex-col gap-5 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-light-outline-variant pb-4">
          <div className="flex flex-col gap-1">
            <span className="font-label text-xs font-medium tracking-[0.04em] text-light-primary">
              {slide.category}
            </span>
            <h3
              id="lightbox-title"
              className="font-body text-xl sm:text-2xl font-bold text-light-on-surface"
            >
              {slide.title}
            </h3>
            <p className="font-body text-sm text-light-on-surface-variant max-w-2xl">
              {slide.description}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close slide viewer"
            className="self-end sm:self-start inline-flex items-center justify-center w-10 h-10 rounded-full border border-light-outline-variant bg-light-surface-container-low text-light-on-surface hover:bg-light-surface-container transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Modal Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          {slide.beforeImage ? (
            <div
              className="inline-flex items-center gap-1.5"
              role="group"
              aria-label="Lightbox view selector"
            >
              {(['before', 'after', 'split'] as const).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => onChangeFocus(mode)}
                  className={`px-3.5 py-1.5 rounded-full font-body text-xs font-semibold capitalize transition-colors cursor-pointer ${
                    focus === mode
                      ? 'bg-light-primary text-light-on-primary'
                      : 'border border-light-outline-variant bg-light-surface-container-low text-light-on-surface hover:bg-light-surface-container'
                  }`}
                >
                  {mode === 'split' ? 'Side-by-Side' : mode}
                </button>
              ))}
            </div>
          ) : (
            <span className="font-label text-xs text-light-primary">
              AFTER SLIDE PREVIEW
            </span>
          )}

          <div className="flex items-center gap-2">
            {slide.driveUrl && (
              <a
                href={slide.driveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-light-primary text-light-on-primary font-body text-xs font-semibold hover:bg-light-primary-container transition-colors whitespace-nowrap"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Download Project</span>
              </a>
            )}
            {hasProjectNavigation && onPrevProject && onNextProject && (
              <>
                <button
                  type="button"
                  onClick={onPrevProject}
                  aria-label="Previous project"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-light-outline-variant bg-light-surface-container-low text-light-on-surface hover:bg-light-surface-container cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={onNextProject}
                  aria-label="Next project"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-light-outline-variant bg-light-surface-container-low text-light-on-surface hover:bg-light-surface-container cursor-pointer"
                >
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </>
            )}
          </div>
        </div>

        {/* High-res Image View */}
        <div
          className={`grid gap-4 ${
            focus === 'split' && slide.beforeImage
              ? 'grid-cols-1 md:grid-cols-2'
              : 'grid-cols-1'
          }`}
        >
          {(focus === 'before' || focus === 'split') && slide.beforeImage && (
            <div className="rounded-lg border border-light-outline-variant bg-light-surface-container-low p-3 flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="px-2 py-0.5 rounded-sm bg-light-secondary text-light-on-secondary font-label text-xs font-medium">
                  BEFORE
                </span>
                <span className="font-body text-xs text-light-on-surface-variant">
                  {slide.beforeCaption}
                </span>
              </div>
              <div className="aspect-video w-full overflow-hidden rounded border border-light-outline-variant bg-light-surface-container-lowest">
                <ResilientImage
                  src={slide.beforeImage}
                  alt={slide.beforeAlt}
                  className="w-full h-full object-contain"
                />
              </div>
            </div>
          )}

          {(focus === 'after' || focus === 'split' || !slide.beforeImage) && (
            <div className="rounded-lg border border-light-primary bg-light-surface-container-low p-3 flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="px-2 py-0.5 rounded-sm bg-light-primary text-light-on-primary font-label text-xs font-medium">
                  AFTER
                </span>
                <span className="font-body text-xs text-light-on-surface-variant">
                  {slide.afterCaption}
                </span>
              </div>
              <div className="aspect-video w-full overflow-hidden rounded border border-light-outline-variant bg-light-surface-container-lowest">
                <ResilientImage
                  src={slide.afterImage}
                  alt={slide.afterAlt}
                  className="w-full h-full object-contain"
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
