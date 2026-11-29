import { Columns2 } from 'lucide-react';
import { HERO_FEATURED } from '../data/portfolioData';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onOpenFeaturedLightbox: () => void;
}

export function HeroSection({ onOpenFeaturedLightbox }: HeroSectionProps) {
  return (
    <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-12 lg:py-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        {/* Left Editorial Column */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <p className="font-label text-xs font-medium tracking-[0.04em] text-light-primary">
            {HERO_FEATURED.kicker}
          </p>

          <h1 className="font-headline text-[36px] leading-[42px] sm:text-[48px] sm:leading-[54px] lg:text-[64px] lg:leading-[70px] font-bold tracking-[-0.025em] text-light-on-surface text-balance">
            {HERO_FEATURED.headline}
          </h1>

          <p className="font-body text-base sm:text-lg leading-7 text-light-on-surface-variant max-w-prose text-pretty">
            {HERO_FEATURED.summary}
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="#transformations"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-light-secondary text-light-on-secondary font-body text-sm font-semibold hover:opacity-90 transition-opacity duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-secondary"
            >
              <Columns2 className="w-4 h-4" aria-hidden="true" />
              <span>Inspect Before &amp; After</span>
            </a>

            <a
              href="#experience"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-sm font-semibold hover:bg-light-surface-container transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              <span>View Credentials</span>
            </a>
          </div>
        </div>

        {/* Right Featured Transformation Showcase Card */}
        <div className="lg:col-span-5">
          <div className="rounded-xl bg-light-surface-container-low border border-light-outline-variant p-6 flex flex-col gap-4">
            <div className="flex items-center justify-between gap-2">
              <span className="font-label text-xs font-medium tracking-[0.04em] text-light-on-surface-variant">
                {HERO_FEATURED.featuredLabel}
              </span>
              <span className="font-label text-xs font-medium tracking-[0.04em] px-2.5 py-1 rounded-sm bg-light-surface-container-high text-light-on-surface border border-light-outline-variant">
                {HERO_FEATURED.featuredClient}
              </span>
            </div>

            <button
              type="button"
              onClick={onOpenFeaturedLightbox}
              aria-label="Inspect featured BCG transformation slide in full view"
              className="group relative overflow-hidden rounded-lg border border-light-outline-variant bg-light-surface-container-lowest aspect-video text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary cursor-pointer"
            >
              <ResilientImage
                src={HERO_FEATURED.featuredImage}
                alt={HERO_FEATURED.featuredAlt}
                fallbackTitle="Featured BCG Organizational Slide"
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
              />
              <span className="pointer-events-none absolute bottom-2.5 right-2.5 px-2.5 py-1 rounded-sm bg-light-inverse-surface/85 text-light-inverse-on-surface font-label text-[11px] opacity-0 group-hover:opacity-100 transition-opacity duration-150">
                Inspect slide
              </span>
            </button>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
              {HERO_FEATURED.highlights.map((item) => (
                <div
                  key={item.label}
                  className="rounded-md bg-light-surface-container-lowest p-4 border border-light-outline-variant"
                >
                  <p
                    className={`font-label text-xs font-medium tracking-[0.04em] ${
                      item.accent === 'primary'
                        ? 'text-light-primary'
                        : 'text-light-secondary'
                    }`}
                  >
                    {item.label}
                  </p>
                  <p className="font-body text-[13px] leading-5 text-light-on-surface-variant mt-0.5">
                    {item.sublabel}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
