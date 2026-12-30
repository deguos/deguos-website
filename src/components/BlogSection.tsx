import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Globe,
  HardDrive,
  ShieldCheck,
  Usb,
} from 'lucide-react';
import {
  BLOG_POSTS,
  CALAMARES_INSTALL_STEPS,
  DEGUOS_ALL_BENEFITS,
  DEGUOS_COMPARISON_ROWS,
  INSTALL_FAQS,
  INSTALL_QUICK_ANSWER,
  INSTALL_USB_TOOLS,
  KDE_PLASMA_FIGURES,
  PALESTINE_STATEMENT,
  POST_INSTALL_CHECKLIST,
  RELEASE_FAQS,
  RELEASE_QUICK_ANSWER,
} from '../data/blogData';
import { PERFORMANCE_METRICS, SYSTEM_REQUIREMENTS } from '../data/deguData';
import { getPathForPage } from '../utils/deguLogic';
import { SectionId } from './Header';
import { OptimizedImage } from './OptimizedImage';

interface BlogSectionProps {
  mode: 'index' | 'release-26-12' | 'how-to-install' | 'palestine';
  onNavigate: (page: SectionId) => void;
}

function getAssetDimensions(path: string): { width: number; height: number } {
  if (path.includes('kde-plasma-')) {
    return { width: 1920, height: 1080 };
  }
  if (path.includes('dpflag_b4d9b46e')) {
    return { width: 1408, height: 704 };
  }
  return { width: 1280, height: 720 };
}

