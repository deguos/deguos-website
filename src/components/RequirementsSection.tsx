import { ArrowRight } from 'lucide-react';
import { SYSTEM_REQUIREMENTS } from '../data/deguData';

interface RequirementsSectionProps {
  onNavigateDownload: () => void;
}

export function RequirementsSection({ onNavigateDownload }: RequirementsSectionProps) {
  return (
    <section id="requirements" className="min-h-[calc(100vh-140px)]">
      <div className="mx-auto max-w-6xl px-6 py-14 lg:py-20">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-wide text-blue-400">
            DeguOS 26.12
          </p>
          <h1
            className="mt-2 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            System Requirements
          </h1>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {SYSTEM_REQUIREMENTS.map((item) => (
            <article
              key={item.tier}
              className={`rounded-2xl border p-6 sm:p-7 ${
                item.highlighted
                  ? 'border-blue-500/50 bg-[#0F1626]/65 shadow-[0_12px_36px_rgba(37,99,235,0.22),inset_0_1px_0_rgba(147,197,253,0.18)] backdrop-blur-2xl backdrop-saturate-150'
                  : 'border-white/10 bg-[#0D1018]'
              }`}
            >
              <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-4">
                <h2 className="font-display text-xl font-semibold tracking-tight text-white">
                  {item.tier}
                </h2>
                {item.highlighted && (
                  <span className="text-xs font-medium text-blue-400">Optimal</span>
                )}
              </div>

              <dl className="mt-5 space-y-5 text-sm">
                <div>
                  <dt className="text-xs text-slate-400">CPU Architecture</dt>
                  <dd className="mt-1 font-medium text-white">{item.cpu}</dd>
                </div>

                <div>
                  <dt className="text-xs text-slate-400">RAM</dt>
                  <dd className="mt-1 font-display text-lg font-semibold text-white tabular-nums">
                    {item.ram}
                  </dd>
                </div>

                <div>
                  <dt className="text-xs text-slate-400">Storage Space</dt>
                  <dd className="mt-1 font-display text-lg font-semibold text-white tabular-nums">
                    {item.storage}
                  </dd>
                </div>
              </dl>
            </article>
          ))}
        </div>

        <div className="mt-10 flex justify-start">
          <button
            type="button"
            onClick={onNavigateDownload}
            className="inline-flex items-center gap-2 rounded-full glass-btn-primary px-6 py-3 text-sm font-medium text-white transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 cursor-pointer"
          >
            Download DeguOS 26.12
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
