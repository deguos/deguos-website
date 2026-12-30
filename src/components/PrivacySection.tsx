import { Shield } from 'lucide-react';
import { getPathForPage } from '../utils/deguLogic';
import { SectionId } from './Header';

interface PrivacySectionProps {
  onNavigate: (section: SectionId) => void;
}

export function PrivacySection({ onNavigate }: PrivacySectionProps) {
  return (
    <section id="privacy" className="py-16 lg:py-24">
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
          <span className="text-slate-200">Privacy Policy</span>
        </nav>

        <header className="mt-6">
          <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-blue-400">
            <Shield className="h-4 w-4" aria-hidden="true" />
            Data Protection &amp; Confidentiality
          </div>
          <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            DeguOS Privacy Terms &amp; Policy
          </h1>
          <p className="mt-3 text-base leading-relaxed text-slate-300 sm:text-lg">
            DeguOS is engineered from the ground up for absolute data sovereignty, zero telemetry, and complete user privacy.
          </p>
        </header>

        <div className="mt-10 space-y-8 text-slate-300">
          <div className="rounded-2xl border border-white/10 bg-[#0D1018] p-7">
            <h2 className="font-display text-xl font-semibold text-white">1. Zero Telemetry &amp; Local First</h2>
            <p className="mt-2.5 text-sm leading-relaxed sm:text-base">
              DeguOS does not collect, transmit, or store personal usage data, telemetry logs, or identifying diagnostics. Your operating system session stays strictly on your local hardware.
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#0D1018] p-7">
            <h2 className="font-display text-xl font-semibold text-white">2. Marketplace &amp; Bundle Preferences</h2>
            <p className="mt-2.5 text-sm leading-relaxed sm:text-base">
              Selected marketplace bundle package IDs are stored locally in your browser’s <code className="text-blue-300">localStorage</code> purely for convenience. No account creation or cloud tracking is required.
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#0D1018] p-7">
            <h2 className="font-display text-xl font-semibold text-white">3. Global Access &amp; Compliance</h2>
            <p className="mt-2.5 text-sm leading-relaxed sm:text-base">
              In accordance with our project principles, DeguOS provides unthrottled access across all sovereign nations worldwide while upholding our solidarity policy regarding Palestine and rejecting state entities associated with military occupation.
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#0D1018] p-7">
            <h2 className="font-display text-xl font-semibold text-white">4. Updates &amp; Contact</h2>
            <p className="mt-2.5 text-sm leading-relaxed sm:text-base">
              For any privacy inquiries or security verifications, check our official community channels or documentation.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
