import { Check, Copy, Cpu, Download, ShieldCheck, Terminal } from 'lucide-react';
import { useMemo, useState } from 'react';
import { MARKETPLACE_APPS, TARGET_PLATFORMS, TargetId } from '../data/deguData';
import {
  buildBundleSummary,
  buildManifestText,
  DEGU_RELEASE_VERSION,
  getIsoArtifact,
} from '../utils/deguLogic';
import { DeguLogo } from './DeguLogo';

interface DownloadSectionProps {
  bundleIds?: string[];
  onClearBundle?: () => void;
}

const RELEASE_HIGHLIGHTS = [
  {
    icon: Cpu,
    title: '64-bit x86_64 Native',
    detail: 'Optimized for modern Intel and AMD desktops, laptops, and workstations.',
  },
  {
    icon: DeguLogo,
    title: 'DeguOS & KDE Plasma',
    detail: 'Clean, fast desktop experience ready out of the box with Calamares installer.',
    isBrandLogo: true,
  },
  {
    icon: ShieldCheck,
    title: 'Zero Telemetry & Verified',
    detail: 'Every release ships with an independently verifiable SHA-256 checksum.',
  },
];

export function DownloadSection({ bundleIds = [], onClearBundle }: DownloadSectionProps) {
  const [targetId, setTargetId] = useState<TargetId>('x86_64');
  const [copiedHash, setCopiedHash] = useState(false);
  const [copiedVerifyCmd, setCopiedVerifyCmd] = useState(false);
  const [copiedBundleCmd, setCopiedBundleCmd] = useState(false);
  const [downloadTriggered, setDownloadTriggered] = useState<string | null>(null);

  const artifact = useMemo(() => getIsoArtifact('workstation', targetId, 'global'), [targetId]);

  const verifyCommand = `echo "${artifact.sha256}  ${artifact.filename}" | sha256sum -c -`;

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

  const handleCopyVerifyCmd = async () => {
    try {
      await navigator.clipboard.writeText(verifyCommand);
    } catch {
      // Visual confirmation still displayed
    }
    setCopiedVerifyCmd(true);
    setTimeout(() => setCopiedVerifyCmd(false), 1800);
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
    <section
      id="download"
      className="relative min-h-[calc(100vh-140px)] overflow-hidden bg-[#090B10]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-1/4 h-72 w-72 rounded-full bg-blue-600/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-6 py-14 lg:py-20">
        <div className="max-w-3xl">
          <p className="text-xs font-medium tracking-wide text-blue-400">
            Download DeguOS {DEGU_RELEASE_VERSION}
          </p>
          <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Build your verified system image
          </h1>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
          <div className="space-y-6 lg:col-span-6">
            <div>
              <p className="mb-3 text-xs font-medium text-slate-400">Processor Target</p>
              <div className="grid grid-cols-1 gap-3">
                {TARGET_PLATFORMS.filter((target) => target.id === 'x86_64').map((target) => {
                  const active = target.id === targetId;
                  return (
                    <button
                      key={target.id}
                      type="button"
                      onClick={() => {
                        setTargetId(target.id);
                        setDownloadTriggered(null);
                      }}
                      className={`flex items-center justify-between gap-4 rounded-2xl border p-5 text-left transition-colors duration-150 cursor-pointer ${
                        active
                          ? 'border-blue-500/70 bg-blue-600/12 text-white'
                          : 'border-white/10 bg-[#0D1018] text-slate-300 hover:border-white/20'
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-500/30 bg-blue-500/15 text-blue-400">
                          <Cpu className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <div>
                          <p className="font-display text-base font-semibold text-white">
                            {target.label}
                          </p>
                          <p className="mt-0.5 text-xs text-slate-400">{target.sublabel}</p>
                        </div>
                      </div>
                      <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-500 text-white">
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#0D1018] p-6">
              <p className="text-xs font-medium text-slate-400">Included in this release</p>
              <ul className="mt-4 space-y-4">
                {RELEASE_HIGHLIGHTS.map((item) => {
                  const ItemIcon = item.icon;
                  return (
                    <li key={item.title} className="flex items-start gap-3.5">
                      <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#090B10] text-blue-400">
                        {item.isBrandLogo ? (
                          <DeguLogo className="h-6 w-6" monochrome />
                        ) : (
                          <ItemIcon className="h-4 w-4" aria-hidden="true" />
                        )}
                      </span>
                      <div>
                        <p className="text-sm font-medium text-white">{item.title}</p>
                        <p className="mt-0.5 text-xs leading-relaxed text-slate-400">
                          {item.detail}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="flex h-full flex-col justify-between rounded-2xl border border-white/12 bg-[#0D1018] p-6 shadow-2xl shadow-black/40 sm:p-8">
              <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
                <div>
                  <p className="text-xs font-medium text-slate-400">Ready Image</p>
                  <h2 className="mt-1 font-display text-2xl font-semibold text-white">
                    {artifact.editionName}
                  </h2>
                  <p className="mt-1 text-xs text-slate-400">
                    Bootable Live ISO · Linux 6.14 LTS-Degu
                  </p>
                </div>
                <div className="shrink-0 text-right">
                  <p className="whitespace-nowrap font-mono text-lg font-semibold text-blue-400 tabular-nums">
                    {artifact.sizeGB}
                  </p>
                  <p className="mt-0.5 whitespace-nowrap text-[11px] text-slate-500">x86_64 ISO</p>
                </div>
              </div>

              <dl className="mt-6 space-y-5 text-xs">
                <div>
                  <dt className="text-slate-400">ISO Filename</dt>
                  <dd className="mt-1.5 rounded-xl border border-white/10 bg-[#090B10] px-3.5 py-2.5 font-mono text-sm text-white break-all">
                    {artifact.filename}
                  </dd>
                </div>

                <div>
                  <div className="flex items-center justify-between gap-3">
                    <dt className="text-slate-400">SHA-256 Checksum</dt>
                    <button
                      type="button"
                      onClick={handleCopyHash}
                      className="inline-flex items-center gap-1 text-blue-400 transition-colors hover:text-blue-300 cursor-pointer"
                    >
                      {copiedHash ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                          <span className="text-emerald-400">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Copy SHA-256</span>
                        </>
                      )}
                    </button>
                  </div>
                  <dd className="mt-1.5 rounded-xl border border-white/10 bg-[#090B10] px-3.5 py-3 font-mono text-[11px] leading-relaxed text-slate-300 break-all">
                    {artifact.sha256}
                  </dd>
                </div>
              </dl>

              {bundleSummary.count > 0 && (
                <div className="mt-6 rounded-xl border border-white/10 bg-[#090B10] p-4">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="inline-flex items-center gap-1.5 font-medium text-slate-300">
                      <Terminal className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
                      Marketplace Bundle ({bundleSummary.count})
                    </span>
                    <div className="flex items-center gap-3">
                      {onClearBundle && (
                        <button
                          type="button"
                          onClick={onClearBundle}
                          className="text-slate-400 transition-colors hover:text-white cursor-pointer"
                        >
                          Clear
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={handleCopyBundleCmd}
                        className="inline-flex items-center gap-1 text-blue-400 transition-colors hover:text-blue-300 cursor-pointer"
                      >
                        {copiedBundleCmd ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                            <span className="text-emerald-400">Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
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
                className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-blue-500 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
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

        <div className="mt-6 rounded-2xl border border-white/10 bg-[#0D1018] p-5 sm:p-6">
          <div className="flex items-center justify-between gap-3 text-xs">
            <span className="inline-flex items-center gap-1.5 font-medium text-slate-300">
              <Terminal className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
              Verify downloaded ISO
            </span>
            <button
              type="button"
              onClick={handleCopyVerifyCmd}
              className="inline-flex items-center gap-1 text-blue-400 transition-colors hover:text-blue-300 cursor-pointer"
            >
              {copiedVerifyCmd ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                  <span className="text-emerald-400">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copy command</span>
                </>
              )}
            </button>
          </div>
          <code className="mt-3 block overflow-x-auto whitespace-nowrap rounded-xl border border-white/10 bg-[#090B10] px-4 py-3 font-mono text-xs text-slate-300">
            {verifyCommand}
          </code>
        </div>
      </div>
    </section>
  );
}
