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
  return (
    <section id="marketplace" className="min-h-[calc(100vh-140px)] bg-[#090B10]">
      <div className="mx-auto max-w-2xl px-6 py-16 lg:py-24">
        <div className="rounded-2xl border border-white/12 bg-[#0D1018] p-6 sm:p-8 text-center shadow-xl">
          <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
            Member &amp; Impact Discounts: UIK members get up to 60–70% off in Pakistan; UIN and MIN
            members get up to 13–40% off worldwide. Organizations donating 30% or more of their
            profits to Palestine can qualify for up to 80-100% off.
          </p>
        </div>
      </div>
    </section>
  );
}
