import { CONTACT_INFO } from '../data/siteData';
import type { NavSectionId } from './Navbar';

interface FooterProps {
  onNavigate: (section: NavSectionId) => void;
}

const FOOTER_LINKS: { id: NavSectionId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'services', label: 'Services' },
  { id: 'projects', label: 'Projects' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
];

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="w-full border-t border-white/[0.08] bg-[#141618] py-10 sm:py-12">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-6 lg:px-12">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              className="font-serif text-[21px] font-medium tracking-[-0.01em] text-[#F5F5F3]"
            >
              Grove <span className="text-[#F2A93B]">&amp;</span> Gauge
            </a>
            <p className="mt-2 text-[13px] text-[#9EA3A9]">{CONTACT_INFO.license}</p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-6 text-[13px]">
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(link.id);
                }}
                className="text-[#B8BCC2] transition-colors hover:text-[#F2A93B] whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-white/[0.06] pt-6 text-[12px] text-[#8E9399] sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Grove &amp; Gauge Construction. All rights reserved.</p>
          <p>
            {CONTACT_INFO.addressLineOne} · {CONTACT_INFO.addressLineTwo}
          </p>
        </div>
      </div>
    </footer>
  );
}
