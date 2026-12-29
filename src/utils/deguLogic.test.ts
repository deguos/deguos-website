import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ABOUT_PRINCIPLES,
  CAPABILITIES,
  COMMUNITY_CHANNELS,
  COMMUNITY_GROUPS,
  DOWNLOAD_MIRRORS,
  HARDWARE_SUPPORT,
  MARKETPLACE_APPS,
  OS_EDITIONS,
  PERFORMANCE_METRICS,
  SHOWCASE_SCENES,
} from '../data/deguData';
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
import {
  buildBundleSummary,
  buildManifestText,
  containsForbiddenBrandTerms,
  filterApps,
  getIsoArtifact,
  getPageFromPath,
  getPathForPage,
  toggleBundleApp,
} from './deguLogic';

test('filterApps filters by category and search query accurately', () => {
  const all = filterApps(MARKETPLACE_APPS, '', 'All');
  assert.equal(all.length, MARKETPLACE_APPS.length);

  const dev = filterApps(MARKETPLACE_APPS, '', 'Developer');
  assert.ok(dev.length >= 2);
  assert.ok(dev.every((app) => app.category === 'Developer'));

  const kestrel = filterApps(MARKETPLACE_APPS, 'kestrel', 'All');
  assert.equal(kestrel.length, 1);
  assert.equal(kestrel[0].id, 'kestrel-code');

  const empty = filterApps(MARKETPLACE_APPS, 'nonexistent-pkg-xyz', 'All');
  assert.equal(empty.length, 0);
});

test('toggleBundleApp adds and removes app IDs without duplicates', () => {
  let bundle: string[] = [];
  bundle = toggleBundleApp(bundle, 'kestrel-code');
  assert.deepEqual(bundle, ['kestrel-code']);

  bundle = toggleBundleApp(bundle, 'lumen-browser');
  assert.deepEqual(bundle, ['kestrel-code', 'lumen-browser']);

  bundle = toggleBundleApp(bundle, 'kestrel-code');
  assert.deepEqual(bundle, ['lumen-browser']);
});

test('buildBundleSummary calculates total size and install command', () => {
  const emptySummary = buildBundleSummary([], MARKETPLACE_APPS);
  assert.equal(emptySummary.count, 0);
  assert.equal(emptySummary.totalSizeMB, 0);
  assert.equal(emptySummary.command, 'degu update --verify');

  const populated = buildBundleSummary(['kestrel-code', 'chrono-shell'], MARKETPLACE_APPS);
  assert.equal(populated.count, 2);
  assert.equal(populated.totalSizeMB, 68 + 18);
  assert.equal(populated.command, 'degu install kestrel-code chrono-shell');
});

test('getIsoArtifact builds deterministic ISO filenames, sizes, and SHA-256 hashes', () => {
  const workstationX86 = getIsoArtifact('workstation', 'x86_64', 'global');
  assert.equal(workstationX86.filename, 'deguos-26.12-workstation-x86_64.iso');
  assert.equal(workstationX86.sizeGB, '1.84 GB');
  assert.equal(workstationX86.sha256.length, 64);

  const studioArm = getIsoArtifact('studio', 'arm64', 'eu');
  assert.equal(studioArm.filename, 'deguos-26.12-studio-arm64.iso');
  assert.ok(studioArm.mirrorUrl.includes('eu.cdn.deguos.org'));
  assert.notEqual(studioArm.sha256, workstationX86.sha256);

  const manifest = buildManifestText(studioArm, 'degu install degu-studio');
  assert.ok(manifest.includes('deguos-26.12-studio-arm64.iso'));
  assert.ok(manifest.includes('degu install degu-studio'));
});

