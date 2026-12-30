import { Search, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import type { FaqItem } from '../data/blogData';
import { filterFaqs } from '../utils/deguLogic';

interface FaqSearchListProps {
  faqs: FaqItem[];
  inputId: string;
  placeholder?: string;
  ariaLabel?: string;
}

export function FaqSearchList({
  faqs,
  inputId,
  placeholder = 'Search technical questions (e.g., Secure Boot, NVIDIA, RAM, dual-boot)...',
  ariaLabel = 'Search frequently asked questions',
}: FaqSearchListProps) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    setQuery('');
  }, [faqs]);

  const filteredFaqs = useMemo(() => filterFaqs(faqs, query), [faqs, query]);
  const hasQuery = query.trim().length > 0;

  return (
    <div className="mt-6">
      <div className="relative">
        <label htmlFor={inputId} className="sr-only">
          {ariaLabel}
        </label>
        <Search
          className="pointer-events-none absolute start-4 top-1/2 z-10 h-4 w-4 -translate-y-1/2 text-slate-400"
          aria-hidden="true"
        />
        <input
          id={inputId}
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Escape' && query) {
              e.preventDefault();
              setQuery('');
            }
          }}
          placeholder={placeholder}
          autoComplete="off"
          className="w-full rounded-full border border-white/15 bg-[#0D1018]/60 py-3 ps-11 pe-11 text-sm text-white placeholder:text-slate-400 backdrop-blur-2xl backdrop-saturate-150 shadow-[0_8px_28px_rgba(0,0,0,0.32),inset_0_1px_0_rgba(255,255,255,0.08)] transition-all focus:border-blue-400/50 focus:bg-[#0D1018]/75 focus:outline-none focus:ring-2 focus:ring-blue-500/20 [&::-webkit-search-cancel-button]:hidden"
        />
        {hasQuery && (
          <button
            type="button"
            onClick={() => setQuery('')}
            aria-label="Clear search"
            className="absolute end-3 top-1/2 z-10 inline-flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-300 transition-all hover:border-white/25 hover:bg-white/10 hover:text-white cursor-pointer"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        )}
      </div>

      {hasQuery && (
        <p className="mt-3 text-xs text-slate-400" aria-live="polite">
          Showing <span className="font-medium text-slate-200">{filteredFaqs.length}</span> of{' '}
          <span className="font-medium text-slate-200">{faqs.length}</span>{' '}
          {faqs.length === 1 ? 'question' : 'questions'}
        </p>
      )}

      {filteredFaqs.length > 0 ? (
        <dl className="mt-5 space-y-4">
          {filteredFaqs.map((faq) => (
            <div
              key={faq.question}
              className="rounded-2xl border border-white/10 bg-[#0D1018] p-6"
            >
              <dt className="font-display text-base font-semibold text-white sm:text-lg">
                {faq.question}
              </dt>
              <dd className="mt-2 text-sm leading-relaxed text-slate-300 sm:text-base">
                {faq.answer}
              </dd>
            </div>
          ))}
        </dl>
      ) : (
        <div className="mt-5 rounded-2xl border border-white/10 bg-[#0D1018] p-8 text-center">
          <p className="text-sm font-medium text-white">
            No matching questions found for &ldquo;{query.trim()}&rdquo;
          </p>
          <p className="mt-1.5 text-xs text-slate-400">
            Try a different keyword like &ldquo;RAM&rdquo;, &ldquo;UEFI&rdquo;, &ldquo;Debian&rdquo;, or &ldquo;dual-boot&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => setQuery('')}
            className="mt-5 inline-flex items-center gap-1.5 rounded-full glass-btn-secondary px-4 py-2 text-xs font-medium text-slate-200 transition-all hover:text-white cursor-pointer"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
            Clear search
          </button>
        </div>
      )}
    </div>
  );
}
