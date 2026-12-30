import { useLanguage } from '../contexts/LanguageContext';

interface MarketplaceSectionProps {
  bundleIds: string[];
  onToggleBundle: (appId: string) => void;
  onNavigateDownload: () => void;
}

export function MarketplaceSection({
  bundleIds: _bundleIds,
  onToggleBundle: _onToggleBundle,
  onNavigateDownload: _onNavigateDownload,
}: MarketplaceSectionProps) {
  const { t } = useLanguage();

  return (
    <section id="marketplace" className="min-h-[calc(100vh-140px)]">
      <div className="mx-auto max-w-2xl px-6 py-16 lg:py-24">
        <div className="rounded-2xl border p-6 sm:p-8 text-center glass-surface">
          <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
            {t.marketplaceMessage}
          </p>
        </div>
      </div>
    </section>
  );
}
