import { useState, useEffect, useCallback } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Download,
  Maximize2,
  X,
} from 'lucide-react';
import {
  TRANSFORMATION_SLIDES,
  type TransformationSlide,
} from '../data/portfolioData';
import { ResilientImage } from './ResilientImage';

export type ComparisonMode = 'split' | 'after';

interface TransformationsCarouselProps {
  activeIndex: number;
  onChangeIndex: (index: number) => void;
  onInspectSlide: (slide: TransformationSlide, focus: 'split' | 'before' | 'after') => void;
}

export function TransformationsCarousel({
  activeIndex,
  onChangeIndex,
  onInspectSlide,
}: TransformationsCarouselProps) {
  const [comparisonMode, setComparisonMode] = useState<ComparisonMode>('split');
  const [downloadNotice, setDownloadNotice] = useState<string | null>(null);

  const totalSlides = TRANSFORMATION_SLIDES.length;
  const currentSlide = TRANSFORMATION_SLIDES[activeIndex];

  const handlePrev = useCallback(() => {
    onChangeIndex((activeIndex - 1 + totalSlides) % totalSlides);
  }, [activeIndex, onChangeIndex, totalSlides]);

  const handleNext = useCallback(() => {
    onChangeIndex((activeIndex + 1) % totalSlides);
  }, [activeIndex, onChangeIndex, totalSlides]);

  useEffect(() => {
    if (!downloadNotice) return;
    const timer = window.setTimeout(() => {
      setDownloadNotice(null);
    }, 6000);
    return () => window.clearTimeout(timer);
  }, [downloadNotice]);

  const formatCounter = (num: number) => String(num).padStart(2, '0');

  return (
    <section
      id="transformations"
      className="bg-light-surface-container-low border-y border-light-outline-variant py-14 lg:py-16"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 flex flex-col gap-8">
        {/* Section Header + Mode Switch */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="flex flex-col gap-2 max-w-2xl">
            <span className="font-label text-xs font-medium tracking-[0.04em] text-light-secondary">
              BEFORE &amp; AFTER CAROUSEL
            </span>
            <h2 className="font-headline text-[30px] leading-[36px] sm:text-[40px] sm:leading-[46px] lg:text-[48px] lg:leading-[54px] font-bold tracking-[-0.02em] text-light-on-surface text-balance">
              Slide &amp; Chart Transformations
            </h2>
            <p className="font-body text-[15px] leading-6 text-light-on-surface-variant text-pretty">
              Cycle through real client drafts and their redesigned executive PowerPoint and Microsoft chart counterparts.
            </p>
          </div>

          <div
            className="inline-flex items-center gap-2 shrink-0 self-start md:self-auto"
            role="group"
            aria-label="Comparison mode"
          >
            <button
              type="button"
              onClick={() => setComparisonMode('split')}
              aria-pressed={comparisonMode === 'split'}
              className={`px-4 py-2 rounded-full font-body text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary ${
                comparisonMode === 'split'
                  ? 'bg-light-primary text-light-on-primary'
                  : 'border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container'
              }`}
            >
              Side-by-Side
            </button>
            <button
              type="button"
              onClick={() => setComparisonMode('after')}
              aria-pressed={comparisonMode === 'after'}
              className={`px-4 py-2 rounded-full font-body text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary ${
                comparisonMode === 'after'
                  ? 'bg-light-primary text-light-on-primary'
                  : 'border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container'
              }`}
            >
              After Focus
            </button>
          </div>
        </div>

        {/* Main Carousel Container */}
        <div
          role="region"
          aria-label="Before and After Project Showcase"
          aria-roledescription="carousel"
          onKeyDown={(e) => {
            if (e.key === 'ArrowLeft') handlePrev();
            if (e.key === 'ArrowRight') handleNext();
          }}
          className="w-full rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-5 sm:p-8 flex flex-col gap-6"
        >
          {/* Active Slide Content */}
          <div aria-live="polite" className="flex flex-col gap-6">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="flex flex-col gap-1.5 max-w-2xl">
                <h3 className="font-body text-xl sm:text-2xl font-bold leading-8 tracking-[-0.01em] text-light-on-surface">
                  {currentSlide.title}
                </h3>
                <p className="font-body text-[15px] leading-6 text-light-on-surface-variant text-pretty">
                  {currentSlide.description}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4 shrink-0">
                <span className="font-label text-xs font-medium tracking-[0.04em] text-light-primary">
                  {currentSlide.category}
                </span>
                <a
                  href={currentSlide.driveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    setDownloadNotice(
                      `Opened Google Drive folder for "${currentSlide.title}".`
                    )
                  }
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-light-primary text-light-on-primary font-body text-sm font-semibold hover:bg-light-primary-container transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  <span>Download Project</span>
                </a>
              </div>
            </div>

            {/* Slide Panels Grid */}
            <div
              className={`grid gap-6 ${
                comparisonMode === 'after'
                  ? 'grid-cols-1'
                  : 'grid-cols-1 md:grid-cols-2'
              }`}
            >
              {/* BEFORE Panel */}
              {comparisonMode === 'split' && (
                <div className="rounded-lg bg-light-surface-container-low p-4 border border-light-outline-variant flex flex-col gap-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center px-2.5 py-1 rounded-sm bg-light-secondary text-light-on-secondary font-label text-xs font-medium tracking-[0.04em]">
                      BEFORE
                    </span>
                    <span className="font-body text-[13px] text-light-on-surface-variant text-right">
                      {currentSlide.beforeCaption}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onInspectSlide(currentSlide, 'before')}
                    aria-label={`Inspect Before slide for ${currentSlide.title}`}
                    className="group relative overflow-hidden rounded border border-light-outline-variant bg-light-surface-container-lowest aspect-video cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                  >
                    <ResilientImage
                      src={currentSlide.beforeImage}
                      alt={currentSlide.beforeAlt}
                      fallbackTitle="Before Slide Preview"
                      className="w-full h-full object-contain bg-light-surface-container-lowest"
                    />
                    <span className="pointer-events-none absolute bottom-2.5 right-2.5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm bg-light-inverse-surface/85 text-light-inverse-on-surface font-label text-[11px] opacity-0 group-hover:opacity-100 transition-opacity duration-150">
                      <Maximize2 className="w-3 h-3" aria-hidden="true" />
                      <span>Zoom</span>
                    </span>
                  </button>
                </div>
              )}

              {/* AFTER Panel */}
              <div className="rounded-lg bg-light-surface-container-low p-4 border border-light-primary flex flex-col gap-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center px-2.5 py-1 rounded-sm bg-light-primary text-light-on-primary font-label text-xs font-medium tracking-[0.04em]">
                    AFTER
                  </span>
                  <span className="font-body text-[13px] text-light-on-surface-variant text-right">
                    {currentSlide.afterCaption}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => onInspectSlide(currentSlide, 'after')}
                  aria-label={`Inspect After slide for ${currentSlide.title}`}
                  className="group relative overflow-hidden rounded border border-light-outline-variant bg-light-surface-container-lowest aspect-video cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                >
                  <ResilientImage
                    src={currentSlide.afterImage}
                    alt={currentSlide.afterAlt}
                    fallbackTitle="After Slide Preview"
                    className="w-full h-full object-contain bg-light-surface-container-lowest"
                  />
                  <span className="pointer-events-none absolute bottom-2.5 right-2.5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm bg-light-inverse-surface/85 text-light-inverse-on-surface font-label text-[11px] opacity-0 group-hover:opacity-100 transition-opacity duration-150">
                    <Maximize2 className="w-3 h-3" aria-hidden="true" />
                    <span>Zoom</span>
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* Inline Download Status Banner */}
          {downloadNotice && (
            <div
              role="status"
              className="rounded-lg bg-light-surface-container-low border border-light-primary px-4 py-2.5 flex items-center justify-between gap-4"
            >
              <div className="flex items-center gap-2.5">
                <CheckCircle2
                  className="w-4 h-4 text-light-primary shrink-0"
                  aria-hidden="true"
                />
                <p className="font-body text-[13px] text-light-on-surface">
                  {downloadNotice}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setDownloadNotice(null)}
                aria-label="Dismiss notification"
                className="text-light-on-surface-variant hover:text-light-on-surface p-1 cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          )}

          {/* Carousel Controls */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-light-outline-variant">
            <div className="flex items-center gap-4">
              <div
                role="group"
                aria-label="Slide controls"
                className="flex items-center gap-2"
              >
                {TRANSFORMATION_SLIDES.map((slide, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => onChangeIndex(idx)}
                      aria-label={`Slide ${idx + 1}: ${slide.title}`}
                      aria-current={isActive ? 'true' : 'false'}
                      title={slide.title}
                      className={`h-2.5 rounded-full transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary ${
                        isActive
                          ? 'w-8 bg-light-primary'
                          : 'w-2.5 bg-light-outline-variant hover:bg-light-outline'
                      }`}
                    />
                  );
                })}
              </div>

              <span className="font-label text-xs font-medium text-light-on-surface-variant tabular-nums">
                {formatCounter(activeIndex + 1)} / {formatCounter(totalSlides)}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous slide"
                className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next slide"
                className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
