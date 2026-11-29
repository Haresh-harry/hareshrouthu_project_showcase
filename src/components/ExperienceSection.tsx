import { GraduationCap, PenTool } from 'lucide-react';
import { CREDENTIAL_CARDS } from '../data/portfolioData';

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-14 lg:py-16"
    >
      <div className="flex flex-col gap-8">
        <div className="flex flex-col gap-2 max-w-2xl">
          <span className="font-label text-xs font-medium tracking-[0.04em] text-light-primary">
            BACKGROUND &amp; CREDENTIALS
          </span>
          <h2 className="font-headline text-[30px] leading-[36px] sm:text-[40px] sm:leading-[46px] lg:text-[48px] lg:leading-[54px] font-bold tracking-[-0.02em] text-light-on-surface text-balance">
            Experience &amp; Field of Study
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 items-stretch">
          {CREDENTIAL_CARDS.map((card) => {
            const isSecondary = card.accent === 'secondary';
            return (
              <article
                key={card.title}
                className="h-full p-6 sm:p-8 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant flex flex-col justify-between gap-6"
              >
                <div className="flex flex-col gap-4">
                  <header className="flex items-center justify-between gap-4">
                    <p
                      className={`font-label text-xs font-medium tracking-[0.04em] ${
                        isSecondary ? 'text-light-secondary' : 'text-light-primary'
                      }`}
                    >
                      {card.kicker}
                    </p>
                    {card.icon === 'design' ? (
                      <PenTool
                        className="w-5 h-5 text-light-secondary shrink-0"
                        aria-hidden="true"
                      />
                    ) : (
                      <GraduationCap
                        className="w-5 h-5 text-light-primary shrink-0"
                        aria-hidden="true"
                      />
                    )}
                  </header>

                  <h3 className="font-headline text-2xl sm:text-[32px] sm:leading-[40px] font-bold tracking-[-0.015em] text-light-on-surface">
                    {card.title}
                  </h3>

                  <p className="font-body text-[15px] leading-6 text-light-on-surface-variant text-pretty">
                    {card.description}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 pt-4 border-t border-light-outline-variant font-label text-xs font-medium text-light-on-surface">
                  {card.skills.map((skill, idx) => (
                    <span key={skill} className="inline-flex items-center gap-3">
                      {idx > 0 && (
                        <span aria-hidden="true" className="text-light-outline">
                          ·
                        </span>
                      )}
                      <span>{skill}</span>
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
