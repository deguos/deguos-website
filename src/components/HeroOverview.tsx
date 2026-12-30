import { ArrowRight, Layers } from 'lucide-react';
import { useState } from 'react';
import { CAPABILITIES, PERFORMANCE_METRICS, SHOWCASE_SCENES } from '../data/deguData';
import { getPathForPage } from '../utils/deguLogic';
import { OptimizedImage } from './OptimizedImage';

interface HeroOverviewProps {
  onNavigateDownload: () => void;
  onNavigateBlogRelease: () => void;
}

export function HeroOverview({ onNavigateDownload, onNavigateBlogRelease }: HeroOverviewProps) {
  const [imageFailed, setImageFailed] = useState(false);

  const activeScene = SHOWCASE_SCENES[0];

  return (
    <section id="overview" className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[560px] bg-[radial-gradient(ellipse_75%_55%_at_50%_0%,rgba(37,99,235,0.16),transparent)]"
      />

      <div className="relative mx-auto max-w-6xl px-6 pt-12 pb-16 lg:pt-16 lg:pb-20">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-medium tracking-wide text-blue-400">
            DeguOS 26.12 Release ·{' '}
            <a
              href={getPathForPage('blog-release-26-12')}
              onClick={(e) => {
                e.preventDefault();
                onNavigateBlogRelease();
              }}
              className="underline decoration-blue-400/50 underline-offset-4 hover:text-blue-300 hover:decoration-blue-300 transition-colors"
            >
              READMORE
            </a>
          </p>

          <h1
            className="mt-3.5 font-display font-semibold tracking-tight text-white"
            style={{
              fontSize: 'clamp(2.35rem, 4.4vw, 3.85rem)',
              lineHeight: 1.08,
              textWrap: 'balance',
            }}
          >
            Freemium, fast and secure operating system.
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            DeguOS gives you a fast, clutter-free desktop where apps open right away and updates
            never slow you down.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={onNavigateDownload}
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-medium text-white transition-colors duration-150 hover:bg-blue-500 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 cursor-pointer"
            >
              Download DeguOS 26.12
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="mt-10">
          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#10141F] aspect-[16/9]">
            {!imageFailed ? (
              <OptimizedImage
                src={activeScene.imageSrc}
                alt={activeScene.imageAlt}
                width={1920}
                height={1080}
                loading="eager"
                decoding="sync"
                fetchPriority="high"
                referrerPolicy="no-referrer"
                onError={() => setImageFailed(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0F172A] via-[#111827] to-[#090B10] p-8 text-center">
                <Layers className="h-10 w-10 text-blue-400 mb-3" />
                <p className="font-display text-lg font-semibold text-white">
                  {activeScene.label}
                </p>
                <p className="mt-1 max-w-md text-sm text-slate-400">{activeScene.caption}</p>
              </div>
            )}
          </div>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 lg:grid-cols-4">
          {PERFORMANCE_METRICS.map((metric) => (
            <div key={metric.label} className="bg-[#0D1018] p-6">
              <p className="text-xs font-medium text-slate-400">{metric.label}</p>
              <p className="mt-2 font-display text-2xl font-semibold tracking-tight text-white tabular-nums sm:text-3xl">
                {metric.value}
              </p>
              <p className="mt-1 text-xs text-slate-500">{metric.detail}</p>
            </div>
          ))}
        </div>

        <div className="mt-20">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              Made for everyday speed and real people
            </h2>
            <p className="mt-3 text-base text-slate-400">
              Switch from heavy systems or fussy setups to a desktop that feels effortless from your
              very first boot.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
            {CAPABILITIES.map((cap) => (
              <div
                key={cap.index}
                className={`rounded-2xl border border-white/10 bg-[#0D1018] p-7 transition-colors duration-150 hover:border-white/20 ${
                  cap.wide ? 'md:col-span-2' : 'md:col-span-1'
                }`}
              >
                <div className="flex items-center justify-between gap-4 text-xs text-slate-400">
                  <span className="font-mono text-blue-400">{cap.index}.</span>
                  <span className="tabular-nums">{cap.metric}</span>
                </div>
                <h3 className="mt-4 font-display text-xl font-semibold tracking-tight text-white">
                  {cap.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">{cap.summary}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
