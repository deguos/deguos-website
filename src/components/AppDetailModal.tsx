import { Check, Copy, Plus, ShieldCheck, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { MarketplaceApp } from '../data/deguData';

interface AppDetailModalProps {
  app: MarketplaceApp | null;
  inBundle: boolean;
  onToggleBundle: (appId: string) => void;
  onClose: () => void;
}

export function AppDetailModal({
  app,
  inBundle,
  onToggleBundle,
  onClose,
}: AppDetailModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!app) return;
    setCopied(false);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [app, onClose]);

  if (!app) return null;

  const handleCopyCommand = async () => {
    try {
      await navigator.clipboard.writeText(app.command);
    } catch {
      // Fallback handled visually
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="app-modal-title"
        className="w-full max-w-lg rounded-2xl border border-white/15 bg-[#10141F]/70 backdrop-blur-3xl backdrop-saturate-150 p-6 sm:p-7 shadow-[0_20px_60px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.12)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <span>{app.category}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">v{app.version}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{app.sizeMB} MB</span>
            </div>
            <h3
              id="app-modal-title"
              className="mt-2 font-display text-2xl font-semibold tracking-tight text-white"
            >
              {app.name}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={`Close ${app.name} details`}
            className="rounded-lg border border-white/10 bg-white/5 p-2 text-slate-400 hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <p className="mt-3 text-sm font-medium text-blue-300">{app.tagline}</p>
        <p className="mt-3 text-sm leading-relaxed text-slate-300">{app.description}</p>

        <div className="mt-6 space-y-3 rounded-xl border border-white/12 bg-[#090B10]/55 backdrop-blur-xl p-4">
          <div className="flex items-center justify-between gap-2 text-xs text-slate-400">
            <span>Terminal install command</span>
            <span className="inline-flex items-center gap-1 text-emerald-400">
              <ShieldCheck className="h-3.5 w-3.5" />
              Signed package
            </span>
          </div>
          <div className="flex items-center justify-between gap-3">
            <code className="truncate font-mono text-xs text-slate-100">{app.command}</code>
            <button
              type="button"
              onClick={handleCopyCommand}
              className="inline-flex items-center gap-1.5 rounded-full glass-btn-secondary px-3.5 py-1.5 text-xs font-medium text-slate-200 transition-all whitespace-nowrap shrink-0 cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  Copy
                </>
              )}
            </button>
          </div>
        </div>

        <dl className="mt-5 grid grid-cols-2 gap-4 border-t border-white/10 pt-5 text-xs">
          <div>
            <dt className="text-slate-500">Maintainer</dt>
            <dd className="mt-1 font-medium text-slate-200">{app.maintainer}</dd>
          </div>
          <div>
            <dt className="text-slate-500">License</dt>
            <dd className="mt-1 font-medium text-slate-200">{app.license}</dd>
          </div>
          <div className="col-span-2">
            <dt className="text-slate-500">SHA-256 Digest</dt>
            <dd className="mt-1 break-all font-mono text-[11px] text-slate-400">{app.sha256}</dd>
          </div>
        </dl>

        <div className="mt-6 flex items-center justify-end gap-3 border-t border-white/10 pt-5">
          <button
            type="button"
            onClick={onClose}
            className="rounded-full glass-btn-secondary px-4 py-2 text-sm font-medium text-slate-200 hover:text-white transition-all cursor-pointer"
          >
            Close
          </button>
          <button
            type="button"
            onClick={() => onToggleBundle(app.id)}
            className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-all cursor-pointer ${
              inBundle
                ? 'border border-blue-400/40 bg-blue-500/20 text-blue-200 backdrop-blur-xl hover:bg-blue-500/30'
                : 'glass-btn-primary text-white'
            }`}
          >
            {inBundle ? (
              <>
                <Check className="h-4 w-4" />
                In ISO Bundle
              </>
            ) : (
              <>
                <Plus className="h-4 w-4" />
                Add to ISO Bundle
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
