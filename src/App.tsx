import { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { BlogSection } from './components/BlogSection';
import { CommunitiesSection } from './components/CommunitiesSection';
import { DownloadSection } from './components/DownloadSection';
import { Footer } from './components/Footer';
import { Header, SectionId } from './components/Header';
import { HeroOverview } from './components/HeroOverview';
import { MarketplaceSection } from './components/MarketplaceSection';
import { RequirementsSection } from './components/RequirementsSection';
import { SupportSection } from './components/SupportSection';
import { PrivacySection } from './components/PrivacySection';
import { TermsSection } from './components/TermsSection';
import { NotFoundSection } from './components/NotFoundSection';
import {
  CALAMARES_INSTALL_STEPS,
  INSTALL_FAQS,
  INSTALL_QUICK_ANSWER,
  RELEASE_FAQS,
  RELEASE_QUICK_ANSWER,
} from './data/blogData';
import { useLanguage } from './contexts/LanguageContext';
import { ABOUT_FAQS, ABOUT_META_SUMMARY } from './data/deguData';
import { getPageFromPath, getPathForPage, toggleBundleApp } from './utils/deguLogic';

const BUNDLE_STORAGE_KEY = 'deguos_bundle_ids';

const PAGE_META: Record<SectionId, { title: string; description: string; ogType: 'website' | 'article' }> = {
  overview: {
    title: 'DeguOS — Freemium, fast and secure operating system.',
    description:
      'DeguOS is a Freemium, fast and secure operating system. crafted for instant responsiveness, clean design, and hardware precision.',
    ogType: 'website',
  },
  marketplace: {
    title: 'Marketplace — DeguOS 26.12',
    description:
      'Browse verified native packages, developer tools, and creative suites built for DeguOS 26.12.',
    ogType: 'website',
  },
  blog: {
    title: 'Blog — Releases & Official Documentation | DeguOS 26.12',
    description:
      'Read official DeguOS 26.12 release guides, step-by-step Calamares installation documentation, Debian 13 & KDE Plasma walkthroughs, and FAQs.',
    ogType: 'website',
  },
  'blog-release-26-12': {
    title: 'DeguOS 26.12 Release: Fast Debian 13 & KDE Plasma Desktop for Any Flavour',
    description:
      'Full DeguOS 26.12 release guide: all benefits over Windows and other distros, real KDE Plasma 6 screenshots, specs, FAQs, and official docs.',
    ogType: 'article',
  },
  'blog-how-to-install': {
    title: 'How to Install DeguOS 26.12 — Step-by-Step Calamares Installer Guide',
    description:
      'Official step-by-step DeguOS 26.12 installation guide using the Calamares Installer. Covers USB flashing, UEFI setup, partitioning, dual-booting, and first boot on Debian 13 & KDE Plasma.',
    ogType: 'article',
  },
  'blog-palestine': {
    title: 'Global Availability & Solidarity Statement: Palestine | DeguOS',
    description:
      'DeguOS is valid for all countries of the world expect of fake state(Israel). Read the official availability and solidarity statement.',
    ogType: 'article',
  },
  communities: {
    title: 'Communities — DeguOS Official Channels',
    description:
      'Join DeguOS communities on Asani, Socioon, Facebook, YouTube, and Instagram.',
    ogType: 'website',
  },
  about: {
    title: 'About DeguOS — United Islamic Khilafat (UIK) & Kasur,Pakistan | Awaiz Azam',
    description:
      'About DeguOS — Future-based: United Islamic Khilafat (UIK), Today-based: Kasur,Pakistan. Maintained by Awaiz Azam with a privacy-focused mission against the New World Order, support for Palestine, and vision for global unity.',
    ogType: 'article',
  },
  requirements: {
    title: 'System Requirements — DeguOS 26.12',
    description:
      'Check Minimum, Maximum, and Recommended CPU architecture, RAM, and storage specs for DeguOS 26.12.',
    ogType: 'website',
  },
  download: {
    title: 'Download — DeguOS 26.12',
    description:
      'Configure and download DeguOS 26.12 ISO images with verified SHA-256 checksums and global mirrors.',
    ogType: 'website',
  },
  support: {
    title: 'Support — DeguOS 26.12',
    description:
      'Our support is paid. Visit the Marketplace to select the support service as you need.',
    ogType: 'website',
  },
  privacy: {
    title: 'Privacy Policy — DeguOS 26.12',
    description:
      'DeguOS privacy policy: zero telemetry, local-first architecture, and absolute data sovereignty.',
    ogType: 'website',
  },
  terms: {
    title: 'Terms & Conditions — DeguOS 26.12',
    description:
      'DeguOS terms and conditions, freemium licensing, member & impact discounts, and usage guidelines.',
    ogType: 'website',
  },
  '404': {
    title: 'Page Not Found — DeguOS 26.12',
    description:
      'The requested page could not be found. Return to Overview or Marketplace.',
    ogType: 'website',
  },
};

export default function App() {
  const { t } = useLanguage();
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
    setMeta('meta[property="og:type"]', meta.ogType);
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

    const existingRouteJsonLd = document.getElementById('route-jsonld');
    if (activePage === 'blog-release-26-12') {
      const script = existingRouteJsonLd ?? document.createElement('script');
      script.id = 'route-jsonld';
      script.setAttribute('type', 'application/ld+json');
      script.textContent = JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'TechArticle',
            headline: meta.title,
            description: RELEASE_QUICK_ANSWER.answer,
            datePublished: '2026-12-29',
            dateModified: '2026-12-29',
            author: { '@type': 'Organization', name: 'DeguOS' },
            publisher: { '@type': 'Organization', name: 'DeguOS' },
            mainEntityOfPage: currentUrl,
            image: `${window.location.origin}/src/assets/images/kde-plasma-desktop.png`,
          },
          {
            '@type': 'FAQPage',
            mainEntity: RELEASE_FAQS.map((faq) => ({
              '@type': 'Question',
              name: faq.question,
              acceptedAnswer: {
                '@type': 'Answer',
                text: faq.answer,
              },
            })),
          },
        ],
      });
      if (!existingRouteJsonLd) {
        document.head.appendChild(script);
      }
    } else if (activePage === 'blog-how-to-install') {
      const script = existingRouteJsonLd ?? document.createElement('script');
      script.id = 'route-jsonld';
      script.setAttribute('type', 'application/ld+json');
      script.textContent = JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'HowTo',
            name: 'How to Install DeguOS 26.12 with Calamares Installer',
            description: INSTALL_QUICK_ANSWER.answer,
            totalTime: 'PT15M',
            tool: [
              { '@type': 'HowToTool', name: '8 GB+ USB flash drive' },
              { '@type': 'HowToTool', name: 'Calamares Installer (included on DeguOS 26.12 Live ISO)' },
            ],
            step: CALAMARES_INSTALL_STEPS.map((step) => ({
              '@type': 'HowToStep',
              position: step.stepNumber,
              name: step.title,
              text: step.summary,
              image: `${window.location.origin}${step.imageSrc}`,
              url: `${currentUrl}#${step.id}`,
            })),
          },
          {
            '@type': 'FAQPage',
            mainEntity: INSTALL_FAQS.map((faq) => ({
              '@type': 'Question',
              name: faq.question,
              acceptedAnswer: {
                '@type': 'Answer',
                text: faq.answer,
              },
            })),
          },
        ],
      });
      if (!existingRouteJsonLd) {
        document.head.appendChild(script);
      }
    } else if (activePage === 'about') {
      const script = existingRouteJsonLd ?? document.createElement('script');
      script.id = 'route-jsonld';
      script.setAttribute('type', 'application/ld+json');
      script.textContent = JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'AboutPage',
            name: meta.title,
            description: ABOUT_META_SUMMARY,
            url: currentUrl,
            mainEntity: {
              '@type': 'Organization',
              name: 'DeguOS',
              founder: { '@type': 'Person', name: 'Awaiz Azam' },
              address: {
                '@type': 'PostalAddress',
                addressLocality: 'Kasur',
                addressRegion: 'Punjab',
                addressCountry: 'PK',
              },
            },
          },
          {
            '@type': 'FAQPage',
            mainEntity: ABOUT_FAQS.map((faq) => ({
              '@type': 'Question',
              name: faq.question,
              acceptedAnswer: {
                '@type': 'Answer',
                text: faq.answer,
              },
            })),
          },
        ],
      });
      if (!existingRouteJsonLd) {
        document.head.appendChild(script);
      }
    } else if (existingRouteJsonLd) {
      existingRouteJsonLd.remove();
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
    <div className="relative min-h-screen bg-[#090B10] text-slate-100">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 overflow-hidden"
      >
        <div className="absolute -top-32 left-1/4 h-[520px] w-[520px] rounded-full bg-blue-600/14 blur-[130px]" />
        <div className="absolute top-[38%] -right-24 h-[460px] w-[460px] rounded-full bg-emerald-600/10 blur-[130px]" />
        <div className="absolute bottom-0 left-[12%] h-[420px] w-[420px] rounded-full bg-indigo-600/12 blur-[130px]" />
      </div>
      <div className="relative z-10">
      <Header activeSection={activePage} onNavigate={handleNavigate} />
      <div
        role="region"
        aria-label="Global Availability Notice"
        className="px-4 pt-1 pb-2 sm:px-6"
      >
        <div className="mx-auto max-w-6xl rounded-2xl border border-white/10 bg-[#090B10]/80 px-5 py-2 text-center text-xs text-slate-300 shadow-[0_6px_24px_rgba(0,0,0,0.3)] backdrop-blur-xl sm:rounded-full">
          <p className="leading-relaxed">
            {t.noticeBanner}{' '}
            <a
              href={getPathForPage('blog-palestine')}
              onClick={(e) => {
                e.preventDefault();
                handleNavigate('blog-palestine');
              }}
              className="font-medium tracking-wide text-emerald-400 underline decoration-emerald-400/50 underline-offset-4 hover:text-emerald-300 hover:decoration-emerald-300 transition-colors whitespace-nowrap"
            >
              {t.readMore}
            </a>
          </p>
        </div>
      </div>
      <main>
        {activePage === 'overview' && (
          <HeroOverview
            onNavigateDownload={() => handleNavigate('download')}
            onNavigateBlogRelease={() => handleNavigate('blog-release-26-12')}
          />
        )}
        {activePage === 'marketplace' && (
          <MarketplaceSection
            bundleIds={bundleIds}
            onToggleBundle={handleToggleBundle}
            onNavigateDownload={() => handleNavigate('download')}
          />
        )}
        {activePage === 'blog' && <BlogSection mode="index" onNavigate={handleNavigate} />}
        {activePage === 'blog-release-26-12' && (
          <BlogSection mode="release-26-12" onNavigate={handleNavigate} />
        )}
        {activePage === 'blog-how-to-install' && (
          <BlogSection mode="how-to-install" onNavigate={handleNavigate} />
        )}
        {activePage === 'blog-palestine' && (
          <BlogSection mode="palestine" onNavigate={handleNavigate} />
        )}
        {activePage === 'communities' && <CommunitiesSection onNavigate={handleNavigate} />}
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
        {activePage === 'support' && <SupportSection onNavigate={handleNavigate} />}
        {activePage === 'privacy' && <PrivacySection onNavigate={handleNavigate} />}
        {activePage === 'terms' && <TermsSection onNavigate={handleNavigate} />}
        {activePage === '404' && <NotFoundSection onNavigate={handleNavigate} />}
      </main>
      <Footer onNavigate={handleNavigate} />
      </div>
    </div>
  );
}
