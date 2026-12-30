import { ExternalLink } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { getPathForPage } from '../utils/deguLogic';
import { DeguLogo } from './DeguLogo';
import { SectionId } from './Header';

interface FooterProps {
  onNavigate: (section: SectionId) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const { t } = useLanguage();

  return (
    <footer className="relative overflow-hidden px-4 pt-6 pb-8 sm:px-6">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-[radial-gradient(ellipse_60%_100%_at_50%_100%,rgba(10,122,75,0.22),rgba(37,99,235,0.12)_55%,transparent)]"
      />
      <div className="relative mx-auto flex max-w-6xl flex-col gap-6 rounded-3xl border border-white/15 bg-[#090B10]/45 px-6 py-6 shadow-[0_8px_36px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.1)] backdrop-blur-3xl backdrop-saturate-150 sm:flex-row sm:items-center sm:justify-between lg:rounded-full lg:px-7 lg:py-4">
        <div className="flex items-center gap-2 shrink-0">
          <DeguLogo className="h-8 w-8 shrink-0" />
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <span className="font-display text-sm font-semibold text-white">DeguOS</span>
          </div>
        </div>

        <nav aria-label="Footer Navigation" className="flex flex-wrap items-center gap-x-5 gap-y-2.5 text-xs text-slate-300">
          {(
            [
              { id: 'overview', label: t.nav.overview },
              { id: 'marketplace', label: t.nav.marketplace },
              { id: 'blog', label: t.nav.blog },
              { id: 'blog-how-to-install', label: t.nav.installation },
              { id: 'communities', label: t.nav.communities },
              { id: 'about', label: t.nav.about },
              { id: 'requirements', label: t.nav.requirements },
              { id: 'download', label: t.nav.download },
              { id: 'support', label: t.nav.support },
              { id: 'privacy', label: t.nav.privacy },
              { id: 'terms', label: t.nav.terms },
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
            className="inline-flex items-center gap-1 rounded-full bg-[#0A7A4B]/20 px-3 py-1 font-medium text-emerald-300 ring-1 ring-emerald-500/30 hover:bg-[#0A7A4B]/35 hover:text-emerald-200 transition-colors whitespace-nowrap"
          >
            {t.nav.betaSite}
            <ExternalLink className="h-3 w-3" aria-hidden="true" />
          </a>
        </nav>
      </div>
    </footer>
  );
}
