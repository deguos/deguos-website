import { Check, Copy, Download, Terminal } from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  DOWNLOAD_MIRRORS,
  EditionId,
  MARKETPLACE_APPS,
  MirrorId,
  OS_EDITIONS,
  TARGET_PLATFORMS,
  TargetId,
} from '../data/deguData';
import {
  buildBundleSummary,
  buildManifestText,
  DEGU_RELEASE_VERSION,
  getIsoArtifact,
} from '../utils/deguLogic';

interface DownloadSectionProps {
  bundleIds?: string[];
  onClearBundle?: () => void;
}

export function DownloadSection({ bundleIds = [], onClearBundle }: DownloadSectionProps) {
  const [editionId, setEditionId] = useState<EditionId>('workstation');
  const [targetId, setTargetId] = useState<TargetId>('x86_64');
  const [mirrorId, setMirrorId] = useState<MirrorId>('global');
  const [copiedHash, setCopiedHash] = useState(false);
  const [copiedBundleCmd, setCopiedBundleCmd] = useState(false);
  const [downloadTriggered, setDownloadTriggered] = useState<string | null>(null);

  const selectedEdition = useMemo(
    () => OS_EDITIONS.find((item) => item.id === editionId) ?? OS_EDITIONS[0],
    [editionId]
  );

  const artifact = useMemo(
    () => getIsoArtifact(editionId, targetId, mirrorId),
    [editionId, targetId, mirrorId]
  );

  const bundleSummary = useMemo(
    () => buildBundleSummary(bundleIds, MARKETPLACE_APPS),
    [bundleIds]
  );

  const handleCopyHash = async () => {
    try {
      await navigator.clipboard.writeText(artifact.sha256);
    } catch {
      // Visual confirmation still displayed
    }
    setCopiedHash(true);
    setTimeout(() => setCopiedHash(false), 1800);
  };

  const handleCopyBundleCmd = async () => {
    try {
      await navigator.clipboard.writeText(bundleSummary.command);
    } catch {
      // Visual confirmation still displayed
    }
    setCopiedBundleCmd(true);
    setTimeout(() => setCopiedBundleCmd(false), 1800);
  };

  const handleDownloadManifest = () => {
    const manifestText = buildManifestText(artifact, bundleSummary.command);
    const blob = new Blob([manifestText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = `${artifact.filename}.manifest.txt`;
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    URL.revokeObjectURL(url);
    setDownloadTriggered(artifact.filename);
  };

  return (
    <section id="download" className="min-h-[calc(100vh-140px)] bg-[#090B10]">
      <div className="mx-auto max-w-6xl px-6 py-14 lg:py-20">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-wide text-blue-400">
            Download DeguOS {DEGU_RELEASE_VERSION}
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Build your verified system image
          </h2>
          <p className="mt-3 text-base text-slate-400">
            Select an edition, processor target, and nearest mirror. Every image includes signed
            SHA-256 verification.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <div>
              <p className="text-xs font-medium text-slate-400 mb-3">1. Select Edition</p>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {OS_EDITIONS.map((edition) => {
                  const active = edition.id === editionId;
                  return (
                    <button
                      key={edition.id}
                      type="button"
                      onClick={() => {
                        setEditionId(edition.id);
                        setDownloadTriggered(null);
                      }}
                      className={`rounded-xl border p-4 text-left transition-colors duration-150 cursor-pointer ${
                        active
                          ? 'border-blue-500 bg-blue-600/15 text-white'
                          : 'border-white/10 bg-[#0D1018] text-slate-300 hover:border-white/20'
                      }`}
                    >
                      <p className="font-display text-sm font-semibold">{edition.shortLabel}</p>
                      <p className="mt-1 text-xs text-slate-400 tabular-nums">
                        {edition.baseSizeGB.toFixed(2)} GB base
                      </p>
                    </button>
                  );
                })}
              </div>

              <div className="mt-3 rounded-xl border border-white/10 bg-[#0D1018] p-4">
                <p className="text-sm text-slate-300">{selectedEdition.summary}</p>
                <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-400">
                  <span>{selectedEdition.kernel}</span>
                  <span aria-hidden="true">·</span>
                  <span>{selectedEdition.desktopEnvironment}</span>
                </div>
              </div>
            </div>

            <div>
              <p className="text-xs font-medium text-slate-400 mb-3">2. Processor Target</p>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {TARGET_PLATFORMS.map((target) => {
                  const active = target.id === targetId;
                  return (
                    <button
                      key={target.id}
                      type="button"
                      onClick={() => {
                        setTargetId(target.id);
                        setDownloadTriggered(null);
                      }}
                      className={`rounded-xl border p-4 text-left transition-colors duration-150 cursor-pointer ${
                        active
                          ? 'border-blue-500 bg-blue-600/15 text-white'
                          : 'border-white/10 bg-[#0D1018] text-slate-300 hover:border-white/20'
                      }`}
                    >
                      <p className="font-display text-sm font-semibold">{target.label}</p>
                      <p className="mt-1 text-xs text-slate-400">{target.sublabel}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <p className="text-xs font-medium text-slate-400 mb-3">3. CDN Mirror Region</p>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {DOWNLOAD_MIRRORS.map((mirror) => {
                  const active = mirror.id === mirrorId;
                  return (
                    <button
                      key={mirror.id}
                      type="button"
                      onClick={() => {
                        setMirrorId(mirror.id);
                        setDownloadTriggered(null);
                      }}
                      className={`rounded-xl border px-3.5 py-3 text-left transition-colors duration-150 cursor-pointer ${
                        active
                          ? 'border-blue-500 bg-blue-600/15 text-white'
                          : 'border-white/10 bg-[#0D1018] text-slate-300 hover:border-white/20'
                      }`}
                    >
                      <p className="text-xs font-semibold">{mirror.label}</p>
                      <p className="mt-0.5 text-[11px] text-slate-400 tabular-nums">
                        {mirror.bandwidth}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-white/12 bg-[#0D1018] p-6 sm:p-7">
              <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4">
                <div>
                  <p className="text-xs text-slate-400">Ready Image</p>
                  <h3 className="mt-1 font-display text-lg font-semibold text-white">
                    {artifact.editionName}
                  </h3>
                </div>
                <span className="font-mono text-sm font-medium text-blue-400 tabular-nums">
                  {artifact.sizeGB}
                </span>
              </div>

              <dl className="mt-5 space-y-4 text-xs">
                <div>
                  <dt className="text-slate-400">ISO Filename</dt>
                  <dd className="mt-1 font-mono text-sm text-white break-all">
                    {artifact.filename}
                  </dd>
                </div>

                <div>
                  <dt className="text-slate-400">Mirror Node</dt>
                  <dd className="mt-1 text-slate-200">{artifact.mirrorLabel}</dd>
                </div>

                <div>
                  <div className="flex items-center justify-between">
                    <dt className="text-slate-400">SHA-256 Checksum</dt>
                    <button
                      type="button"
                      onClick={handleCopyHash}
                      className="inline-flex items-center gap-1 text-blue-400 hover:text-blue-300 transition-colors cursor-pointer"
                    >
                      {copiedHash ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-400" />
                          <span className="text-emerald-400">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Copy SHA-256</span>
                        </>
                      )}
                    </button>
                  </div>
                  <dd className="mt-1.5 rounded-lg border border-white/10 bg-[#090B10] p-2.5 font-mono text-[11px] text-slate-300 break-all">
                    {artifact.sha256}
                  </dd>
                </div>
              </dl>

              {bundleSummary.count > 0 && (
                <div className="mt-5 rounded-xl border border-white/10 bg-[#090B10] p-3.5">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="inline-flex items-center gap-1.5 font-medium text-slate-300">
                      <Terminal className="h-3.5 w-3.5 text-blue-400" />
                      Marketplace Bundle ({bundleSummary.count})
                    </span>
                    <div className="flex items-center gap-3">
                      {onClearBundle && (
                        <button
                          type="button"
                          onClick={onClearBundle}
                          className="text-slate-400 hover:text-white transition-colors cursor-pointer"
                        >
                          Clear
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={handleCopyBundleCmd}
                        className="inline-flex items-center gap-1 text-blue-400 hover:text-blue-300 transition-colors cursor-pointer"
                      >
                        {copiedBundleCmd ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-emerald-400" />
                            <span className="text-emerald-400">Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                  <code className="mt-2 block truncate font-mono text-[11px] text-slate-400">
                    {bundleSummary.command}
                  </code>
                </div>
              )}

              <button
                type="button"
                onClick={handleDownloadManifest}
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-medium text-white transition-colors duration-150 hover:bg-blue-500 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                <Download className="h-4 w-4" />
                Download ISO &amp; Checksum
              </button>

              {downloadTriggered && (
                <div
                  role="status"
                  className="mt-4 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3.5 text-xs text-emerald-200"
                >
                  <p className="font-medium">
                    Verified manifest saved for {downloadTriggered}
                  </p>
                  <p className="mt-1 text-emerald-300/80">
                    Flash with <code className="font-mono">degu-flash</code> or verify with{' '}
                    <code className="font-mono">sha256sum</code> before booting.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
