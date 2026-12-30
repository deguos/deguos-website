import { ExternalLink } from 'lucide-react';
import { getPathForPage } from '../utils/deguLogic';
import { DeguLogo } from './DeguLogo';
import { SectionId } from './Header';

interface FooterProps {
  onNavigate: (section: SectionId) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="border-t border-white/10 bg-[#07090D]">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2">
          <DeguLogo className="h-8 w-8 shrink-0" />
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <span className="font-display text-sm font-semibold text-white">DeguOS</span>
          </div>
        </div>

        <nav aria-label="Footer Navigation" className="flex flex-wrap items-center gap-6 text-xs text-slate-400">
          {(
            [
              { id: 'overview', label: 'Overview' },
              { id: 'marketplace', label: 'Marketplace' },
              { id: 'blog', label: 'Blog' },
              { id: 'blog-how-to-install', label: 'Installation' },
              { id: 'communities', label: 'Communities' },
              { id: 'about', label: 'About' },
              { id: 'requirements', label: 'Requirements' },
              { id: 'download', label: 'Download' },
              { id: 'support', label: 'Support' },
              { id: 'privacy', label: 'Privacy' },
              { id: 'terms', label: 'Terms' },
            ] as { id: SectionId; label: string }[]
          ).map((item) => (
            <a
              key={item.id}
              href={getPathForPage(item.id)}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(item.id);
              }}
              className="hover:text-white transition-colors"
            >
              {item.label}
            </a>
          ))}
          <a
            href="https://beta-deguos.cc.cd"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-blue-400 hover:text-blue-300 transition-colors whitespace-nowrap"
          >
            Visit Beta Site
            <ExternalLink className="h-3 w-3" aria-hidden="true" />
          </a>
        </nav>
      </div>
    </footer>
  );
}
