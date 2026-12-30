import { ArrowRight, LifeBuoy, Store } from 'lucide-react';
import { getPathForPage } from '../utils/deguLogic';
import { SectionId } from './Header';

interface SupportSectionProps {
  onNavigate: (section: SectionId) => void;
}

export function SupportSection({ onNavigate }: SupportSectionProps) {
  return (
    <section id="support" className="py-16 lg:py-24">
      <div className="mx-auto max-w-3xl px-6">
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
          <span className="text-slate-200">Support</span>
        </nav>

        <header className="mt-6">
          <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-blue-400">
            <LifeBuoy className="h-4 w-4" aria-hidden="true" />
            DeguOS Assistance &amp; Services
          </div>
          <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Professional &amp; Priority Support
          </h1>
          <p className="mt-3 text-base leading-relaxed text-slate-300 sm:text-lg">
            Our support is paid, so go to Marketplace and select the service as you need.
          </p>
        </header>

        <div className="mt-10 rounded-2xl border border-white/10 bg-[#0D1018] p-8 text-center sm:p-10">
          <Store className="mx-auto h-12 w-12 text-blue-400 mb-4" aria-hidden="true" />
          <h2 className="font-display text-xl font-semibold text-white">
            Ready to get dedicated assistance?
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-300 max-w-lg mx-auto">
            Browse our verified support packages, deployment assistance, and enterprise maintenance plans in the Marketplace.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('marketplace')}
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-medium text-white hover:bg-blue-500 transition-colors cursor-pointer"
            >
              Open Marketplace Support Services
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('blog-how-to-install')}
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-6 py-3 text-sm font-medium text-slate-200 hover:border-white/30 hover:text-white transition-colors cursor-pointer"
            >
              Read Free Documentation
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
