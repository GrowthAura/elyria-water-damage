// Phase 2 mold remediation and inspection copy (owner-supplied
// optimized copy, 2026-12-13). Visible strings are verbatim from
// phase2/optimized-copy-extracted.md, section "7. Mold remediation
// and inspection page". Owner notes (Target queries, Merge), the
// image-alt instruction line and bracket URL annotations are not
// visible copy. Schema is the doc's one JSON-LD block, extracted
// programmatically (qa/phase2-extract-schema.py).
// Images verified by viewed pixels 2026-12-13: hero kept (sealed
// plastic containment, worker HEPA-vacuuming a moldy wall; doc alt
// says basement wall with an air scrubber — room has a window and
// the machine is a vacuum). Body image from the merged mold
// inspection page (inspector with moisture meter and flashlight on
// a moldy basement block wall; doc alt says thermal camera behind
// drywall — no thermal-camera photo exists in the site pool).
// Second body image is the page's existing fogging photo.

export const MOLD_REMEDIATION_PAGE = {
  slug: "mold-remediation",
  kind: "service",
  title: "Mold Remediation & Inspection Elyria, OH | Call 24/7",
  description:
    "Musty basement or mold after a leak in Elyria? We inspect, find the moisture, then contain and remove mold so it stays gone. Call (440) 291-9431.",
  h1: "Mold Remediation and Mold Inspection in Elyria, OH",
  intro:
    "Mold grows wherever water stayed too long, usually in basements, bathrooms and attics. Call (440) 291-9431. We find the moisture behind it, seal off the area, remove the mold at the source, clean the air with HEPA filters and fix the cause so it doesn't come back.",
  breadcrumb: "Home / Mold Remediation and Inspection",
  hero: {
    image: "/images/hero-mold-remediation.webp",
    alt: "Sealed plastic containment around a moldy basement wall with an air scrubber",
  },
  trust: [
    "Moisture source found first",
    "Sealed work area with HEPA air filters",
    "No scare tactics, just findings",
    "Photos before and after",
  ],
  sections: [
    {
      h2: "Why Mold Grows So Fast in Elyria Basements",
      blocks: [
        {
          p: [
            "Mold needs three things: moisture, something to feed on like drywall paper or wood, and a day or two. Basements here have all three.",
          ],
        },
        {
          p: [
            "Humid lake summers push basement humidity over 60 percent. Spring thaw and long rains leave walls damp. Finished basements add drywall, carpet backing and wood framing. One leak that wasn't fully dried is enough for growth to spread behind a wall before anyone sees it. Attics are the second hot spot, from ice dams, roof leaks and bath fans that vent into the attic.",
          ],
        },
      ],
    },
    {
      h2: "How Fast Does Mold Grow After a Flood?",
      blocks: [
        {
          p: [
            "Mold can start within 24 to 48 hours on wet drywall, carpet pad and wood. By the end of the first week it is often visible and smelly. That's why the first two days after any leak matter most. If drying starts in that window, most homes never need mold remediation at all.",
          ],
        },
        {
          p: ["The usual timeline after a flood that isn't dried properly:"],
        },
        {
          ul: [
            {
              label: "Day 1 to 2",
              parts: ["spores start growing on wet paper, fabric and wood"],
            },
            {
              label: "Day 3 to 7",
              parts: ["a musty smell, then spots on baseboards and drywall"],
            },
            {
              label: "Week 2 and later",
              parts: ["growth spreads inside walls and under flooring"],
            },
          ],
        },
        {
          p: [
            "To stop it before it starts, see ",
            {
              link: "water mitigation and drying",
              href: "/water-mitigation",
            },
          ],
        },
      ],
    },
    {
      h2: "Signs You Have Mold",
      blocks: [
        {
          ul: [
            [
              "A musty, earthy smell that gets stronger when the basement is closed up",
            ],
            [
              "Black, green or white spots on drywall, framing or carpet backing",
            ],
            ["Peeling paint or bubbling on a damp wall"],
            ["Dark stains on attic roof boards or rafters"],
            [
              "Allergy-like symptoms that ease when you leave the house",
            ],
            ["A recent leak or flood that was dried with household fans"],
          ],
        },
      ],
    },
    {
      h2: "Mold Inspection Services",
      image: {
        src: "/images/body-mold-inspection-testing-1.webp",
        alt: "Thermal camera showing a wet spot behind basement drywall",
        sticky: true,
      },
      blocks: [
        {
          p: [
            "A mold inspection tells you where the mold is, how far it spread and, most important, where the moisture is coming from. We start with moisture mapping, because mold only grows where there is water. Meters and a thermal camera show wet areas behind walls without opening them.",
          ],
        },
        { p: ["When it helps, we add testing:"] },
        {
          ul: [
            {
              label: "Air samples",
              parts: [
                "compare spore levels inside with the air outside. Useful when you smell mold but can't see it.",
              ],
            },
            {
              label: "Surface samples",
              parts: [
                "tape or swab samples of a visible spot to identify the type.",
              ],
            },
          ],
        },
        {
          p: [
            "You get photos of what we found, the likely moisture source, lab results if samples were taken, and a plain plan: dry it, clean it, or remediate it. Good times to get one: a musty basement, a leak that was dried with fans, buying or selling an older home, or after remediation to confirm the area is clear.",
          ],
        },
        {
          p: [
            "Musty smell you can't track down? Call (440) 291-9431 to book an inspection.",
          ],
        },
      ],
    },
    {
      h2: "Mold Remediation vs Mold Removal",
      blocks: [
        {
          p: [
            "Mold spores are everywhere in nature, so no one can remove every spore from a house. Mold remediation means bringing mold back to normal levels: removing active growth, cleaning surfaces, filtering the air and fixing the moisture. That's the approach in the EPA's mold guidance and the IICRC S520 standard.",
          ],
        },
      ],
    },
    {
      h2: "How We Remove Mold",
      image: {
        src: "/images/body-mold-remediation-1.webp",
        alt: "A worker in a white protective suit, respirator and goggles fogging a room, with a second worker behind",
      },
      blocks: [
        {
          ul: [
            ["Find the moisture source and map how far the growth goes."],
            [
              "Seal the area with plastic sheeting and negative air pressure so spores don't reach clean rooms.",
            ],
            ["Run HEPA air scrubbers through the whole job."],
            [
              "Remove and bag moldy drywall, insulation and carpet. HEPA-vacuum and scrub framing.",
            ],
            ["Clean and treat surfaces with an antimicrobial."],
            [
              "Dry the area and fix the water source so mold can't return.",
            ],
            [
              "Confirm with a visual check and moisture readings before rebuild.",
            ],
          ],
        },
      ],
    },
    {
      h2: "Black Mold",
      blocks: [
        {
          p: [
            '"Black mold" usually means Stachybotrys, which grows on materials that stayed wet a long time, like drywall behind a slow leak. Many molds look black, and color alone doesn\'t tell you the type. Treat all large growth the same way: don\'t scrape, sand or spray it yourself, because that sends spores through the house. The EPA suggests professional help for any area bigger than about 10 square feet.',
          ],
        },
      ],
    },
    {
      h2: "Where Mold Hides in Local Homes",
      blocks: [
        {
          ul: [
            ["Behind finished basement drywall and under carpet pad"],
            ["Under vinyl plank laid over concrete"],
            ["On attic roof boards near the eaves after ice dams"],
            ["Inside bathroom walls behind the tub or shower"],
            ["On crawl space joists"],
          ],
        },
        {
          p: [
            "Basement mold often starts after a flood that wasn't fully dried. See ",
            {
              link: "flooded basement cleanup",
              href: "/flooded-basement-cleanup",
            },
            ". Attic mold often follows ice dam leaks. See ",
            {
              link: "ice dam and ceiling leak repair",
              href: "/ice-dam-roof-leak-water-damage",
            },
          ],
        },
      ],
    },
    {
      h2: "Does Insurance Cover Mold?",
      blocks: [
        {
          p: [
            "Insurance may cover mold that came from a sudden covered water loss, like a burst pipe, often with a set limit. Mold from long-term humidity, seepage or a slow leak usually isn't covered. Photos and moisture records from the original leak help.",
          ],
        },
      ],
    },
    {
      h2: "Keep Mold From Coming Back",
      blocks: [
        {
          ul: [
            [
              "Keep basement humidity under 50 percent with a dehumidifier",
            ],
            ["Dry any leak within 24 to 48 hours"],
            ["Vent bathroom fans outside, not into the attic"],
            ["Fix gutters, downspouts and grading"],
            ["Put a vapor barrier in the crawl space"],
          ],
        },
      ],
    },
    {
      h2: "Mold Questions",
      faq: [
        {
          q: "How fast does mold grow after water damage?",
          a: "It can start in 24 to 48 hours on wet drywall, pad and wood, and is often visible within a week.",
        },
        {
          q: "Why does my basement smell musty?",
          a: "Usually damp materials with mold starting, often behind drywall, under carpet or in a corner that stays wet. A moisture check finds it.",
        },
        {
          q: "Do I need mold testing or just an inspection?",
          a: "Most homes need an inspection with moisture mapping. Testing helps when you smell mold but can't see it, or to confirm an area is clear after remediation.",
        },
        {
          q: "Can I clean mold with bleach?",
          a: "On small hard surfaces, sometimes. On drywall and wood, bleach doesn't reach the roots, and scrubbing spreads spores. Large areas need containment.",
        },
        {
          q: "How long does mold remediation take in Elyria homes?",
          a: "Most jobs take 1 to 3 days, plus drying time if the area is still wet.",
        },
      ],
    },
    {
      h2: "Call Now About Mold",
      closing: true,
      blocks: [
        {
          p: [
            "Mold keeps spreading as long as the moisture is there. Call (440) 291-9431 to find the source and get it handled.",
          ],
        },
      ],
    },
  ],
  schema: {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": "https://www.waterdamagerestorationelyria.site/mold-remediation#service",
        "name": "Mold Remediation and Mold Inspection in Elyria, OH",
        "serviceType": "Mold remediation",
        "description": "Mold inspection with moisture mapping and optional testing, then contained mold removal with HEPA air filtration, cleaning, drying and moisture source repair.",
        "provider": {
          "@type": "Organization",
          "@id": "https://www.waterdamagerestorationelyria.site/#org",
          "name": "Water Damage Restoration Elyria",
          "telephone": "+1-440-291-9431",
          "url": "https://www.waterdamagerestorationelyria.site"
        },
        "areaServed": {
          "@type": "City",
          "name": "Elyria",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Lorain County, Ohio"
          }
        },
        "url": "https://www.waterdamagerestorationelyria.site/mold-remediation"
      },
      {
        "@type": "WebPage",
        "@id": "https://www.waterdamagerestorationelyria.site/mold-remediation#webpage",
        "url": "https://www.waterdamagerestorationelyria.site/mold-remediation",
        "name": "Mold Remediation & Inspection Elyria, OH | Call 24/7",
        "about": {
          "@id": "https://www.waterdamagerestorationelyria.site/mold-remediation#service"
        },
        "breadcrumb": {
          "@id": "https://www.waterdamagerestorationelyria.site/mold-remediation#breadcrumb"
        }
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://www.waterdamagerestorationelyria.site/mold-remediation#breadcrumb",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": "https://www.waterdamagerestorationelyria.site"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Mold Remediation and Inspection",
            "item": "https://www.waterdamagerestorationelyria.site/mold-remediation"
          }
        ]
      }
    ]
  },
};
