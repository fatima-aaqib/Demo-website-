import { useState } from 'react';
import { ArrowRight, Building2, HardHat, Layers, Wrench } from 'lucide-react';
import { SERVICES, SERVICES_IMAGE, type ServiceItem } from '../data/siteData';
import { SafeImage } from './SafeImage';

interface ServicesSectionProps {
  onSelectServiceInquiry: (serviceTitle: string) => void;
}

function ServiceIcon({ iconKey }: { iconKey: ServiceItem['iconKey'] }) {
  const props = { className: 'h-9 w-9 text-[#F2A93B]', strokeWidth: 1.4 };
  switch (iconKey) {
    case 'building':
      return <Building2 {...props} />;
    case 'wrench':
      return <Wrench {...props} />;
    case 'layers':
      return <Layers {...props} />;
    case 'hardhat':
      return <HardHat {...props} />;
  }
}

export function ServicesSection({ onSelectServiceInquiry }: ServicesSectionProps) {
  const [selectedId, setSelectedId] = useState<string>(SERVICES[0].id);
  const activeService = SERVICES.find((s) => s.id === selectedId) ?? SERVICES[0];

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative isolate w-full overflow-hidden border-t border-white/[0.06] bg-[#1C1E20]"
    >
      {/* Background Architectural Dusk Exterior */}
      <div className="relative">
        <div className="absolute inset-0 -z-20">
          <SafeImage
            src={SERVICES_IMAGE}
            alt="Contemporary commercial office building with dark metal panels and illuminated glass facade at dusk"
            className="h-full w-full object-cover object-[78%_30%]"
          />
        </div>
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-r from-[#1A1C1E] via-[#1A1C1E]/86 to-[#1A1C1E]/30"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-t from-[#1A1C1E] via-[#1A1C1E]/35 to-[#1A1C1E]/55"
        />

        <div className="mx-auto max-w-[1400px] px-5 pb-12 pt-16 sm:px-6 sm:pt-20 lg:px-12 lg:pb-16 lg:pt-28">
          {/* Editorial Heading matching sample window 2 */}
          <div className="max-w-[560px]">
            <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-[#DF9E3A]">
              Our Services
            </p>
            <h2
              id="services-heading"
              className="mt-3 sm:mt-4 font-serif text-[clamp(2rem,3.9vw,3.5rem)] font-medium leading-[1.1] tracking-[-0.015em] text-[#F5F5F3]"
            >
              Commercial
              <br />
              Construction
            </h2>
            <p className="mt-4 sm:mt-5 max-w-[440px] text-[15px] leading-[1.65] text-[#D1D4D8] sm:text-[16px]">
              Comprehensive construction services for commercial properties, from planning through
              delivery.
            </p>
          </div>

          {/* 4-Column Dark Matte Card Row matching sample window 2 */}
          <div
            role="tablist"
            aria-label="Construction services"
            className="mt-10 sm:mt-14 grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4"
          >
            {SERVICES.map((service) => {
              const isSelected = service.id === selectedId;
              return (
                <button
                  key={service.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls={`service-panel-${service.id}`}
                  onClick={() => setSelectedId(service.id)}
                  className={`group flex min-h-[148px] sm:min-h-[168px] flex-col justify-between rounded-[2px] border p-5 sm:p-6 text-left backdrop-blur-sm transition-all duration-150 cursor-pointer ${
                    isSelected
                      ? 'border-[#F2A93B] bg-[#242629]/95'
                      : 'border-white/[0.15] bg-[#202225]/88 hover:border-white/30 hover:bg-[#25282B]/92'
                  }`}
                >
                  <div>
                    <ServiceIcon iconKey={service.iconKey} />
                    <h3 className="mt-4 sm:mt-5 font-sans text-[16px] sm:text-[17px] font-medium leading-[1.3] text-[#F5F5F3]">
                      {service.shortTitle}
                    </h3>
                  </div>

                  <div className="mt-4 sm:mt-5 flex items-center justify-between gap-2">
                    <ArrowRight
                      className={`h-4 w-4 transition-transform duration-150 shrink-0 ${
                        isSelected
                          ? 'translate-x-1 text-[#F2A93B]'
                          : 'text-[#C6C9CE] group-hover:translate-x-1 group-hover:text-[#F2A93B]'
                      }`}
                      strokeWidth={1.75}
                    />
                    {isSelected && (
                      <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#F2A93B] whitespace-nowrap">
                        Selected
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Expanded Service Scope Panel (zero dead clicks) */}
      <div className="border-t border-white/[0.08] bg-[#16181A]">
        <div
          id={`service-panel-${activeService.id}`}
          role="tabpanel"
          aria-live="polite"
          className="mx-auto max-w-[1400px] px-5 py-10 sm:px-6 sm:py-12 lg:px-12 lg:py-14"
        >
          <div className="grid grid-cols-1 gap-8 sm:gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#DF9E3A]">
                Service Scope
              </p>
              <h3 className="mt-2 font-serif text-[24px] sm:text-[28px] font-medium text-[#F5F5F3]">
                {activeService.title}
              </h3>
              <p className="mt-3 text-[15px] leading-[1.65] text-[#C6C9CE]">
                {activeService.summary}
              </p>

              <div className="mt-6 sm:mt-7 divide-y divide-white/[0.08] border-y border-white/[0.08] text-[14px]">
                <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between sm:gap-4 py-3">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#DF9E3A]">
                    Typical Schedule
                  </span>
                  <span className="tabular-nums text-[#E9EAEB]">{activeService.timeline}</span>
                </div>
                <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between sm:gap-4 py-3">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#DF9E3A]">
                    Footprint
                  </span>
                  <span className="tabular-nums text-[#E9EAEB]">{activeService.typicalScope}</span>
                </div>
                <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-4 py-3">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#DF9E3A] shrink-0">
                    Best Fit
                  </span>
                  <span className="sm:text-right text-[#E9EAEB]">{activeService.projectFit}</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 lg:col-start-7 flex flex-col justify-between h-full">
              <div>
                <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#9EA3A9]">
                  Core Deliverables
                </p>
                <ul className="mt-4 sm:mt-5 grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2">
                  {activeService.deliverables.map((item, idx) => (
                    <li
                      key={item}
                      className="border-t border-white/[0.08] pt-3 text-[14px] leading-[1.55] text-[#DCE0E4]"
                    >
                      <span className="mr-2 font-medium tabular-nums text-[#DF9E3A]">
                        0{idx + 1}.
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 sm:mt-9 pt-2">
                <button
                  type="button"
                  onClick={() => onSelectServiceInquiry(activeService.title)}
                  className="group inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2.5 rounded-[2px] border border-[#F2A93B] bg-transparent px-6 py-2.5 text-[14px] font-semibold text-[#F2A93B] transition-colors duration-150 hover:bg-[#F2A93B] hover:text-[#181A1C] whitespace-nowrap cursor-pointer"
                >
                  <span className="truncate">Discuss {activeService.shortTitle}</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1 shrink-0"
                    strokeWidth={2}
                  />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
