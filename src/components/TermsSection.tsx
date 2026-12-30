import { FileText } from 'lucide-react';
import { getPathForPage } from '../utils/deguLogic';
import { SectionId } from './Header';

interface TermsSectionProps {
  onNavigate: (section: SectionId) => void;
}

export function TermsSection({ onNavigate }: TermsSectionProps) {
  return (
    <section id="terms" className="py-16 lg:py-24">
      <div className="mx-auto max-w-4xl px-6">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
          <a
            href={getPathForPage('overview')}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('overview');
            }}
            className="hover:text-white transition-colors"
          >
            Overview
          </a>
          <span aria-hidden="true">/</span>
          <span className="text-slate-200">Terms &amp; Conditions</span>
        </nav>

        <header className="mt-6">
          <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-blue-400">
            <FileText className="h-4 w-4" aria-hidden="true" />
            Licensing &amp; Usage Terms
          </div>
          <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            DeguOS Terms &amp; Conditions
          </h1>
          <p className="mt-3 text-base leading-relaxed text-slate-300 sm:text-lg">
            Review the terms governing the distribution, use, and customization of DeguOS 26.12.
          </p>
        </header>

        <div className="mt-10 space-y-8 text-slate-300">
          <div className="rounded-2xl border border-white/10 bg-[#0D1018] p-7">
            <h2 className="font-display text-xl font-semibold text-white">1. Freemium Operating System Distribution</h2>
            <p className="mt-2.5 text-sm leading-relaxed sm:text-base">
              DeguOS 26.12 is provided under freemium licensing, combining stable Debian 13 architecture and KDE Plasma with optimized performance and verified ISO checksums.
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#0D1018] p-7">
            <h2 className="font-display text-xl font-semibold text-white">2. Member &amp; Impact Discounts</h2>
            <p className="mt-2.5 text-sm leading-relaxed sm:text-base">
              UIK members receive up to 60–70% off in Pakistan; UIN and MIN members receive up to 13–40% off worldwide. Organizations donating 30% or more of their profits to Palestine can qualify for up to 80-100% off.
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#0D1018] p-7">
            <h2 className="font-display text-xl font-semibold text-white">3. Support &amp; Professional Services</h2>
            <p className="mt-2.5 text-sm leading-relaxed sm:text-base">
              Our support is paid. Users requiring dedicated technical assistance or deployment services should visit the Marketplace to select the appropriate service package.
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#0D1018] p-7">
            <h2 className="font-display text-xl font-semibold text-white">4. Limitation of Liability</h2>
            <p className="mt-2.5 text-sm leading-relaxed sm:text-base">
              DeguOS is provided as-is without warranties of any kind. Users are advised to back up important data before performing disk partitioning or system installations.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
