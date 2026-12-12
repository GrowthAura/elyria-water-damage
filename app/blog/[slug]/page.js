import { notFound } from "next/navigation";
import { SITE_URL } from "../../../lib/data";
import { FULL_BLOG_PAGES, FULL_PAGE_BY_SLUG } from "../../../lib/pages-full";
import { isSurvivorSlug } from "../../../lib/consolidation";
import { PHASE2_PAGES } from "../../../lib/phase2-registry";
import LinkedPage from "../../../components/LinkedPage";
import Phase2Page from "../../../components/Phase2Page";
import { heroDimsFor, bodyDimsFor } from "../../../lib/imageVariants";

export function generateStaticParams() {
  // Consolidation Phase 1: only the 6 surviving blog posts are built;
  // the 6 merged posts 301 via _redirects. See lib/consolidation.js.
  return FULL_BLOG_PAGES.filter((p) => isSurvivorSlug(p.slug)).map((p) => ({
    slug: p.slug.replace(/^blog\//, ""),
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  // Phase 2 pages carry their own doc title/meta/hero.
  const phase2 = PHASE2_PAGES["blog/" + slug];
  if (phase2) {
    const heroDims =
      heroDimsFor(phase2.hero.image) ||
      bodyDimsFor(phase2.hero.image) || { width: 1600, height: 900 };
    return {
      title: phase2.title,
      description: phase2.description,
      robots: { index: true, follow: true },
      alternates: { canonical: SITE_URL + "/blog/" + slug },
      openGraph: {
        title: phase2.title,
        description: phase2.description,
        url: SITE_URL + "/blog/" + slug,
        type: "article",
        images: [
          {
            url: SITE_URL + phase2.hero.image,
            alt: phase2.hero.alt,
            width: heroDims.width,
            height: heroDims.height,
          },
        ],
      },
      twitter: {
        card: "summary_large_image",
        title: phase2.title,
        description: phase2.description,
        images: [SITE_URL + phase2.hero.image],
      },
    };
  }
  const page = FULL_PAGE_BY_SLUG["blog/" + slug];
  if (!page) return {};
  const hero = page.heroImage || "/images/hero-home.webp";
  const heroAlt = page.heroAlt || "Water damage restoration in Elyria, Ohio";
  const heroDims = heroDimsFor(hero) || { width: 1600, height: 900 };
  return {
    title: page.metaTitle,
    description: page.metaDescription,
    robots: { index: true, follow: true },
    alternates: { canonical: SITE_URL + "/blog/" + slug },
    openGraph: {
      title: page.metaTitle,
      description: page.metaDescription,
      url: SITE_URL + "/blog/" + slug,
      type: "article",
      images: [{ url: SITE_URL + hero, alt: heroAlt, width: heroDims.width, height: heroDims.height }],
    },
    twitter: {
      card: "summary_large_image",
      title: page.metaTitle,
      description: page.metaDescription,
      images: [SITE_URL + hero],
    },
  };
}

export default async function BlogPage({ params }) {
  const { slug } = await params;
  const phase2 = PHASE2_PAGES["blog/" + slug];
  if (phase2) return <Phase2Page page={phase2} />;
  const page = FULL_PAGE_BY_SLUG["blog/" + slug];
  if (!page) notFound();
  return <LinkedPage page={page} urlPath={"/blog/" + slug} />;
}
