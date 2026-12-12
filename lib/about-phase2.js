// Phase 2 about copy (owner-supplied optimized copy,
// 2026-12-13). Visible strings are verbatim from
// phase2/optimized-copy-extracted.md, section "12. About and
// Contact pages" (About page). Owner note (Kya badla), the
// image-alt instruction line and bracket URL annotations are not
// visible copy. Schema is the doc's one JSON-LD block (AboutPage),
// extracted programmatically (qa/phase2-gen-roundc.py).
// No trust strip, no FAQ, no doc breadcrumb text — breadcrumb
// keeps the pre-existing "Home / <H1>" behavior. Hero image kept
// per doc ("purani image theek hai"), pixel-verified: two crew
// members carrying an air mover into a home, matching doc alt.

export const ABOUT_PAGE = {
  slug: "about",
  kind: "about",
  title: "About Our Elyria Water Damage Crew | 24/7 Local Help",
  description: "Who we are and how we work: a 24/7 water damage crew for Elyria and nearby Lorain County homes and businesses. Call (440) 291-9431.",
  h1: "About Our Elyria Water Damage Crew",
  intro: "Water damage never shows up at a good time, so our line is answered at any hour. We do one job: getting water out of homes and businesses, drying them properly, and helping owners through the cleanup and the paperwork that follows.",
  breadcrumb: "Home / About Our Elyria Water Damage Crew",
  hero: {
    image: "/images/hero-about.webp",
    alt: "Restoration crew carrying an air mover into a home"
  },
  sections: [
    {
      h2: "Why a Local Crew Matters in Elyria",
      blocks: [
        {
          p: [
            "A local crew knows the houses, the weather and the usual problems, so it brings the right gear the first time."
          ]
        },
        {
          p: [
            "Homes here face a specific mix: older block basements with floor drains, clay soil that holds water against foundations, freeze-thaw winters, ice dams, and summer storms that overload the sewers. Knowing that pattern tells us where to look the moment we walk in."
          ]
        }
      ]
    },
    {
      h2: "How We Work",
      blocks: [
        {
          ul: [
            [
              "We answer 24/7 and send a crew right after your call"
            ],
            [
              "We measure with moisture meters and a thermal camera instead of guessing"
            ],
            [
              "We save what can be saved and explain what has to go, before it goes"
            ],
            [
              "We photograph and log every step for your insurer"
            ],
            [
              "We give you daily drying updates until the readings are clear"
            ]
          ]
        }
      ]
    },
    {
      h2: "What We Handle",
      blocks: [
        {
          ul: [
            [
              {
                link: "Emergency water extraction",
                href: "/emergency-water-extraction"
              }
            ],
            [
              {
                link: "Water mitigation and drying",
                href: "/water-mitigation"
              }
            ],
            [
              {
                link: "Flooded basement cleanup",
                href: "/flooded-basement-cleanup"
              }
            ],
            [
              {
                link: "Sewage backup cleanup",
                href: "/sewage-backup-cleanup"
              }
            ],
            [
              {
                link: "Burst pipe and leak water damage",
                href: "/burst-pipe-water-damage"
              }
            ],
            [
              {
                link: "Flood and storm damage",
                href: "/flood-damage-restoration"
              }
            ],
            [
              {
                link: "Mold remediation and inspection",
                href: "/mold-remediation"
              }
            ],
            [
              {
                link: "Ice dam and ceiling leaks",
                href: "/ice-dam-roof-leak-water-damage"
              }
            ],
            [
              {
                link: "Commercial and rental properties",
                href: "/commercial-water-damage"
              }
            ],
            [
              {
                link: "Insurance claim help",
                href: "/water-damage-insurance-claim-help"
              }
            ]
          ]
        }
      ]
    },
    {
      h2: "Where We Work",
      blocks: [
        {
          p: [
            "All of Elyria and ZIP 44035, including downtown and Ely Square, the neighborhoods along the Black River and Cascade Park, and the area around Lorain County Community College, plus nearby Lorain County communities."
          ]
        }
      ]
    },
    {
      h2: "Call Us Any Time",
      blocks: [
        {
          p: [
            "Call (440) 291-9431, day or night. For other ways to reach us, see ",
            {
              link: "the contact page",
              href: "/contact"
            }
          ]
        }
      ],
      closing: true
    }
  ],
  schema: {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AboutPage",
        "@id": "https://www.waterdamagerestorationelyria.site/about#webpage",
        url: "https://www.waterdamagerestorationelyria.site/about",
        name: "About Our Elyria Water Damage Crew | 24/7 Local Help",
        about: {
          "@type": "Organization",
          "@id": "https://www.waterdamagerestorationelyria.site/#org",
          name: "Water Damage Restoration Elyria",
          telephone: "+1-440-291-9431",
          url: "https://www.waterdamagerestorationelyria.site"
        },
        breadcrumb: {
          "@type": "BreadcrumbList",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "Home",
              item: "https://www.waterdamagerestorationelyria.site"
            },
            {
              "@type": "ListItem",
              position: 2,
              name: "About",
              item: "https://www.waterdamagerestorationelyria.site/about"
            }
          ]
        }
      }
    ]
  },
};
