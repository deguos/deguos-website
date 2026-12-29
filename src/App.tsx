import { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { DownloadSection } from './components/DownloadSection';
import { Footer } from './components/Footer';
import { Header, SectionId } from './components/Header';
import { HeroOverview } from './components/HeroOverview';
import { MarketplaceSection } from './components/MarketplaceSection';
import { RequirementsSection } from './components/RequirementsSection';
import { getPageFromPath, getPathForPage, toggleBundleApp } from './utils/deguLogic';

const BUNDLE_STORAGE_KEY = 'deguos_bundle_ids';

const PAGE_META: Record<SectionId, { title: string; description: string }> = {
  overview: {
    title: 'DeguOS — Freemium, fast and secure operating system.',
    description:
      'DeguOS is a Freemium, fast and secure operating system. crafted for instant responsiveness, clean design, and hardware precision.',
  },
  marketplace: {
    title: 'Marketplace — DeguOS 26.12',
    description:
      'Browse verified native packages, developer tools, and creative suites built for DeguOS 26.12.',
  },
  about: {
    title: 'About — DeguOS 26.12',
    description:
      'Learn about the engineering principles, immutable core, and hardware support behind DeguOS 26.12.',
  },
  requirements: {
    title: 'System Requirements — DeguOS 26.12',
    description:
      'Check Minimum, Maximum, and Recommended CPU architecture, RAM, and storage specs for DeguOS 26.12.',
  },
  download: {
    title: 'Download — DeguOS 26.12',
    description:
      'Configure and download DeguOS 26.12 ISO images with verified SHA-256 checksums and global mirrors.',
  },
};

export default function App() {
  const [activePage, setActivePage] = useState<SectionId>(() =>
    typeof window !== 'undefined' ? getPageFromPath(window.location.pathname) : 'overview'
  );
  const [bundleIds, setBundleIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(BUNDLE_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          return parsed.filter((item): item is string => typeof item === 'string');
        }
      }
    } catch {
      // Ignore storage failures
    }
    return [];
  });

  useEffect(() => {
    try {
      localStorage.setItem(BUNDLE_STORAGE_KEY, JSON.stringify(bundleIds));
    } catch {
      // Ignore storage failures
    }
  }, [bundleIds]);

  useEffect(() => {
    const meta = PAGE_META[activePage];
    const currentUrl = window.location.origin + window.location.pathname;
    document.title = meta.title;

    const setMeta = (selector: string, content: string) => {
      const el = document.querySelector(selector);
      if (el) {
        el.setAttribute('content', content);
      }
    };

    setMeta('meta[name="description"]', meta.description);
    setMeta('meta[property="og:title"]', meta.title);
    setMeta('meta[property="og:description"]', meta.description);
    setMeta('meta[property="og:url"]', currentUrl);
    setMeta('meta[name="twitter:title"]', meta.title);
    setMeta('meta[name="twitter:description"]', meta.description);
    setMeta('meta[name="twitter:url"]', currentUrl);

    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) {
      canonical.setAttribute('href', currentUrl);
    }
  }, [activePage]);

  useEffect(() => {
    const handlePopState = () => {
      setActivePage(getPageFromPath(window.location.pathname));
      window.scrollTo({ top: 0, behavior: 'auto' });
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleNavigate = (page: SectionId) => {
    setActivePage(page);
    const nextPath = getPathForPage(page);
    if (window.location.pathname !== nextPath) {
      window.history.pushState(null, '', nextPath);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleToggleBundle = (appId: string) => {
    setBundleIds((prev) => toggleBundleApp(prev, appId));
  };

  return (
    <div className="min-h-screen bg-[#090B10] text-slate-100">
      <Header activeSection={activePage} onNavigate={handleNavigate} />
      <main>
        {activePage === 'overview' && (
          <HeroOverview onNavigateDownload={() => handleNavigate('download')} />
        )}
        {activePage === 'marketplace' && (
          <MarketplaceSection
            bundleIds={bundleIds}
            onToggleBundle={handleToggleBundle}
            onNavigateDownload={() => handleNavigate('download')}
          />
        )}
        {activePage === 'about' && <AboutSection />}
        {activePage === 'requirements' && (
          <RequirementsSection onNavigateDownload={() => handleNavigate('download')} />
        )}
        {activePage === 'download' && (
          <DownloadSection
            bundleIds={bundleIds}
            onClearBundle={() => setBundleIds([])}
          />
        )}
      </main>
      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
