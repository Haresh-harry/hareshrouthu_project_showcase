import { useState } from 'react';
import { Check, Copy, Mail } from 'lucide-react';
import { BIO_DATA } from '../data/portfolioData';
import { ResilientImage } from './ResilientImage';

export function BioSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(BIO_DATA.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="bio"
      className="bg-light-surface-container-low border-t border-light-outline-variant py-14 lg:py-16"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col sm:flex-row items-start gap-6 sm:gap-8 lg:gap-10">
          {/* Small Portrait on LHS */}
          <div className="w-36 sm:w-44 md:w-48 shrink-0">
            <div className="overflow-hidden rounded-xl border border-light-outline-variant bg-light-surface-container-lowest aspect-[3/4]">
              <ResilientImage
                src={BIO_DATA.portraitUrl}
                alt={BIO_DATA.portraitAlt}
                fallbackTitle="Haresh Routhu"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>

          {/* Editorial Bio & Contact on RHS beside the portrait */}
          <div className="flex-1 min-w-0 flex flex-col gap-5">
            <span className="font-label text-xs font-medium tracking-[0.04em] text-light-secondary">
              {BIO_DATA.kicker}
            </span>

            <h2 className="font-headline text-[30px] leading-[36px] sm:text-[40px] sm:leading-[46px] lg:text-[48px] lg:leading-[54px] font-bold tracking-[-0.02em] text-light-on-surface text-balance">
              {BIO_DATA.headline}
            </h2>

            <p className="font-body text-base sm:text-lg leading-7 text-light-on-surface-variant max-w-prose text-pretty">
              {BIO_DATA.paragraphs[0]}
            </p>

            <p className="font-body text-[15px] leading-6 text-light-on-surface-variant max-w-prose text-pretty">
              {BIO_DATA.paragraphs[1]}
            </p>

            <div
              id="contact"
              className="flex flex-wrap items-center gap-4 pt-3 scroll-mt-24"
            >
              <a
                href={`mailto:${BIO_DATA.email}`}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-light-primary text-light-on-primary font-body text-sm font-semibold hover:bg-light-primary-container transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                <span>Email Haresh</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-sm font-semibold hover:bg-light-surface-container transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-light-primary" aria-hidden="true" />
                    <span>Copied Email</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-light-on-surface-variant" aria-hidden="true" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>

              <span className="font-label text-xs font-medium text-light-on-surface-variant tabular-nums">
                {BIO_DATA.email} · {BIO_DATA.phone}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
