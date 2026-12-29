import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

export type NavSectionId = 'home' | 'services' | 'projects' | 'about' | 'contact';

interface NavbarProps {
  activeSection: NavSectionId;
  onNavigate: (section: NavSectionId) => void;
}

const NAV_LINKS: { id: Exclude<NavSectionId, 'contact'>; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'services', label: 'Services' },
  { id: 'projects', label: 'Projects' },
  { id: 'about', label: 'About' },
];

export function Navbar({ activeSection, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [mobileOpen]);

  const handleLinkClick = (id: NavSectionId) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header className="sticky top-0 z-40 h-[64px] md:h-[72px] w-full bg-[#1E2022]/96 backdrop-blur-md border-b border-white/[0.08]">
      <div className="mx-auto flex h-full max-w-[1400px] items-center justify-between gap-4 sm:gap-8 px-5 sm:px-6 lg:px-12">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home');
          }}
          className="font-serif text-[20px] sm:text-[23px] font-medium tracking-[-0.01em] text-[#F5F5F3] whitespace-nowrap shrink-0 transition-opacity hover:opacity-90"
        >
          Grove <span className="text-[#F2A93B]">&amp;</span> Gauge
        </a>

        {/* Zone 2 & 3 grouped right matching the sample template */}
        <div className="flex items-center gap-6 lg:gap-8 shrink-0">
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-6 lg:gap-8 text-[14px] font-medium"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.id);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative py-2 whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    isActive ? 'text-[#F7F7F5]' : 'text-[#C5C8CC] hover:text-[#F7F7F5]'
                  }`}
                >
                  {link.label}
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 right-0 -bottom-[1px] h-[2px] bg-[#F2A93B] transition-transform duration-200 origin-left ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={() => handleLinkClick('contact')}
            className="hidden md:inline-flex items-center justify-center rounded-[2px] bg-[#F2A93B] px-6 py-2.5 text-[14px] font-semibold text-[#181A1C] transition-colors duration-150 hover:bg-[#F6BA5C] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Contact
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex md:hidden h-11 w-11 items-center justify-center rounded-[2px] border border-white/15 text-[#F5F5F3] hover:bg-white/5 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <>
          <div
            aria-hidden="true"
            onClick={() => setMobileOpen(false)}
            className="fixed inset-0 top-[64px] z-30 bg-black/55 backdrop-blur-[2px] md:hidden"
          />
          <div className="relative z-40 md:hidden border-b border-white/10 bg-[#1B1D1F] px-5 sm:px-6 py-5 shadow-2xl">
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(link.id);
                    }}
                    className={`flex min-h-[48px] items-center justify-between border-b border-white/[0.06] text-[15px] font-medium transition-colors ${
                      isActive ? 'text-[#F2A93B]' : 'text-[#D6D8DC]'
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && <span className="text-[11px] uppercase tracking-[0.1em] text-[#F2A93B]">Active</span>}
                  </a>
                );
              })}
              <button
                type="button"
                onClick={() => handleLinkClick('contact')}
                className="mt-4 inline-flex min-h-[48px] w-full items-center justify-center rounded-[2px] bg-[#F2A93B] px-5 py-3 text-[15px] font-semibold text-[#181A1C] transition-colors hover:bg-[#F6BA5C] cursor-pointer"
              >
                Contact
              </button>
            </nav>
          </div>
        </>
      )}
    </header>
  );
}
