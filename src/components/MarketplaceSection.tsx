import { ArrowRight, Check, Package, Plus, Search, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  AppCategory,
  MARKETPLACE_APPS,
  MARKETPLACE_CATEGORIES,
  MarketplaceApp,
} from '../data/deguData';
import { buildBundleSummary, filterApps } from '../utils/deguLogic';
import { AppDetailModal } from './AppDetailModal';

interface MarketplaceSectionProps {
  bundleIds: string[];
  onToggleBundle: (appId: string) => void;
  onNavigateDownload: () => void;
}

export function MarketplaceSection({
  bundleIds,
  onToggleBundle,
  onNavigateDownload,
}: MarketplaceSectionProps) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<AppCategory>('All');
  const [selectedApp, setSelectedApp] = useState<MarketplaceApp | null>(null);

  const filteredApps = useMemo(
    () => filterApps(MARKETPLACE_APPS, query, category),
    [query, category]
  );

  const bundleSummary = useMemo(
    () => buildBundleSummary(bundleIds, MARKETPLACE_APPS),
    [bundleIds]
  );

  return (
    <section id="marketplace" className="min-h-[calc(100vh-140px)] bg-[#090B10]">
      <div className="mx-auto max-w-6xl px-6 py-14 lg:py-20">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-blue-400">
              DeguOS Marketplace
            </p>
            <h2
              className="mt-2 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Curated native software, verified at build time
            </h2>
            <p className="mt-3 text-base text-slate-400">
              Browse native Wayland applications or queue packages into your custom ISO bundle
              before downloading.
            </p>
          </div>

          <div className="flex items-center justify-between gap-4 rounded-xl border border-white/10 bg-[#0D1018] px-4 py-3">
            <div className="flex items-center gap-3">
              <Package className="h-4 w-4 text-blue-400 shrink-0" />
              <div className="text-xs">
                <p className="font-medium text-white tabular-nums">
                  {bundleSummary.count} {bundleSummary.count === 1 ? 'package' : 'packages'} in bundle
                </p>
                <p className="text-slate-400 tabular-nums">
                  {bundleSummary.totalSizeMB} MB queued
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onNavigateDownload}
              className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 px-3 py-1.5 text-xs font-medium text-white hover:bg-white/15 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Configure ISO
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div
            role="tablist"
            aria-label="Filter applications by category"
            className="flex flex-wrap items-center gap-1 rounded-xl border border-white/10 bg-[#0D1018] p-1"
          >
            {MARKETPLACE_CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(cat)}
                  className={`rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    active ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-72">
            <label htmlFor="marketplace-search" className="sr-only">
              Find Marketplace applications
            </label>
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500"
            />
            <input
              id="marketplace-search"
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter apps by name or role..."
              className="w-full rounded-xl border border-white/10 bg-[#0D1018] py-2.5 pl-10 pr-9 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear filter query"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        {filteredApps.length > 0 ? (
          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filteredApps.map((app) => {
              const inBundle = bundleIds.includes(app.id);
              return (
                <article
                  key={app.id}
                  className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0D1018] p-6 transition-colors duration-150 hover:border-white/20"
                >
                  <div>
                    <div className="flex items-center gap-2 text-xs text-slate-400">
                      <span>{app.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">v{app.version}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{app.sizeMB} MB</span>
                    </div>

                    <h3 className="mt-3 font-display text-lg font-semibold tracking-tight text-white">
                      {app.name}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                      {app.tagline}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between gap-3 border-t border-white/10 pt-4">
                    <button
                      type="button"
                      onClick={() => setSelectedApp(app)}
                      className="text-xs font-medium text-slate-300 hover:text-white underline-offset-4 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Inspect package
                    </button>

                    <button
                      type="button"
                      onClick={() => onToggleBundle(app.id)}
                      aria-label={
                        inBundle ? `Remove ${app.name} from bundle` : `Add ${app.name} to bundle`
                      }
                      className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                        inBundle
                          ? 'border border-blue-500/40 bg-blue-600/20 text-blue-300 hover:bg-blue-600/30'
                          : 'bg-white/10 text-white hover:bg-blue-600'
                      }`}
                    >
                      {inBundle ? (
                        <>
                          <Check className="h-3.5 w-3.5" />
                          In Bundle
                        </>
                      ) : (
                        <>
                          <Plus className="h-3.5 w-3.5" />
                          Add to Bundle
                        </>
                      )}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="mt-8 rounded-2xl border border-white/10 bg-[#0D1018] px-6 py-14 text-center">
            <p className="font-display text-lg font-medium text-white">
              No packages match "{query}"
            </p>
            <p className="mt-1.5 text-sm text-slate-400">
              Try another keyword or clear the active category filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setCategory('All');
              }}
              className="mt-5 rounded-lg bg-blue-600 px-4 py-2 text-xs font-medium text-white hover:bg-blue-500 transition-colors cursor-pointer"
            >
              Reset filters
            </button>
          </div>
        )}
      </div>

      <AppDetailModal
        app={selectedApp}
        inBundle={selectedApp ? bundleIds.includes(selectedApp.id) : false}
        onToggleBundle={onToggleBundle}
        onClose={() => setSelectedApp(null)}
      />
    </section>
  );
}
