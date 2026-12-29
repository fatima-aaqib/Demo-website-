import { ArrowRight } from 'lucide-react';
import { HERO_IMAGE } from '../data/siteData';
import { SafeImage } from './SafeImage';

interface HeroSectionProps {
  onExploreServices: () => void;
}

export function HeroSection({ onExploreServices }: HeroSectionProps) {
  return (
    <section
      id="home"
      aria-label="Hero"
      className="relative isolate flex min-h-[540px] sm:min-h-[600px] md:min-h-[calc(100svh-72px)] lg:max-h-[820px] w-full items-end md:items-center overflow-hidden bg-[#191B1D]"
    >
      {/* Full-bleed Construction Sunset Photography */}
      <div className="absolute inset-0 -z-20">
        <SafeImage
          src={HERO_IMAGE}
          alt="Construction superintendent overlooking a commercial steel-frame structure and tower crane at golden hour sunset"
          className="h-full w-full object-cover object-[76%_30%] sm:object-[72%_center] md:object-center"
        />
      </div>

      {/* Measured Charcoal Contrast Scrim: vertical readability on mobile, left-to-right on desktop */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-t from-[#191B1D] via-[#191B1D]/78 to-[#191B1D]/35 md:bg-gradient-to-r md:from-[#191B1D] md:via-[#191B1D]/82 md:to-[#191B1D]/15"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-t from-[#191B1D]/85 via-transparent to-[#191B1D]/35 md:from-[#191B1D]/70 md:to-[#191B1D]/25"
      />

      {/* Editorial Foreground Content */}
      <div className="mx-auto w-full max-w-[1400px] px-5 pb-14 pt-28 sm:px-6 sm:py-24 lg:px-12 lg:py-28">
        <div className="max-w-[540px]">
          <h1 className="font-serif text-[clamp(2.25rem,5vw,4.25rem)] font-medium leading-[1.08] tracking-[-0.015em] text-[#F5F5F3]">
            Construction
            <br />
            Partners for
            <br />
            <span className="text-[#F2A93B]">Lasting Spaces</span>
          </h1>

          <p className="mt-5 sm:mt-7 max-w-[430px] text-[15px] leading-[1.6] text-[#D7DADF] sm:text-[17px]">
            A construction contractor delivering commercial and industrial spaces built to perform.
          </p>

          <div className="mt-8 sm:mt-10">
            <button
              type="button"
              onClick={onExploreServices}
              className="group inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-3 rounded-[2px] bg-[#F2A93B] px-7 py-3.5 text-[14px] font-semibold text-[#181A1C] transition-colors duration-150 hover:bg-[#F6BA5C] whitespace-nowrap cursor-pointer"
            >
              <span>Explore Our Services</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                strokeWidth={2}
              />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
