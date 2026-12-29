import { COMPANY_METRICS, PROCESS_STEPS } from '../data/siteData';

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="w-full border-t border-white/[0.08] bg-[#1B1D1F] py-16 sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-6 lg:px-12">
        {/* Top Asymmetric Split: Company Narrative + Track Record */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-14">
          <div className="lg:col-span-6">
            <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-[#DF9E3A]">
              About Grove &amp; Gauge
            </p>
            <h2
              id="about-heading"
              className="mt-3 sm:mt-4 font-serif text-[clamp(1.85rem,3.4vw,3.1rem)] font-medium leading-[1.12] tracking-[-0.015em] text-[#F5F5F3]"
            >
              Built on clear numbers, steady supervision, and direct accountability.
            </h2>
            <p className="mt-5 sm:mt-6 max-w-[54ch] text-[15px] leading-[1.7] text-[#C8CCD0] sm:text-[16px]">
              Founded in 2002, Grove &amp; Gauge serves commercial property owners, industrial
              operators, and regional architects across the greater Riverside corridor. Every
              project is led by a dedicated superintendent and estimator from preconstruction
              through commissioning—so the budget approved on day one holds through handover.
            </p>
          </div>

          <div className="lg:col-span-5 lg:col-start-8">
            <dl className="grid grid-cols-1 gap-x-8 gap-y-8 border-t border-white/[0.1] pt-8 sm:grid-cols-2 sm:gap-y-10">
              {COMPANY_METRICS.map((metric) => (
                <div key={metric.label} className="border-b border-white/[0.08] pb-5 sm:pb-6">
                  <dt className="font-serif text-[clamp(2rem,3vw,2.75rem)] font-medium leading-none tabular-nums text-[#F2A93B]">
                    {metric.value}
                  </dt>
                  <dd className="mt-3 text-[13px] leading-[1.5] text-[#C2C6CB]">{metric.label}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {/* 3-Step Delivery Method */}
        <div className="mt-20 border-t border-white/[0.08] pt-14">
          <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#9EA3A9]">
            How We Deliver
          </p>

          <div className="mt-8 grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-12">
            {PROCESS_STEPS.map((step) => (
              <div key={step.number} className="border-t border-white/[0.12] pt-6">
                <span className="font-sans text-[12px] font-semibold tracking-[0.14em] tabular-nums text-[#DF9E3A]">
                  {step.number}
                </span>
                <h3 className="mt-3 font-serif text-[22px] font-medium leading-[1.25] text-[#F5F5F3]">
                  {step.title}
                </h3>
                <p className="mt-3 text-[14px] leading-[1.7] text-[#BFC3C8]">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
