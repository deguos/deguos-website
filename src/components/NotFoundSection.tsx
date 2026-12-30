import { AlertCircle, ArrowRight, Home, Store } from 'lucide-react';
import { getPathForPage } from '../utils/deguLogic';
import { SectionId } from './Header';

interface NotFoundSectionProps {
  onNavigate: (section: SectionId) => void;
}

export function NotFoundSection({ onNavigate }: NotFoundSectionProps) {
  return (
    <section id="not-found" className="flex min-h-[calc(100vh-160px)] items-center justify-center py-16">
      <div className="mx-auto max-w-lg px-6 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-blue-500/30 bg-blue-500/10 text-blue-400 mb-6">
          <AlertCircle className="h-8 w-8" aria-hidden="true" />
        </div>

        <p className="font-mono text-sm font-semibold tracking-wider text-blue-400">ERROR 404</p>
        <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          Page Not Found
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate-300">
          The page you are looking for does not exist, has been moved, or is temporarily unavailable.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => onNavigate('overview')}
            className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-medium text-white hover:bg-blue-500 transition-colors cursor-pointer"
          >
            <Home className="h-4 w-4" />
            Return to Overview
          </button>
          <button
            type="button"
            onClick={() => onNavigate('marketplace')}
            className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-6 py-3 text-sm font-medium text-slate-200 hover:border-white/30 hover:text-white transition-colors cursor-pointer"
          >
            <Store className="h-4 w-4" />
            Browse Marketplace
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
