// 410 Gone for the removed page (Consolidation Phase 1, owner order
// 2026-12-12): /mobile-home-water-damage is deleted, not merged, so it
// returns 410 (both slash forms, both hostnames — checked BEFORE the
// apex->www redirect so apex gets 410 directly, not a 301 hop to a 410).
// _redirects has no 410 support, hence middleware. Plan:
// qa/consolidation-plan-2026-12-12.md.
const GONE_PATHS = new Set([
  "/mobile-home-water-damage",
  "/mobile-home-water-damage/",
]);

// apex -> www 301. _redirects cannot do domain-level redirects on
// Cloudflare Pages (docs: "Domain-level redirects" unsupported), so the
// hostname check lives here. Runs on every request; www passes through.
export async function onRequest(context) {
  const url = new URL(context.request.url);
  if (GONE_PATHS.has(url.pathname)) {
    return new Response("Gone", {
      status: 410,
      headers: { "content-type": "text/plain; charset=utf-8" },
    });
  }
  if (url.hostname === 'waterdamagerestorationelyria.site') {
    url.hostname = 'www.waterdamagerestorationelyria.site';
    return Response.redirect(url.toString(), 301);
  }
  return context.next();
}
