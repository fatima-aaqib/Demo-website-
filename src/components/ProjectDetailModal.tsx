import { useEffect } from 'react';
import { ArrowRight, X } from 'lucide-react';
import type { ProjectItem } from '../data/siteData';
import { SafeImage } from './SafeImage';

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onRequestSimilar: (projectTitle: string) => void;
}

export function ProjectDetailModal({
  project,
  onClose,
  onRequestSimilar,
}: ProjectDetailModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/80 p-0 sm:p-6 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative max-h-[100dvh] sm:max-h-[90vh] w-full max-w-[920px] overflow-y-auto rounded-none sm:rounded-[2px] border border-white/[0.12] bg-[#1C1E20] text-[#E6E7E8] shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-white/[0.08] bg-[#1C1E20]/95 px-5 sm:px-6 py-3.5 sm:py-4 backdrop-blur-sm">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#DF9E3A] truncate pr-4">
            {project.kicker} · {project.specs.completed}
          </p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex h-11 w-11 sm:h-10 sm:w-10 items-center justify-center rounded-[2px] border border-white/[0.12] text-[#D1D4D8] transition-colors hover:border-white/30 hover:text-[#F5F5F3] shrink-0 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="aspect-[4/3] sm:aspect-[16/9] w-full overflow-hidden bg-[#141618]">
          <SafeImage src={project.image} alt={project.imageAlt} className="h-full w-full object-cover" />
        </div>

        <div className="p-5 sm:p-8 lg:p-10">
          <h2
            id="project-modal-title"
            className="font-serif text-[clamp(1.65rem,3vw,2.5rem)] font-medium leading-[1.15] text-[#F5F5F3]"
          >
            {project.title}
          </h2>
          <p className="mt-3 max-w-2xl text-[15px] leading-[1.65] text-[#C8CCD0]">
            {project.description}
          </p>

          <dl className="mt-7 sm:mt-8 grid grid-cols-2 gap-x-5 gap-y-4 border-y border-white/[0.1] py-5 sm:grid-cols-3 lg:grid-cols-6">
            {[
              ['Type', project.specs.type],
              ['Scope', project.specs.scope],
              ['Location', project.specs.location],
              ['Size', project.specs.size],
              ['Duration', project.specs.duration],
              ['Completed', project.specs.completed],
            ].map(([label, value]) => (
              <div key={label}>
                <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#DF9E3A]">
                  {label}
                </dt>
                <dd className="mt-1 text-[14px] tabular-nums text-[#ECEEEF]">{value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-7 sm:mt-8 grid grid-cols-1 gap-7 sm:gap-8 md:grid-cols-2">
            <div>
              <h3 className="font-sans text-[12px] font-semibold uppercase tracking-[0.14em] text-[#9EA3A9]">
                Project Challenge
              </h3>
              <p className="mt-2.5 text-[14px] leading-[1.7] text-[#D1D4D8]">{project.challenge}</p>
            </div>
            <div>
              <h3 className="font-sans text-[12px] font-semibold uppercase tracking-[0.14em] text-[#9EA3A9]">
                Delivery Outcome
              </h3>
              <p className="mt-2.5 text-[14px] leading-[1.7] text-[#D1D4D8]">{project.outcome}</p>
            </div>
          </div>

          <div className="mt-7 sm:mt-8">
            <h3 className="font-sans text-[12px] font-semibold uppercase tracking-[0.14em] text-[#9EA3A9]">
              Scope Highlights
            </h3>
            <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {project.highlights.map((highlight, idx) => (
                <li
                  key={highlight}
                  className="border-t border-white/[0.08] pt-2.5 text-[14px] text-[#DCE0E4]"
                >
                  <span className="mr-2 tabular-nums text-[#DF9E3A]">0{idx + 1}.</span>
                  {highlight}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 sm:mt-10 flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4 border-t border-white/[0.08] pt-6">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex min-h-[48px] sm:min-h-[44px] w-full sm:w-auto items-center justify-center px-4 py-2 text-[14px] font-medium text-[#C5C8CC] transition-colors hover:text-[#F5F5F3] cursor-pointer"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onRequestSimilar(project.specs.scope);
              }}
              className="group inline-flex min-h-[48px] sm:min-h-[44px] w-full sm:w-auto items-center justify-center gap-2.5 rounded-[2px] bg-[#F2A93B] px-6 py-2.5 text-[14px] font-semibold text-[#181A1C] transition-colors hover:bg-[#F6BA5C] cursor-pointer"
            >
              <span>Discuss a Similar Project</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                strokeWidth={2}
              />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
