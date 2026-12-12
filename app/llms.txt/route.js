import { ALL_ROUTES, SITE_URL, META, PHONE, CITY, ZIP } from "../../lib/data";
import { isSurvivorRoute } from "../../lib/consolidation";

export const dynamic = "force-static";

// Plain-text site map for LLMs. Facts only from the doc: no invented claims.
export async function GET() {
  const lines = [
    `# Water Damage Restoration Elyria`,
    ``,
    `> ${META.description}`,
    ``,
    `Phone: ${PHONE}. Service area: ${CITY} ${ZIP}, Lorain County, Ohio.`,
    ``,
    `## Pages`,
    ``,
    // Consolidation Phase 1: only the 19 surviving pages are listed.
    ...ALL_ROUTES.filter(isSurvivorRoute).map(
      (r) => `- ${r === "/" ? SITE_URL : SITE_URL + r}`
    ),
    ``,
  ];
  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
