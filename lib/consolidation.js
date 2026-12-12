// Consolidation (owner order 2026-12-12 ~23:59 PKT; cost-blog decision
// 2026-12-13): 40 -> 19 pages. Plan: qa/consolidation-plan-2026-12-12.md
// (verified vs live sitemap: 19 keep + 20 merge-301 + 1 remove-410 = the
// 40 live URLs; every merge target is a keep page).
//
// This module is the single source of truth for which routes survive.
// Removed pages' data stays in lib/pages-full.js (recoverable). Phase 2
// (2026-12-13) put the owner's optimized copy on 15 pages; Round D
// finished the site-wide fixes (menu, checks-only blogs, link retarget).

// 20 merged pages -> survivor (301 in public/_redirects, both slash forms).
// The last entry is the cost blog: owner chose 301 -> insurance page
// (2026-12-13 tap, option B) over keeping the URL.
export const MERGE_REDIRECTS = {
  "/blog/restoration-company-vs-plumber": "/",
  "/blog/first-steps-after-water-damage": "/emergency-water-extraction",
  "/structural-drying": "/water-mitigation",
  "/hardwood-floor-water-damage": "/water-mitigation",
  "/carpet-water-damage": "/water-mitigation",
  "/finished-basement-water-damage": "/flooded-basement-cleanup",
  "/basement-seepage-water-damage": "/flooded-basement-cleanup",
  "/sump-pump-failure-cleanup": "/flooded-basement-cleanup",
  "/crawl-space-water-damage": "/flooded-basement-cleanup",
  "/floor-drain-backup-cleanup": "/sewage-backup-cleanup",
  "/blog/does-insurance-cover-sewer-backup-ohio": "/sewage-backup-cleanup",
  "/water-heater-leak-water-damage": "/burst-pipe-water-damage",
  "/appliance-leak-water-damage": "/burst-pipe-water-damage",
  "/vacant-home-water-damage": "/burst-pipe-water-damage",
  "/mold-inspection-testing": "/mold-remediation",
  "/blog/how-fast-mold-grows-after-basement-flood": "/mold-remediation",
  "/rental-property-water-damage": "/commercial-water-damage",
  "/blog/flood-vs-water-damage-insurance-ohio": "/water-damage-insurance-claim-help",
  "/ceiling-water-damage-repair": "/ice-dam-roof-leak-water-damage",
  "/blog/water-damage-restoration-cost-elyria": "/water-damage-insurance-claim-help",
};

// 1 removed page -> 410 Gone (middleware; _redirects has no 410).
export const REMOVED_410 = ["/mobile-home-water-damage"];

export const REMOVED_ROUTES = new Set([
  ...Object.keys(MERGE_REDIRECTS),
  ...REMOVED_410,
]);

export function isSurvivorRoute(route) {
  return !REMOVED_ROUTES.has(route);
}

export function isSurvivorSlug(slug) {
  return isSurvivorRoute("/" + slug);
}