export function BlogSection({ mode, onNavigate }: BlogSectionProps) {
  if (mode === 'index') {
    const [leadPost, ...morePosts] = BLOG_POSTS;
    return (
      <section id="blog" className="py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-blue-400">
              DeguOS Journal &amp; Official Docs
            </p>
            <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Releases, Installation &amp; Desktop Guides
            </h1>
            <p className="mt-3 text-base leading-relaxed text-slate-400">
              Step-by-step official documentation, release deep dives, and honest desktop guides
              built around speed, Debian 13 stability, and KDE Plasma flexibility.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6">
            {leadPost && (
              <article className="overflow-hidden rounded-2xl border border-white/10 bg-[#0D1018] transition-colors duration-150 hover:border-white/20">
                <div className="grid grid-cols-1 lg:grid-cols-12">
                  <a
                    href={getPathForPage(leadPost.route)}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(leadPost.route);
                    }}
                    className="block lg:col-span-6 overflow-hidden bg-[#10141F]"
                  >
                    <OptimizedImage
                      src={leadPost.coverImage}
                      alt={leadPost.coverAlt}
                      {...getAssetDimensions(leadPost.coverImage)}
                      loading="eager"
                      decoding="sync"
                      fetchPriority="high"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover aspect-[16/9]"
                    />
                  </a>

                  <div className="flex flex-col justify-between p-7 lg:col-span-6 lg:p-8">
                    <div>
                      <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400">
                        <span className="font-medium text-blue-400">{leadPost.kicker}</span>
                        <span aria-hidden="true">·</span>
                        <time dateTime={leadPost.publishedIso}>{leadPost.publishedAt}</time>
                        <span aria-hidden="true">·</span>
                        <span>{leadPost.readTime}</span>
                      </div>

                      <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight text-white">
                        <a
                          href={getPathForPage(leadPost.route)}
                          onClick={(e) => {
                            e.preventDefault();
                            onNavigate(leadPost.route);
                          }}
                          className="hover:text-blue-400 transition-colors"
                        >
                          {leadPost.title}
                        </a>
                      </h2>

                      <p className="mt-3 text-sm leading-relaxed text-slate-300">
                        {leadPost.excerpt}
                      </p>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                      <span className="text-xs text-slate-400">By {leadPost.author}</span>
                      <a
                        href={getPathForPage(leadPost.route)}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate(leadPost.route);
                        }}
                        className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-blue-500 whitespace-nowrap shrink-0"
                      >
                        Open Installation Guide
                        <ArrowRight className="h-4 w-4" />
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            )}

            {morePosts.length > 0 && (
              <div
                className={`grid grid-cols-1 gap-6 ${
                  morePosts.length > 1 ? 'md:grid-cols-2' : ''
                }`}
              >
                {morePosts.map((post) => (
                  <article
                    key={post.slug}
                    className={`overflow-hidden rounded-2xl border border-white/10 bg-[#0D1018] transition-colors duration-150 hover:border-white/20 ${
                      morePosts.length === 1 ? 'grid grid-cols-1 lg:grid-cols-12' : 'flex flex-col'
                    }`}
                  >
                    <a
                      href={getPathForPage(post.route)}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(post.route);
                      }}
                      className={`block overflow-hidden bg-[#10141F] ${
                        morePosts.length === 1 ? 'lg:col-span-5' : ''
                      }`}
                    >
                      <OptimizedImage
                        src={post.coverImage}
                        alt={post.coverAlt}
                        {...getAssetDimensions(post.coverImage)}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover aspect-[16/9]"
                      />
                    </a>
                    <div
                      className={`flex flex-1 flex-col justify-between p-6 lg:p-7 ${
                        morePosts.length === 1 ? 'lg:col-span-7' : ''
                      }`}
                    >
                      <div>
                        <div className="flex flex-wrap items-center gap-2.5 text-xs text-slate-400">
                          <span className="font-medium text-blue-400">{post.kicker}</span>
                          <span aria-hidden="true">·</span>
                          <time dateTime={post.publishedIso}>{post.publishedAt}</time>
                          <span aria-hidden="true">·</span>
                          <span>{post.readTime}</span>
                        </div>

                        <h2 className="mt-2.5 font-display text-xl font-semibold tracking-tight text-white">
                          <a
                            href={getPathForPage(post.route)}
                            onClick={(e) => {
                              e.preventDefault();
                              onNavigate(post.route);
                            }}
                            className="hover:text-blue-400 transition-colors"
                          >
                            {post.title}
                          </a>
                        </h2>

                        <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                          {post.excerpt}
                        </p>
                      </div>

                      <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                        <span className="text-xs text-slate-400">By {post.author}</span>
                        <a
                          href={getPathForPage(post.route)}
                          onClick={(e) => {
                            e.preventDefault();
                            onNavigate(post.route);
                          }}
                          className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-400 hover:text-blue-300 transition-colors"
                        >
                          Read Article
                          <ArrowRight className="h-4 w-4" />
                        </a>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    );
  }

  if (mode === 'how-to-install') {
    return (
      <section id="blog-how-to-install" className="py-14 lg:py-20">
        <div className="mx-auto max-w-4xl px-6">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs text-slate-400"
          >
            <a
              href={getPathForPage('overview')}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('overview');
              }}
              className="hover:text-white transition-colors"
            >
              Overview
            </a>
            <span aria-hidden="true">/</span>
            <a
              href={getPathForPage('blog')}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('blog');
              }}
              className="hover:text-white transition-colors"
            >
              Blog
            </a>
            <span aria-hidden="true">/</span>
            <span className="text-slate-200">How to Install DeguOS 26.12</span>
          </nav>

          <article className="mt-6">
            <header>
              <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400">
                <span className="font-medium text-blue-400">
                  Official Installation Documentation
                </span>
                <span aria-hidden="true">·</span>
                <time dateTime="2026-12-29">Updated December 29, 2026</time>
                <span aria-hidden="true">·</span>
                <span>Calamares Installer · Debian 13 &amp; KDE Plasma</span>
              </div>

              <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-[2.6rem] lg:leading-[1.12]">
                How to Install DeguOS 26.12: Step-by-Step Calamares Installer Guide
              </h1>

              <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-300 sm:text-lg">
                Whether you are replacing a slow Windows installation or dual-booting alongside it,
                the visual Calamares Installer walks you through every screen cleanly—from region and
                keyboard tests to drive partitioning and first reboot.
              </p>
            </header>

            {/* AEO Quick Answer Callout */}
            <aside
              aria-label="Quick Installation Summary"
              className="mt-8 rounded-2xl border border-blue-500/25 bg-blue-500/10 p-6"
            >
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue-300">
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                Quick Answer — {INSTALL_QUICK_ANSWER.question}
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-200 sm:text-base">
                {INSTALL_QUICK_ANSWER.answer}
              </p>
            </aside>

            {/* Jump-Link Table of Contents */}
            <nav
              aria-label="Installation guide sections"
              className="mt-8 rounded-2xl border border-white/10 bg-[#0D1018] p-6"
            >
              <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                On This Page
              </h2>
              <div className="mt-4 grid grid-cols-1 gap-x-6 gap-y-2.5 text-sm sm:grid-cols-2">
                <a
                  href="#prerequisites"
                  className="text-slate-200 hover:text-blue-400 transition-colors"
                >
                  1. Before You Begin &amp; Requirements
                </a>
                <a
                  href="#bootable-usb"
                  className="text-slate-200 hover:text-blue-400 transition-colors"
                >
                  2. Download, Verify &amp; Flash Bootable USB
                </a>
                <a
                  href="#boot-live-media"
                  className="text-slate-200 hover:text-blue-400 transition-colors"
                >
                  3. Boot UEFI / BIOS Into Live KDE Desktop
                </a>
                <a
                  href="#calamares-walkthrough"
                  className="text-slate-200 hover:text-blue-400 transition-colors"
                >
                  4. Calamares Installer (Steps 1–8 With Images)
                </a>
                <a
                  href="#post-install"
                  className="text-slate-200 hover:text-blue-400 transition-colors"
                >
                  5. First Boot &amp; Post-Install Checklist
                </a>
                <a
                  href="#install-faq"
                  className="text-slate-200 hover:text-blue-400 transition-colors"
                >
                  6. Frequently Asked Questions
                </a>
              </div>
            </nav>

            {/* Section 1: Prerequisites & System Requirements */}
            <section id="prerequisites" aria-labelledby="prereq-heading" className="mt-14">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <h2
                    id="prereq-heading"
                    className="font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl"
                  >
                    1. Before You Begin &amp; Hardware Checklist
                  </h2>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">
                    Make sure you have an 8 GB or larger USB flash drive, a backup of any important
                    personal files, and hardware meeting DeguOS 26.12 specifications.
                  </p>
                </div>
                <a
                  href={getPathForPage('download')}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('download');
                  }}
                  className="text-sm font-medium text-blue-400 hover:text-blue-300 transition-colors"
                >
                  Download ISO First →
                </a>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
                {SYSTEM_REQUIREMENTS.map((tier) => (
                  <div
                    key={tier.tier}
                    className="rounded-2xl border border-white/10 bg-[#0D1018] p-6"
                  >
                    <h3 className="font-display text-lg font-semibold text-white">{tier.tier}</h3>
                    <dl className="mt-4 space-y-2.5 text-sm">
                      <div className="flex items-center justify-between gap-2">
                        <dt className="text-slate-400">CPU Architecture</dt>
                        <dd className="font-medium text-slate-100 text-right">{tier.cpu}</dd>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <dt className="text-slate-400">RAM</dt>
                        <dd className="font-medium text-slate-100 text-right">{tier.ram}</dd>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <dt className="text-slate-400">Storage Space</dt>
                        <dd className="font-medium text-slate-100 text-right">{tier.storage}</dd>
                      </div>
                    </dl>
                  </div>
                ))}
              </div>
            </section>

            {/* Section 2: Download, Checksum & Bootable USB */}
            <section id="bootable-usb" aria-labelledby="usb-heading" className="mt-16">
              <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-blue-400">
                <Usb className="h-4 w-4" aria-hidden="true" />
                Preparation
              </div>
              <h2
                id="usb-heading"
                className="mt-1.5 font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl"
              >
                2. Verify ISO &amp; Create Your Bootable USB Drive
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">
                Pick your preferred flavour on the Download page (Workstation, Creator Studio, or
                Minimal Core), verify its SHA-256 checksum, then flash it onto an empty USB stick.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
                {INSTALL_USB_TOOLS.map((tool) => (
                  <div
                    key={tool.name}
                    className="rounded-2xl border border-white/10 bg-[#0D1018] p-6"
                  >
                    <p className="text-xs font-medium text-blue-400">{tool.platforms}</p>
                    <h3 className="mt-1.5 font-display text-lg font-semibold text-white">
                      {tool.name}
                    </h3>
                    <p className="mt-1 text-xs text-slate-400">{tool.recommendedFor}</p>
                    <p className="mt-3 text-sm leading-relaxed text-slate-300">{tool.steps}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Section 3: Boot Live Media */}
            <section id="boot-live-media" aria-labelledby="boot-live-heading" className="mt-16">
              <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-blue-400">
                <HardDrive className="h-4 w-4" aria-hidden="true" />
                UEFI &amp; Live Environment
              </div>
              <h2
                id="boot-live-heading"
                className="mt-1.5 font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl"
              >
                3. Boot From USB Into the DeguOS 26.12 Live Session
              </h2>
              <div className="mt-5 rounded-2xl border border-white/10 bg-[#0D1018] p-6">
                <ol className="space-y-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                  <li>
                    <strong className="text-white">Open your One-Time Boot Menu:</strong> Plug in
                    your flashed DeguOS USB drive, power on your PC, and tap your manufacturer boot
                    key (<code className="text-blue-300">F12</code> on Dell/Lenovo,{' '}
                    <code className="text-blue-300">F8</code> on ASUS,{' '}
                    <code className="text-blue-300">F9</code> on HP, or{' '}
                    <code className="text-blue-300">F11</code> on MSI).
                  </li>
                  <li>
                    <strong className="text-white">Select UEFI USB Boot:</strong> Pick the entry
                    labeled <code className="text-blue-300">UEFI: [Your USB Drive]</code>. On the
                    DeguOS GRUB screen, press <code className="text-blue-300">Enter</code> on{' '}
                    <em>Start DeguOS 26.12 Live (KDE Plasma)</em>.
                  </li>
                  <li>
                    <strong className="text-white">Test hardware, then launch Calamares:</strong>{' '}
                    Once the KDE Plasma live desktop loads, double-click{' '}
                    <strong className="text-white">Install DeguOS 26.12</strong> on the desktop
                    to start the 8-step Calamares Installer shown below.
                  </li>
                </ol>
              </div>
            </section>

            {/* Section 4: Full 8-Step Calamares Installer Walkthrough */}
            <section
              id="calamares-walkthrough"
              aria-labelledby="calamares-heading"
              className="mt-16"
            >
              <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-blue-400">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                Guided Installer Reference
              </div>
              <h2
                id="calamares-heading"
                className="mt-1.5 font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl"
              >
                4. Complete Calamares Installer Walkthrough (Steps 1–8)
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">
                Each screen below matches the exact Calamares progress rail on the left side of the
                DeguOS 26.12 installer: Welcome, Location, Keyboard, Partitions, Users, Summary,
                Install, and Finish.
              </p>

              {/* Quick Step Pill Rail */}
              <div className="mt-6 flex flex-wrap gap-2">
                {CALAMARES_INSTALL_STEPS.map((step) => (
                  <a
                    key={step.id}
                    href={`#${step.id}`}
                    className="rounded-lg border border-white/10 bg-[#0D1018] px-3 py-1.5 text-xs font-medium text-slate-300 hover:border-blue-500/40 hover:text-white transition-colors"
                  >
                    {step.stepNumber}. {step.sidebarLabel}
                  </a>
                ))}
              </div>

              <div className="mt-8 space-y-12">
                {CALAMARES_INSTALL_STEPS.map((step) => (
                  <article
                    key={step.id}
                    id={step.id}
                    className="scroll-mt-24 overflow-hidden rounded-2xl border border-white/10 bg-[#0D1018]"
                  >
                    <div className="border-b border-white/10 px-6 py-5 sm:px-7">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                        <span className="font-mono font-semibold text-blue-400">
                          CALAMARES SCREEN 0{step.stepNumber} · {step.sidebarLabel.toUpperCase()}
                        </span>
                        <span className="text-slate-500">Step {step.stepNumber} of 8</span>
                      </div>
                      <h3 className="mt-2 font-display text-xl font-semibold text-white sm:text-2xl">
                        {step.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-300 sm:text-base">
                        {step.summary}
                      </p>
                    </div>

                    <figure className="bg-[#080B11]">
                      <OptimizedImage
                        src={step.imageSrc}
                        alt={step.imageAlt}
                        {...getAssetDimensions(step.imageSrc)}
                        loading={step.stepNumber === 1 ? 'eager' : 'lazy'}
                        decoding="async"
                        fetchPriority={step.stepNumber === 1 ? 'high' : undefined}
                        referrerPolicy="no-referrer"
                        className="w-full object-cover aspect-[16/9]"
                      />
                      <figcaption className="border-t border-white/10 px-6 py-3 text-xs text-slate-400 sm:px-7">
                        {step.caption}
                      </figcaption>
                    </figure>

                    <div className="space-y-4 p-6 sm:px-7">
                      <ul className="space-y-2.5 text-sm leading-relaxed text-slate-200">
                        {step.instructions.map((instruction) => (
                          <li key={instruction} className="flex items-start gap-2.5">
                            <CheckCircle2
                              className="mt-0.5 h-4 w-4 shrink-0 text-blue-400"
                              aria-hidden="true"
                            />
                            <span>{instruction}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="rounded-xl border border-blue-500/20 bg-blue-500/5 px-4 py-3 text-xs leading-relaxed text-slate-300 sm:text-sm">
                        <strong className="text-blue-300">Tip:</strong> {step.tip}
                      </div>

                      {step.warning && (
                        <div className="flex items-start gap-2.5 rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-xs leading-relaxed text-amber-200 sm:text-sm">
                          <AlertTriangle
                            className="mt-0.5 h-4 w-4 shrink-0 text-amber-400"
                            aria-hidden="true"
                          />
                          <div>
                            <strong className="text-amber-300">Caution:</strong> {step.warning}
                          </div>
                        </div>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            </section>

            {/* Section 5: Post-Install First Boot Checklist */}
            <section id="post-install" aria-labelledby="post-install-heading" className="mt-16">
              <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-blue-400">
                <ClipboardCheck className="h-4 w-4" aria-hidden="true" />
                First Boot
              </div>
              <h2
                id="post-install-heading"
                className="mt-1.5 font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl"
              >
                5. First Boot &amp; Post-Install Checklist
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">
                Once you sign into your new DeguOS 26.12 KDE Plasma desktop, take two minutes to
                complete these four quick checks.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
                {POST_INSTALL_CHECKLIST.map((task) => (
                  <div
                    key={task.title}
                    className="rounded-2xl border border-white/10 bg-[#0D1018] p-6"
                  >
                    <h3 className="font-display text-lg font-semibold text-white">{task.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">
                      {task.description}
                    </p>
                    {task.command && (
                      <pre className="mt-3 overflow-x-auto rounded-lg border border-white/10 bg-[#07090D] px-3 py-2 font-mono text-xs text-blue-300">
                        <code>{task.command}</code>
                      </pre>
                    )}
                  </div>
                ))}
              </div>
            </section>

            {/* Section 6: Frequently Asked Questions */}
            <section id="install-faq" aria-labelledby="install-faq-heading" className="mt-16">
              <h2
                id="install-faq-heading"
                className="font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl"
              >
                6. Installation Frequently Asked Questions
              </h2>
              <dl className="mt-6 space-y-4">
                {INSTALL_FAQS.map((faq) => (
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
            </section>

            {/* Bottom Navigation & CTA */}
            <div className="mt-14 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-[#0D1018] p-7">
              <div>
                <h2 className="font-display text-xl font-semibold text-white">
                  Ready to install DeguOS 26.12?
                </h2>
                <p className="mt-1 text-sm text-slate-400">
                  Grab your flavour ISO, verify its SHA-256 hash, and boot straight into Calamares.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={getPathForPage('blog-release-26-12')}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('blog-release-26-12');
                  }}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-4 py-2.5 text-sm font-medium text-slate-200 hover:border-white/30 hover:text-white transition-colors"
                >
                  <ArrowLeft className="h-4 w-4" />
                  26.12 Release Notes
                </a>
                <button
                  type="button"
                  onClick={() => onNavigate('download')}
                  className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-500 transition-colors cursor-pointer"
                >
                  Download DeguOS 26.12 ISO
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </article>
        </div>
      </section>
    );
  }

  if (mode === 'palestine') {
    return (
      <section id="blog-palestine" className="py-14 lg:py-20">
        <div className="mx-auto max-w-4xl px-6">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs text-slate-400"
          >
            <a
              href={getPathForPage('overview')}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('overview');
              }}
              className="hover:text-white transition-colors"
            >
              Overview
            </a>
            <span aria-hidden="true">/</span>
            <a
              href={getPathForPage('blog')}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('blog');
              }}
              className="hover:text-white transition-colors"
            >
              Blog
            </a>
            <span aria-hidden="true">/</span>
            <span className="text-slate-200">Palestine &amp; Global Availability</span>
          </nav>

          <article className="mt-6">
            <header>
              <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400">
                <span className="font-medium text-blue-400">Policy &amp; Statement · Global Access</span>
                <span aria-hidden="true">·</span>
                <time dateTime="2026-12-29">December 29, 2026</time>
                <span aria-hidden="true">·</span>
                <span>DeguOS Project</span>
              </div>

              <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-[2.5rem] lg:leading-[1.15]">
                {PALESTINE_STATEMENT.title}
              </h1>

              <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-300 sm:text-lg">
                {PALESTINE_STATEMENT.lead}
              </p>
            </header>

            <figure className="mt-8 overflow-hidden rounded-2xl border border-white/10 bg-[#0D1018]">
              <OptimizedImage
                src="/assets/aistudio/dpflag_b4d9b46e.jpeg"
                alt="Palestinian flag featuring the embroidered DeguOS logo and wordmark"
                width={1408}
                height={704}
                loading="eager"
                decoding="sync"
                fetchPriority="high"
                className="block h-auto w-full object-cover"
              />
            </figure>

            <aside
              aria-label="Official Notice"
              className="mt-8 rounded-2xl border border-blue-500/25 bg-blue-500/10 p-6"
            >
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue-300">
                <Globe className="h-4 w-4" aria-hidden="true" />
                Availability Notice
              </div>
              <p className="mt-2.5 text-sm font-medium leading-relaxed text-white sm:text-base">
                {PALESTINE_STATEMENT.noticeBanner}
              </p>
            </aside>

            <div className="mt-10 space-y-6">
              {PALESTINE_STATEMENT.sections.map((section) => (
                <section
                  key={section.heading}
                  className="rounded-2xl border border-white/10 bg-[#0D1018] p-6 sm:p-7"
                >
                  <h2 className="font-display text-xl font-semibold text-white">
                    {section.heading}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300 sm:text-base">
                    {section.body}
                  </p>
                </section>
              ))}
            </div>

            <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-[#0D1018] p-7">
              <div>
                <h2 className="font-display text-xl font-semibold text-white">
                  Explore DeguOS 26.12
                </h2>
                <p className="mt-1 text-sm text-slate-400">
                  Download any DeguOS flavour with SHA-256 verification or follow the Calamares
                  installation guide.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={getPathForPage('blog')}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('blog');
                  }}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-4 py-2.5 text-sm font-medium text-slate-200 hover:border-white/30 hover:text-white transition-colors"
                >
                  <ArrowLeft className="h-4 w-4" />
                  All Posts
                </a>
                <button
                  type="button"
                  onClick={() => onNavigate('download')}
                  className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-500 transition-colors cursor-pointer"
                >
                  Download DeguOS 26.12
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </article>
        </div>
      </section>
    );
  }

  return (
    <section id="blog-release-26-12" className="py-14 lg:py-20">
      <div className="mx-auto max-w-4xl px-6">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
          <a
            href={getPathForPage('overview')}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('overview');
            }}
            className="hover:text-white transition-colors"
          >
            Overview
          </a>
          <span aria-hidden="true">/</span>
          <a
            href={getPathForPage('blog')}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('blog');
            }}
            className="hover:text-white transition-colors"
          >
            Blog
          </a>
          <span aria-hidden="true">/</span>
          <span className="text-slate-200">DeguOS 26.12 Release</span>
        </nav>

        <article className="mt-6">
          <header>
            <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400">
              <span className="font-medium text-blue-400">DeguOS 26.12 Official Release</span>
              <span aria-hidden="true">·</span>
              <time dateTime="2026-12-29">December 29, 2026</time>
              <span aria-hidden="true">·</span>
              <span>Debian 13 &amp; KDE Plasma 6</span>
            </div>

            <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-[2.6rem] lg:leading-[1.12]">
              DeguOS 26.12 Release: Fast, Freemium Linux Desktop Built for Speed and Any Flavour
            </h1>

            <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-300 sm:text-lg">
              DeguOS gives you a fast, clutter-free desktop where apps open right away and updates
              never slow you down—combining Debian 13 stability with real KDE Plasma customization
              and clear official documentation.
            </p>
          </header>

          {/* AEO Direct Answer Box */}
          <aside
            aria-label="Quick Answer Summary"
            className="mt-8 rounded-2xl border border-blue-500/25 bg-blue-500/10 p-6"
          >
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue-300">
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              Quick Overview — {RELEASE_QUICK_ANSWER.question}
            </div>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-200 sm:text-base">
              {RELEASE_QUICK_ANSWER.answer}
            </p>
          </aside>

          {/* Real KDE Plasma Key Figures */}
          <div className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 lg:grid-cols-4">
            {PERFORMANCE_METRICS.map((metric) => (
              <div key={metric.label} className="bg-[#0D1018] p-5">
                <p className="text-xs font-medium text-slate-400">{metric.label}</p>
                <p className="mt-1.5 font-display text-xl font-semibold text-white tabular-nums sm:text-2xl">
                  {metric.value}
                </p>
                <p className="mt-1 text-xs text-slate-500">{metric.detail}</p>
              </div>
            ))}
          </div>

          {/* Section 1: All Benefits */}
          <section aria-labelledby="all-benefits-heading" className="mt-14">
            <h2
              id="all-benefits-heading"
              className="font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl"
            >
              All Benefits of DeguOS 26.12
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">
              Whether you are moving away from a heavy Windows setup or leaving behind complicated
              Linux distros, here is everything DeguOS 26.12 delivers out of the box.
            </p>

            <div className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-2">
              {DEGUOS_ALL_BENEFITS.map((benefit) => (
                <div
                  key={benefit.number}
                  className="rounded-2xl border border-white/10 bg-[#0D1018] p-6"
                >
                  <div className="flex items-center justify-between gap-3 text-xs">
                    <span className="font-mono text-blue-400">{benefit.number}.</span>
                    <span className="text-slate-400">{benefit.highlight}</span>
                  </div>
                  <h3 className="mt-3 font-display text-lg font-semibold text-white">
                    {benefit.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">{benefit.summary}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Section 2: Real KDE Plasma 6 Visual Tour */}
          <section aria-labelledby="kde-visual-tour-heading" className="mt-16">
            <h2
              id="kde-visual-tour-heading"
              className="font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl"
            >
              Inside DeguOS 26.12 with Real KDE Plasma 6
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">
              Real KDE Plasma desktop views showing everyday navigation, instant application search,
              panel customization for any flavour, and clean global theme settings.
            </p>

            <div className="mt-8 space-y-10">
              {KDE_PLASMA_FIGURES.map((item, idx) => (
                <figure
                  key={item.title}
                  className="overflow-hidden rounded-2xl border border-white/10 bg-[#0D1018]"
                >
                  <div className="bg-[#10141F]">
                    <OptimizedImage
                      src={item.imageSrc}
                      alt={item.imageAlt}
                      {...getAssetDimensions(item.imageSrc)}
                      loading={idx === 0 ? 'eager' : 'lazy'}
                      decoding="async"
                      fetchPriority={idx === 0 ? 'high' : undefined}
                      referrerPolicy="no-referrer"
                      className="w-full object-cover aspect-[16/9]"
                    />
                  </div>
                  <figcaption className="p-6">
                    <h3 className="font-display text-lg font-semibold text-white">{item.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-300">{item.details}</p>
                    <p className="mt-2 text-xs text-slate-500">{item.caption}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>

          {/* Section 3: Comparison Table (GEO / AEO structured entity data) */}
          <section aria-labelledby="comparison-heading" className="mt-16">
            <h2
              id="comparison-heading"
              className="font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl"
            >
              How DeguOS 26.12 Compares to Windows and Other Distros
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">
              Windows works well for familiar software, yet often feels heavy. Other Linux distros
              can feel unfinished. DeguOS bridges both worlds with real performance and clarity.
            </p>

            <div className="mt-6 overflow-x-auto rounded-2xl border border-white/10 bg-[#0D1018]">
              <table className="w-full min-w-[640px] text-left text-sm">
                <thead>
                  <tr className="border-b border-white/10 text-xs uppercase tracking-wider text-slate-400">
                    <th className="px-5 py-4 font-medium">Category</th>
                    <th className="px-5 py-4 font-medium">Windows</th>
                    <th className="px-5 py-4 font-medium">Other Linux Distros</th>
                    <th className="px-5 py-4 font-medium text-blue-400">DeguOS 26.12</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {DEGUOS_COMPARISON_ROWS.map((row) => (
                    <tr key={row.topic} className="align-top">
                      <td className="px-5 py-4 font-medium text-white">{row.topic}</td>
                      <td className="px-5 py-4 text-slate-400">{row.windows}</td>
                      <td className="px-5 py-4 text-slate-400">{row.otherDistros}</td>
                      <td className="px-5 py-4 font-medium text-slate-100">
                        <span className="inline-flex items-start gap-2">
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-blue-400"
                            aria-hidden="true"
                          />
                          <span>{row.deguos}</span>
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Section 4: Hardware Requirements Snapshot */}
          <section aria-labelledby="specs-snapshot-heading" className="mt-16">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2
                  id="specs-snapshot-heading"
                  className="font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl"
                >
                  DeguOS 26.12 System Requirements
                </h2>
                <p className="mt-2 text-sm text-slate-400">
                  Built on Debian 13 and KDE Plasma for both 64-bit amd64 and arm64 hardware.
                </p>
              </div>
              <a
                href={getPathForPage('requirements')}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('requirements');
                }}
                className="text-sm font-medium text-blue-400 hover:text-blue-300 transition-colors"
              >
                Full Requirements Page →
              </a>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
              {SYSTEM_REQUIREMENTS.map((tier) => (
                <div
                  key={tier.tier}
                  className="rounded-2xl border border-white/10 bg-[#0D1018] p-6"
                >
                  <h3 className="font-display text-lg font-semibold text-white">{tier.tier}</h3>
                  <dl className="mt-4 space-y-2.5 text-sm">
                    <div className="flex items-center justify-between gap-2">
                      <dt className="text-slate-400">CPU Architecture</dt>
                      <dd className="font-medium text-slate-100 text-right">{tier.cpu}</dd>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <dt className="text-slate-400">RAM</dt>
                      <dd className="font-medium text-slate-100 text-right">{tier.ram}</dd>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <dt className="text-slate-400">Storage Space</dt>
                      <dd className="font-medium text-slate-100 text-right">{tier.storage}</dd>
                    </div>
                  </dl>
                </div>
              ))}
            </div>
          </section>

          {/* Section 5: AEO Frequently Asked Questions */}
          <section aria-labelledby="faq-heading" className="mt-16">
            <h2
              id="faq-heading"
              className="font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl"
            >
              Frequently Asked Questions
            </h2>
            <dl className="mt-6 space-y-4">
              {RELEASE_FAQS.map((faq) => (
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
          </section>

          {/* Bottom Navigation & CTA */}
          <div className="mt-14 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-[#0D1018] p-7">
            <div>
              <h2 className="font-display text-xl font-semibold text-white">
                Ready to try DeguOS 26.12?
              </h2>
              <p className="mt-1 text-sm text-slate-400">
                Follow the step-by-step Calamares install guide or download your flavour ISO now.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={getPathForPage('blog')}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('blog');
                }}
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-4 py-2.5 text-sm font-medium text-slate-200 hover:border-white/30 hover:text-white transition-colors"
              >
                <ArrowLeft className="h-4 w-4" />
                All Posts
              </a>
              <a
                href={getPathForPage('blog-how-to-install')}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('blog-how-to-install');
                }}
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-4 py-2.5 text-sm font-medium text-slate-200 hover:border-white/30 hover:text-white transition-colors"
              >
                How to Install
              </a>
              <button
                type="button"
                onClick={() => onNavigate('download')}
                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-500 transition-colors cursor-pointer"
              >
                Download DeguOS 26.12
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
