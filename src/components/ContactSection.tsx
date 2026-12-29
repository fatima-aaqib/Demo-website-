import { useEffect, useState, type FormEvent } from 'react';
import { ArrowRight, CheckCircle2, Mail, MapPin, Phone } from 'lucide-react';
import { CONTACT_INFO, SERVICES } from '../data/siteData';

interface ContactSectionProps {
  preferredService: string;
}

interface FormValues {
  name: string;
  company: string;
  email: string;
  phone: string;
  service: string;
  timeline: string;
  details: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  details?: string;
}

const SERVICE_OPTIONS = [
  ...SERVICES.map((s) => s.title),
  'General Commercial Inquiry',
];

const TIMELINE_OPTIONS = [
  'Immediate (0–2 months)',
  'Near-term (3–6 months)',
  'Planning (6–12 months)',
  'Budgeting / Feasibility',
];

export function ContactSection({ preferredService }: ContactSectionProps) {
  const [values, setValues] = useState<FormValues>({
    name: '',
    company: '',
    email: '',
    phone: '',
    service: preferredService || SERVICE_OPTIONS[0],
    timeline: TIMELINE_OPTIONS[1],
    details: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState<boolean>(false);

  useEffect(() => {
    if (preferredService) {
      setValues((prev) => ({ ...prev, service: preferredService }));
      setSubmitted(false);
    }
  }, [preferredService]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!values.name.trim()) {
      nextErrors.name = 'Please enter your full name.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!values.email.trim() || !emailPattern.test(values.email.trim())) {
      nextErrors.email = 'Please enter a valid work email address.';
    }
    if (values.details.trim().length < 12) {
      nextErrors.details = 'Please share a brief overview of your project scope.';
    }
    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setValues({
      name: '',
      company: '',
      email: '',
      phone: '',
      service: SERVICE_OPTIONS[0],
      timeline: TIMELINE_OPTIONS[1],
      details: '',
    });
    setErrors({});
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="w-full border-t border-white/[0.08] bg-[#202224] py-16 sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-6 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-14">
          {/* Left Office Details Column */}
          <div className="lg:col-span-5">
            <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-[#DF9E3A]">
              Contact Us
            </p>
            <h2
              id="contact-heading"
              className="mt-3 sm:mt-4 font-serif text-[clamp(1.85rem,3.3vw,3rem)] font-medium leading-[1.12] tracking-[-0.015em] text-[#F5F5F3]"
            >
              Discuss Your Next Build
            </h2>
            <p className="mt-4 sm:mt-5 max-w-[42ch] text-[15px] leading-[1.7] text-[#C8CCD0]">
              Share your site details, drawings, or preliminary timeline. Our estimating team
              responds within one business day to arrange a site walk or budget review.
            </p>

            <div className="mt-8 sm:mt-10 space-y-5 border-t border-white/[0.1] pt-7 sm:pt-8 text-[14px]">
              <a
                href={`tel:${CONTACT_INFO.phone.replace(/[^\d+]/g, '')}`}
                className="flex min-h-[40px] items-center gap-3.5 text-[#E4E6E9] transition-colors hover:text-[#F2A93B]"
              >
                <Phone className="h-4 w-4 text-[#DF9E3A] shrink-0" strokeWidth={1.75} />
                <span className="tabular-nums">{CONTACT_INFO.phone}</span>
              </a>

              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="flex min-h-[40px] items-center gap-3.5 break-all text-[#E4E6E9] transition-colors hover:text-[#F2A93B]"
              >
                <Mail className="h-4 w-4 text-[#DF9E3A] shrink-0" strokeWidth={1.75} />
                <span>{CONTACT_INFO.email}</span>
              </a>

              <div className="flex items-start gap-3.5 text-[#C8CCD0]">
                <MapPin className="mt-0.5 h-4 w-4 text-[#DF9E3A] shrink-0" strokeWidth={1.75} />
                <div>
                  <p>{CONTACT_INFO.addressLineOne}</p>
                  <p>{CONTACT_INFO.addressLineTwo}</p>
                  <p className="mt-1.5 text-[13px] text-[#9EA3A9]">{CONTACT_INFO.hours}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Validated Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-[2px] border border-white/[0.12] bg-[#191B1D] p-5 sm:p-8 lg:p-10">
              {submitted ? (
                <div className="py-6" role="status" aria-live="polite">
                  <CheckCircle2 className="h-10 w-10 text-[#F2A93B]" strokeWidth={1.5} />
                  <h3 className="mt-5 font-serif text-[26px] sm:text-[28px] font-medium text-[#F5F5F3]">
                    Inquiry Received
                  </h3>
                  <p className="mt-3 max-w-lg text-[15px] leading-[1.65] text-[#C8CCD0]">
                    Thank you, {values.name}. Your inquiry for{' '}
                    <span className="text-[#F5F5F3]">{values.service}</span> has been logged for
                    review. Our estimating desk will follow up at{' '}
                    <span className="text-[#F5F5F3] break-all">{values.email}</span> within one business day.
                  </p>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="mt-8 inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center rounded-[2px] border border-white/20 px-5 py-2.5 text-[14px] font-medium text-[#F5F5F3] transition-colors hover:border-[#F2A93B] hover:text-[#F2A93B] cursor-pointer"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5 sm:space-y-6">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-[12px] font-semibold uppercase tracking-[0.12em] text-[#C8CCD0]"
                      >
                        Full Name <span className="text-[#F2A93B]">*</span>
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        autoComplete="name"
                        value={values.name}
                        onChange={(e) => setValues((prev) => ({ ...prev, name: e.target.value }))}
                        placeholder="Jordan Alvarez"
                        className={`mt-2 min-h-[46px] w-full rounded-[2px] border bg-[#212326] px-4 py-3 text-base sm:text-[14px] text-[#F5F5F3] placeholder-[#7B8086] transition-colors focus:border-[#F2A93B] focus:outline-none ${
                          errors.name ? 'border-[#E06C5E]' : 'border-white/[0.14]'
                        }`}
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-[12px] text-[#F08C80]">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-company"
                        className="block text-[12px] font-semibold uppercase tracking-[0.12em] text-[#C8CCD0]"
                      >
                        Company / Organization
                      </label>
                      <input
                        id="contact-company"
                        name="company"
                        type="text"
                        autoComplete="organization"
                        value={values.company}
                        onChange={(e) =>
                          setValues((prev) => ({ ...prev, company: e.target.value }))
                        }
                        placeholder="Mercer Properties"
                        className="mt-2 min-h-[46px] w-full rounded-[2px] border border-white/[0.14] bg-[#212326] px-4 py-3 text-base sm:text-[14px] text-[#F5F5F3] placeholder-[#7B8086] transition-colors focus:border-[#F2A93B] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6">
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-[12px] font-semibold uppercase tracking-[0.12em] text-[#C8CCD0]"
                      >
                        Work Email <span className="text-[#F2A93B]">*</span>
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        value={values.email}
                        onChange={(e) => setValues((prev) => ({ ...prev, email: e.target.value }))}
                        placeholder="jordan@company.com"
                        className={`mt-2 min-h-[46px] w-full rounded-[2px] border bg-[#212326] px-4 py-3 text-base sm:text-[14px] text-[#F5F5F3] placeholder-[#7B8086] transition-colors focus:border-[#F2A93B] focus:outline-none ${
                          errors.email ? 'border-[#E06C5E]' : 'border-white/[0.14]'
                        }`}
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-[12px] text-[#F08C80]">{errors.email}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-[12px] font-semibold uppercase tracking-[0.12em] text-[#C8CCD0]"
                      >
                        Phone
                      </label>
                      <input
                        id="contact-phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        value={values.phone}
                        onChange={(e) => setValues((prev) => ({ ...prev, phone: e.target.value }))}
                        placeholder="(555) 000-0000"
                        className="mt-2 min-h-[46px] w-full rounded-[2px] border border-white/[0.14] bg-[#212326] px-4 py-3 text-base sm:text-[14px] tabular-nums text-[#F5F5F3] placeholder-[#7B8086] transition-colors focus:border-[#F2A93B] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6">
                    <div>
                      <label
                        htmlFor="contact-service"
                        className="block text-[12px] font-semibold uppercase tracking-[0.12em] text-[#C8CCD0]"
                      >
                        Service Type
                      </label>
                      <select
                        id="contact-service"
                        name="service"
                        value={values.service}
                        onChange={(e) =>
                          setValues((prev) => ({ ...prev, service: e.target.value }))
                        }
                        className="mt-2 min-h-[46px] w-full rounded-[2px] border border-white/[0.14] bg-[#212326] px-4 py-3 text-base sm:text-[14px] text-[#F5F5F3] transition-colors focus:border-[#F2A93B] focus:outline-none"
                      >
                        {SERVICE_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-timeline"
                        className="block text-[12px] font-semibold uppercase tracking-[0.12em] text-[#C8CCD0]"
                      >
                        Target Start
                      </label>
                      <select
                        id="contact-timeline"
                        name="timeline"
                        value={values.timeline}
                        onChange={(e) =>
                          setValues((prev) => ({ ...prev, timeline: e.target.value }))
                        }
                        className="mt-2 min-h-[46px] w-full rounded-[2px] border border-white/[0.14] bg-[#212326] px-4 py-3 text-base sm:text-[14px] text-[#F5F5F3] transition-colors focus:border-[#F2A93B] focus:outline-none"
                      >
                        {TIMELINE_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-details"
                      className="block text-[12px] font-semibold uppercase tracking-[0.12em] text-[#C8CCD0]"
                    >
                      Project Overview <span className="text-[#F2A93B]">*</span>
                    </label>
                    <textarea
                      id="contact-details"
                      name="details"
                      rows={4}
                      required
                      value={values.details}
                      onChange={(e) => setValues((prev) => ({ ...prev, details: e.target.value }))}
                      placeholder="Location, approximate square footage, building type, and key goals..."
                      className={`mt-2 w-full resize-y rounded-[2px] border bg-[#212326] px-4 py-3 text-base sm:text-[14px] leading-[1.6] text-[#F5F5F3] placeholder-[#7B8086] transition-colors focus:border-[#F2A93B] focus:outline-none ${
                        errors.details ? 'border-[#E06C5E]' : 'border-white/[0.14]'
                      }`}
                    />
                    {errors.details && (
                      <p className="mt-1.5 text-[12px] text-[#F08C80]">{errors.details}</p>
                    )}
                  </div>

                  <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-[12px] text-[#9EA3A9] text-center sm:text-left">
                      Demo submission — no external email is sent.
                    </p>
                    <button
                      type="submit"
                      className="group inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2.5 rounded-[2px] bg-[#F2A93B] px-7 py-3 text-[14px] font-semibold text-[#181A1C] transition-colors hover:bg-[#F6BA5C] whitespace-nowrap cursor-pointer"
                    >
                      <span>Send Project Inquiry</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                        strokeWidth={2}
                      />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
