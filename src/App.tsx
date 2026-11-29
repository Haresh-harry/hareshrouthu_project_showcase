import { useState } from 'react';
import {
  HERO_FEATURED,
  TRANSFORMATION_SLIDES,
  type TransformationSlide,
} from './data/portfolioData';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { TransformationsCarousel } from './components/TransformationsCarousel';
import { ExperienceSection } from './components/ExperienceSection';
import { BioSection } from './components/BioSection';
import { Footer } from './components/Footer';
import { SlideLightbox, type LightboxFocus } from './components/SlideLightbox';

export default function App() {
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [lightboxState, setLightboxState] = useState<{
    slide: TransformationSlide;
    focus: LightboxFocus;
    isProjectSlide: boolean;
  } | null>(null);

  const handleOpenFeaturedLightbox = () => {
    setLightboxState({
      slide: {
        id: 'hero-featured',
        title: 'Featured Executive Transformation (BCG)',
        description:
          'Redesigned executive PowerPoint organizational chart slide built to BCG visual governance standards.',
        category: HERO_FEATURED.featuredLabel,
        driveUrl: TRANSFORMATION_SLIDES[1].driveUrl,
        beforeCaption: '',
        beforeImage: '',
        beforeAlt: '',
        afterCaption: 'BCG-standard executive layout',
        afterImage: HERO_FEATURED.featuredImage,
        afterAlt: HERO_FEATURED.featuredAlt,
      },
      focus: 'after',
      isProjectSlide: false,
    });
  };

  const handleInspectSlide = (
    slide: TransformationSlide,
    focus: LightboxFocus
  ) => {
    setLightboxState({
      slide,
      focus,
      isProjectSlide: true,
    });
  };

  const handlePrevLightboxProject = () => {
    const nextIdx =
      (activeSlideIndex - 1 + TRANSFORMATION_SLIDES.length) %
      TRANSFORMATION_SLIDES.length;
    setActiveSlideIndex(nextIdx);
    setLightboxState((prev) =>
      prev
        ? {
            ...prev,
            slide: TRANSFORMATION_SLIDES[nextIdx],
          }
        : null
    );
  };

  const handleNextLightboxProject = () => {
    const nextIdx = (activeSlideIndex + 1) % TRANSFORMATION_SLIDES.length;
    setActiveSlideIndex(nextIdx);
    setLightboxState((prev) =>
      prev
        ? {
            ...prev,
            slide: TRANSFORMATION_SLIDES[nextIdx],
          }
        : null
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface">
      <Header />

      <main id="top" className="flex-1">
        <HeroSection onOpenFeaturedLightbox={handleOpenFeaturedLightbox} />

        <TransformationsCarousel
          activeIndex={activeSlideIndex}
          onChangeIndex={setActiveSlideIndex}
          onInspectSlide={handleInspectSlide}
        />

        <ExperienceSection />

        <BioSection />
      </main>

      <Footer />

      <SlideLightbox
        slide={lightboxState?.slide ?? null}
        focus={lightboxState?.focus ?? 'split'}
        onChangeFocus={(focus) =>
          setLightboxState((prev) => (prev ? { ...prev, focus } : null))
        }
        onClose={() => setLightboxState(null)}
        hasProjectNavigation={lightboxState?.isProjectSlide ?? false}
        onPrevProject={handlePrevLightboxProject}
        onNextProject={handleNextLightboxProject}
      />
    </div>
  );
}
