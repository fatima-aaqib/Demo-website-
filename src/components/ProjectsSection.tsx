import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/siteData';
import { SafeImage } from './SafeImage';

interface ProjectsSectionProps {
  onOpenProjectModal: (project: ProjectItem) => void;
}

type CategoryFilter = 'All' | ProjectItem['category'];

const FILTER_OPTIONS: CategoryFilter[] = ['All', 'Commercial', 'Industrial', 'Medical'];

export function ProjectsSection({ onOpenProjectModal }: ProjectsSectionProps) {
  const [filter, setFilter] = useState<CategoryFilter>('All');
  const [activeId, setActiveId] = useState<string>(PROJECTS[0].id);

  const visibleProjects =
    filter === 'All' ? PROJECTS : PROJECTS.filter((project) => project.category === filter);

  const activeProject =
    visibleProjects.find((project) => project.id === activeId) ?? visibleProjects[0];

  const handleFilterChange = (nextFilter: CategoryFilter) => {
    setFilter(nextFilter);
    const matching =
      nextFilter === 'All' ? PROJECTS : PROJECTS.filter((project) => project.category === nextFilter);
    if (matching.length > 0 && !matching.some((project) => project.id === activeId)) {
      setActiveId(matching[0].id);
    }
  };

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="w-full border-t border-white/[0.08] bg-[#1F2123]"
    >
      {/* Full-bleed Split Showcase matching sample window 3 */}
      <div className="grid w-full grid-cols-1 items-stretch bg-[#212325] lg:grid-cols-12">
        {/* Left Charcoal Spec Panel aligned to container margin on wide screens */}
        <div className="order-2 flex flex-col justify-center bg-[#212325] px-5 py-12 sm:px-6 sm:py-16 lg:order-1 lg:col-span-5 lg:py-24 lg:pl-[max(3rem,calc((100vw-1400px)/2+3rem))] lg:pr-12">
          <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-[#DF9E3A]">
            {activeProject.kicker}
          </p>

          <h2
            id="projects-heading"
            className="mt-3 sm:mt-4 font-serif text-[clamp(1.95rem,3.4vw,3.15rem)] font-medium leading-[1.12] tracking-[-0.015em] text-[#F5F5F3]"
          >
            {activeProject.titleLineOne}
            <br />
            {activeProject.titleLineTwo}
          </h2>

          <p className="mt-4 sm:mt-5 max-w-[400px] text-[15px] leading-[1.65] text-[#C8CCD0]">
            {activeProject.description}
          </p>

          {/* Hairline-Divided Project Spec Rows (Zero Pills) */}
          <dl className="mt-8 sm:mt-10 divide-y divide-white/[0.1] border-t border-white/[0.1] text-[14px]">
            <div className="grid grid-cols-[88px_1fr] sm:grid-cols-[110px_1fr] items-center gap-2 py-3.5">
              <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#DF9E3A]">
                Type
              </dt>
              <dd className="text-[#ECEEEF]">{activeProject.specs.type}</dd>
            </div>
            <div className="grid grid-cols-[88px_1fr] sm:grid-cols-[110px_1fr] items-center gap-2 py-3.5">
              <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#DF9E3A]">
                Scope
              </dt>
              <dd className="text-[#ECEEEF]">{activeProject.specs.scope}</dd>
            </div>
            <div className="grid grid-cols-[88px_1fr] sm:grid-cols-[110px_1fr] items-center gap-2 py-3.5">
              <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#DF9E3A]">
                Location
              </dt>
              <dd className="text-[#ECEEEF]">{activeProject.specs.location}</dd>
            </div>
          </dl>

          <div className="mt-7 sm:mt-9">
            <button
              type="button"
              onClick={() => onOpenProjectModal(activeProject)}
              className="group inline-flex min-h-[44px] items-center gap-2.5 text-[14px] font-semibold text-[#F2A93B] transition-colors hover:text-[#F6BA5C] cursor-pointer"
            >
              <span>View Project Details</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                strokeWidth={2}
              />
            </button>
          </div>
        </div>

        {/* Right Edge-to-Edge Project Photograph (first on mobile) */}
        <div className="relative order-1 aspect-[4/3] w-full overflow-hidden sm:aspect-[16/10] lg:order-2 lg:col-span-7 lg:aspect-auto lg:min-h-[580px]">
          <SafeImage
            src={activeProject.image}
            alt={activeProject.imageAlt}
            className="h-full w-full object-cover"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 hidden w-20 bg-gradient-to-r from-[#212325] to-transparent lg:block"
          />
        </div>
      </div>

      {/* Interactive Portfolio Index & Category Filter */}
      <div className="border-t border-white/[0.08] bg-[#191B1D]">
        <div className="mx-auto max-w-[1400px] px-5 py-8 sm:px-6 lg:px-12">
          <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#9EA3A9]">
              Selected Portfolio
            </span>

            {/* Functional Category Filter Tabs */}
            <div
              role="group"
              aria-label="Filter projects by sector"
              className="inline-flex flex-wrap items-center gap-1 rounded-[2px] border border-white/[0.1] bg-[#202225] p-1"
            >
              {FILTER_OPTIONS.map((option) => {
                const isActive = filter === option;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => handleFilterChange(option)}
                    className={`rounded-[2px] px-3.5 py-1.5 text-[12px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-[#F2A93B] text-[#181A1C]'
                        : 'text-[#C5C8CC] hover:text-[#F5F5F3]'
                    }`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
            {visibleProjects.map((project) => {
              const isSelected = project.id === activeProject.id;
              return (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => setActiveId(project.id)}
                  className={`group flex flex-col justify-between border-t-2 pt-4 pb-2 text-left transition-colors cursor-pointer ${
                    isSelected
                      ? 'border-[#F2A93B] text-[#F5F5F3]'
                      : 'border-white/[0.12] text-[#A9AEB4] hover:border-white/35 hover:text-[#E5E7EB]'
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-2 text-[12px] tabular-nums">
                      <span className={isSelected ? 'text-[#F2A93B]' : 'text-[#8C9197]'}>
                        {project.indexLabel}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{project.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.specs.location}</span>
                    </div>
                    <p className="mt-1.5 font-serif text-[19px] font-medium leading-snug">
                      {project.title}
                    </p>
                  </div>
                  <span className="mt-2 inline-flex items-center gap-1.5 text-[12px] tabular-nums text-[#9BA0A6]">
                    {project.specs.size} · {project.specs.completed}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