test('getPageFromPath and getPathForPage map clean URLs deterministically', () => {
  assert.equal(getPageFromPath('/'), 'overview');
  assert.equal(getPageFromPath('/marketplace'), 'marketplace');
  assert.equal(getPageFromPath('/marketplace/'), 'marketplace');
  assert.equal(getPageFromPath('/blog'), 'blog');
  assert.equal(getPageFromPath('/blog/'), 'blog');
  assert.equal(getPageFromPath('/blog/release/26.12'), 'blog-release-26-12');
  assert.equal(getPageFromPath('/blog/release/26.12/'), 'blog-release-26-12');
  assert.equal(getPageFromPath('/blog/how-to-install'), 'blog-how-to-install');
  assert.equal(getPageFromPath('/blog/how-to-install/'), 'blog-how-to-install');
  assert.equal(getPageFromPath('/blog/palestine'), 'blog-palestine');
  assert.equal(getPageFromPath('/blog/palestine/'), 'blog-palestine');
  assert.equal(getPageFromPath('/communities'), 'communities');
  assert.equal(getPageFromPath('/communities/'), 'communities');
  assert.equal(getPageFromPath('/about'), 'about');
  assert.equal(getPageFromPath('/requirements'), 'requirements');
  assert.equal(getPageFromPath('/requirements/'), 'requirements');
  assert.equal(getPageFromPath('/download'), 'download');
  assert.equal(getPageFromPath('/unknown'), 'overview');

  assert.equal(getPathForPage('overview'), '/');
  assert.equal(getPathForPage('marketplace'), '/marketplace');
  assert.equal(getPathForPage('blog'), '/blog');
  assert.equal(getPathForPage('blog-release-26-12'), '/blog/release/26.12');
  assert.equal(getPathForPage('blog-how-to-install'), '/blog/how-to-install');
  assert.equal(getPathForPage('blog-palestine'), '/blog/palestine');
  assert.equal(getPathForPage('communities'), '/communities');
  assert.equal(getPathForPage('about'), '/about');
  assert.equal(getPathForPage('requirements'), '/requirements');
  assert.equal(getPathForPage('download'), '/download');

  assert.equal(getPageFromPath('/deguos/', '/deguos'), 'overview');
  assert.equal(getPageFromPath('/deguos/marketplace', '/deguos'), 'marketplace');
  assert.equal(getPageFromPath('/deguos/blog', '/deguos'), 'blog');
  assert.equal(getPageFromPath('/deguos/blog/release/26.12', '/deguos'), 'blog-release-26-12');
  assert.equal(getPageFromPath('/deguos/blog/how-to-install', '/deguos'), 'blog-how-to-install');
  assert.equal(getPageFromPath('/deguos/blog/palestine', '/deguos'), 'blog-palestine');
  assert.equal(getPageFromPath('/deguos/communities', '/deguos'), 'communities');
  assert.equal(getPageFromPath('/deguos/requirements/', '/deguos'), 'requirements');
  assert.equal(getPathForPage('overview', '/deguos'), '/deguos/');
  assert.equal(getPathForPage('blog-release-26-12', '/deguos'), '/deguos/blog/release/26.12');
  assert.equal(getPathForPage('blog-how-to-install', '/deguos'), '/deguos/blog/how-to-install');
  assert.equal(getPathForPage('blog-palestine', '/deguos'), '/deguos/blog/palestine');
  assert.equal(getPathForPage('communities', '/deguos'), '/deguos/communities');
  assert.equal(getPathForPage('download', '/deguos'), '/deguos/download');
});

test('DeguOS data contains zero forbidden brand terms', () => {
  const serialized = JSON.stringify({
    SHOWCASE_SCENES,
    PERFORMANCE_METRICS,
    CAPABILITIES,
    COMMUNITY_CHANNELS,
    COMMUNITY_GROUPS,
    MARKETPLACE_APPS,
    OS_EDITIONS,
    DOWNLOAD_MIRRORS,
    ABOUT_PRINCIPLES,
    HARDWARE_SUPPORT,
    BLOG_POSTS,
    RELEASE_QUICK_ANSWER,
    DEGUOS_ALL_BENEFITS,
    KDE_PLASMA_FIGURES,
    DEGUOS_COMPARISON_ROWS,
    RELEASE_FAQS,
    INSTALL_QUICK_ANSWER,
    INSTALL_USB_TOOLS,
    CALAMARES_INSTALL_STEPS,
    POST_INSTALL_CHECKLIST,
    INSTALL_FAQS,
    PALESTINE_STATEMENT,
  });
  assert.equal(containsForbiddenBrandTerms(serialized), false);
});
