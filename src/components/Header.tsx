import { BookOpen, ChevronDown, Languages, Menu, Users, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { LANGUAGE_OPTIONS, useLanguage } from '../contexts/LanguageContext';
import { getPathForPage, PageRoute } from '../utils/deguLogic';
import { DeguLogo } from './DeguLogo';

export type SectionId = PageRoute;

interface HeaderProps {
  activeSection: SectionId;
  onNavigate: (section: SectionId) => void;
}

export function Header({ activeSection, onNavigate }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileOthersOpen, setMobileOthersOpen] = useState(false);
  const [othersMenuOpen, setOthersMenuOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const { lang, setLang, t, currentOption } = useLanguage();

  const navItems: { id: SectionId; label: string }[] = [
    { id: 'overview', label: t.nav.overview },
    { id: 'marketplace', label: t.nav.marketplace },
    { id: 'blog', label: t.nav.blog },
    { id: 'blog-how-to-install', label: t.nav.installation },
    { id: 'about', label: t.nav.about },
    { id: 'download', label: t.nav.download },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setLangMenuOpen(false);
        setOthersMenuOpen(false);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLangMenuOpen(false);
        setOthersMenuOpen(false);
        setMobileMenuOpen(false);
        setMobileOthersOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const handleLinkClick = (section: SectionId) => {
    setMobileMenuOpen(false);
    setMobileOthersOpen(false);
    setOthersMenuOpen(false);
    setLangMenuOpen(false);
    onNavigate(section);
  };

  return (
    <header ref={headerRef} className="sticky top-0 z-40 px-4 pt-3 pb-2 sm:px-6">
      <div
        className={`mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-full border px-4 py-2.5 transition-all duration-300 lg:gap-6 ${
          scrolled
            ? 'border-white/20 bg-[#090B10]/35 shadow-[0_8px_36px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-3xl backdrop-saturate-150'
            : 'border-white/15 bg-[#090B10]/55 shadow-[0_6px_28px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-2xl backdrop-saturate-150'
        }`}
      >
        <a
          href={getPathForPage('overview')}
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('overview');
          }}
          className="flex items-center gap-2 rounded-full pr-1 text-lg font-semibold tracking-tight text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
        >
          <DeguLogo className="w-8 h-8 shrink-0" />
          <span className="font-display">DeguOS</span>
        </a>

        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-5 xl:gap-6 text-sm font-medium text-slate-300"
        >
          {navItems.map((item) => {
            const isActive =
              activeSection === item.id ||
              (item.id === 'blog' &&
                (activeSection === 'blog-release-26-12' || activeSection === 'blog-palestine'));
            return (
              <a
                key={item.id}
                href={getPathForPage(item.id)}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.id);
                }}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-sm ${
                  isActive ? 'text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[9px] h-0.5 rounded-full bg-blue-500"
                  />
                )}
              </a>
            );
          })}

          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setLangMenuOpen(false);
                setOthersMenuOpen((prev) => !prev);
              }}
              aria-expanded={othersMenuOpen}
              aria-haspopup="menu"
              className={`inline-flex items-center gap-1 py-1 whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-sm cursor-pointer ${
                othersMenuOpen ? 'text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              <span>{t.nav.others}</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-150 ${
                  othersMenuOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {othersMenuOpen && (
              <div
                role="menu"
                className="absolute left-1/2 -translate-x-1/2 top-full z-50 mt-3.5 w-44 rounded-2xl border border-white/20 bg-[#0D1018] p-1.5 shadow-[0_20px_50px_rgba(0,0,0,0.82),inset_0_1px_0_rgba(255,255,255,0.12)]"
              >
                <a
                  href="https://beta-deguos.cc.cd/wiki/"
                  target="_blank"
                  rel="noopener noreferrer"
                  role="menuitem"
                  onClick={() => setOthersMenuOpen(false)}
                  className="flex w-full items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:bg-white/10 hover:text-white"
                >
                  <BookOpen className="h-4 w-4 text-blue-400 shrink-0" aria-hidden="true" />
                  <span>{t.nav.wiki}</span>
                </a>
              </div>
            )}
          </div>
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => handleLinkClick('communities')}
            className="hidden lg:inline-flex items-center justify-center gap-1.5 rounded-full glass-btn-emerald px-4 py-2 text-sm font-medium text-white transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 cursor-pointer"
          >
            <Users className="h-4 w-4 shrink-0" aria-hidden="true" />
            {t.nav.communities}
          </button>

          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setOthersMenuOpen(false);
                setLangMenuOpen((prev) => !prev);
              }}
              aria-expanded={langMenuOpen}
              aria-haspopup="menu"
              aria-label="Select language"
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                scrolled
                  ? 'border-white/20 bg-white/10 text-white hover:bg-white/15'
                  : 'border-white/15 bg-white/5 text-slate-100 hover:bg-white/10'
              }`}
            >
              <Languages className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{currentOption.shortLabel}</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-150 ${
                  langMenuOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {langMenuOpen && (
              <div
                role="menu"
                className="absolute right-0 rtl:right-auto rtl:left-0 top-full z-50 mt-2.5 w-40 rounded-2xl border border-white/20 bg-[#0D1018] p-1.5 shadow-[0_20px_50px_rgba(0,0,0,0.82),inset_0_1px_0_rgba(255,255,255,0.12)]"
              >
                {LANGUAGE_OPTIONS.map((option) => (
                  <button
                    key={option.code}
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setLang(option.code);
                      setLangMenuOpen(false);
                    }}
                    className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-sm font-medium cursor-pointer transition-colors ${
                      lang === option.code
                        ? 'bg-[#0A7A4B]/25 text-emerald-300'
                        : 'text-slate-200 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    <span>{option.label}</span>
                    <span className="text-xs opacity-70">{option.shortLabel}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => {
              setLangMenuOpen(false);
              setOthersMenuOpen(false);
              setMobileMenuOpen((prev) => {
                const next = !prev;
                if (!next) setMobileOthersOpen(false);
                return next;
              });
            }}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="inline-flex lg:hidden items-center justify-center rounded-full border border-white/15 bg-white/5 p-2 text-slate-200 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 cursor-pointer"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="mx-auto mt-2 max-w-6xl rounded-3xl border border-white/20 bg-[#0D1018]/75 px-5 py-4 shadow-2xl backdrop-blur-3xl backdrop-saturate-150 lg:hidden">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1.5">
            {navItems.map((item) => {
              const isActive =
                activeSection === item.id ||
                (item.id === 'blog' &&
                  (activeSection === 'blog-release-26-12' || activeSection === 'blog-palestine'));
              return (
                <a
                  key={item.id}
                  href={getPathForPage(item.id)}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.id);
                  }}
                  className={`rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors whitespace-nowrap ${
                    isActive
                      ? 'bg-blue-600/15 text-blue-400'
                      : 'text-slate-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}

            <div className="flex flex-col">
              <button
                type="button"
                onClick={() => setMobileOthersOpen((prev) => !prev)}
                aria-expanded={mobileOthersOpen}
                className="flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium text-slate-300 transition-colors hover:bg-white/5 hover:text-white cursor-pointer"
              >
                <span>{t.nav.others}</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-150 ${
                    mobileOthersOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              {mobileOthersOpen && (
                <div className="mt-1 flex flex-col gap-1 ps-3">
                  <a
                    href="https://beta-deguos.cc.cd/wiki/"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      setMobileOthersOpen(false);
                    }}
                    className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:bg-white/10 hover:text-white"
                  >
                    <BookOpen className="h-4 w-4 text-blue-400 shrink-0" aria-hidden="true" />
                    <span>{t.nav.wiki}</span>
                  </a>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => handleLinkClick('communities')}
              className="mt-2 inline-flex w-full items-center justify-center gap-1.5 rounded-full glass-btn-emerald px-4 py-2.5 text-sm font-medium text-white transition-all cursor-pointer"
            >
              <Users className="h-4 w-4 shrink-0" aria-hidden="true" />
              {t.nav.communities}
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
