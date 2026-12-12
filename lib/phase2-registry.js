// Phase 2 page registry (owner-supplied optimized copy, 2026-12-13).
// Slugs listed here render via components/Phase2Page.js with the doc's
// copy + single JSON-LD block. All other pages keep rendering via
// components/LinkedPage.js with their existing copy and schema.
// Rounds land page by page; add each finished page here.

import { ICE_DAM_PAGE } from "./ice-dam-phase2";
import { ICE_DAM_PREVENTION_PAGE } from "./ice-dam-prevention-phase2";
import { FLOODED_BASEMENT_PAGE } from "./flooded-basement-phase2";
import { SEWAGE_BACKUP_PAGE } from "./sewage-backup-phase2";
import { CATEGORY_WATER_PAGE } from "./category-water-phase2";
import { BURST_PIPE_PAGE } from "./burst-pipe-phase2";
import { WATER_MITIGATION_PAGE } from "./water-mitigation-phase2";
import { MOLD_REMEDIATION_PAGE } from "./mold-remediation-phase2";
import { EMERGENCY_EXTRACTION_PAGE } from "./emergency-extraction-phase2";
import { FLOOD_DAMAGE_PAGE } from "./flood-damage-phase2";
import { COMMERCIAL_PAGE } from "./commercial-phase2";
import { INSURANCE_PAGE } from "./insurance-phase2";
import { ABOUT_PAGE } from "./about-phase2";
import { CONTACT_PAGE } from "./contact-phase2";

export const PHASE2_PAGES = {
  [ICE_DAM_PAGE.slug]: ICE_DAM_PAGE,
  [ICE_DAM_PREVENTION_PAGE.slug]: ICE_DAM_PREVENTION_PAGE,
  [FLOODED_BASEMENT_PAGE.slug]: FLOODED_BASEMENT_PAGE,
  [SEWAGE_BACKUP_PAGE.slug]: SEWAGE_BACKUP_PAGE,
  [CATEGORY_WATER_PAGE.slug]: CATEGORY_WATER_PAGE,
  [BURST_PIPE_PAGE.slug]: BURST_PIPE_PAGE,
  [WATER_MITIGATION_PAGE.slug]: WATER_MITIGATION_PAGE,
  [MOLD_REMEDIATION_PAGE.slug]: MOLD_REMEDIATION_PAGE,
  [EMERGENCY_EXTRACTION_PAGE.slug]: EMERGENCY_EXTRACTION_PAGE,
  [FLOOD_DAMAGE_PAGE.slug]: FLOOD_DAMAGE_PAGE,
  [COMMERCIAL_PAGE.slug]: COMMERCIAL_PAGE,
  [INSURANCE_PAGE.slug]: INSURANCE_PAGE,
  [ABOUT_PAGE.slug]: ABOUT_PAGE,
  [CONTACT_PAGE.slug]: CONTACT_PAGE,
};

// Sitemap lastmod for Phase 2 updated pages (content update date).
// Homepage is handled in app/sitemap.js directly (2026-12-13).
export const PHASE2_LASTMOD = {
  "/ice-dam-roof-leak-water-damage": "2026-12-13",
  "/blog/ice-dam-prevention-ohio": "2026-12-13",
  "/flooded-basement-cleanup": "2026-12-13",
  "/sewage-backup-cleanup": "2026-12-13",
  "/blog/category-1-2-3-water-damage": "2026-12-13",
  "/burst-pipe-water-damage": "2026-12-13",
  "/water-mitigation": "2026-12-13",
  "/mold-remediation": "2026-12-13",
  "/emergency-water-extraction": "2026-12-13",
  "/flood-damage-restoration": "2026-12-13",
  "/commercial-water-damage": "2026-12-13",
  "/water-damage-insurance-claim-help": "2026-12-13",
  "/about": "2026-12-13",
  "/contact": "2026-12-13",
  // Round D checks-only blogs: changed 2026-12-13 (links retargeted,
  // schema reduced, final CTA added) — fresh date, copy unchanged.
  "/blog/elyria-flood-zones-black-river": "2026-12-13",
  "/blog/who-pays-water-damage-rental-ohio": "2026-12-13",
  "/blog/sump-pump-battery-backup-guide": "2026-12-13",
  "/blog/prevent-frozen-pipes-elyria": "2026-12-13",
};
