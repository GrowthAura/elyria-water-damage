// Phase 2 page registry (owner-supplied optimized copy, 2026-12-13).
// Slugs listed here render via components/Phase2Page.js with the doc's
// copy + single JSON-LD block. All other pages keep rendering via
// components/LinkedPage.js with their existing copy and schema.
// Rounds land page by page; add each finished page here.

import { ICE_DAM_PAGE } from "./ice-dam-phase2";
import { ICE_DAM_PREVENTION_PAGE } from "./ice-dam-prevention-phase2";

export const PHASE2_PAGES = {
  [ICE_DAM_PAGE.slug]: ICE_DAM_PAGE,
  [ICE_DAM_PREVENTION_PAGE.slug]: ICE_DAM_PREVENTION_PAGE,
};

// Sitemap lastmod for Phase 2 updated pages (content update date).
// Homepage is handled in app/sitemap.js directly (2026-12-13).
export const PHASE2_LASTMOD = {
  "/ice-dam-roof-leak-water-damage": "2026-12-13",
  "/blog/ice-dam-prevention-ohio": "2026-12-13",
};
