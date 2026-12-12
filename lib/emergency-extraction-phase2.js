// Phase 2 emergency water extraction copy (owner-supplied optimized
// copy, 2026-12-13). Visible strings are verbatim from
// phase2/optimized-copy-extracted.md, section "8. Emergency water
// extraction page". Owner notes (Target queries, Merge), the
// image-alt instruction line and bracket URL annotations are not
// visible copy. Schema is the doc's one JSON-LD block, extracted
// programmatically (qa/phase2-extract-schema.py).
// Images verified by viewed pixels 2026-12-13: hero kept
// (technician extracting standing water in a basement; doc alt
// says wet carpet with a weighted extraction tool — the exact
// carpet scene exists on this page at 588px, too small for the
// hero slot, so it runs as a body image instead). Body image from
// the merged sump pump page (pump discharging floodwater out a
// basement window; doc alt says submersible pump).

export const EMERGENCY_EXTRACTION_PAGE = {
  slug: "emergency-water-extraction",
  kind: "service",
  title: "Emergency Water Extraction Elyria, OH | 24/7 Water Removal",
  description:
    "Standing water in your Elyria home? We pump and extract it fast, day or night, and start drying the same visit. Call (440) 291-9431.",
  h1: "Emergency Water Extraction in Elyria, OH",
  intro:
    "Standing water does the most damage in the first few hours. Call (440) 291-9431, day or night. A crew comes with pumps, extractors and moisture meters, pulls the water out of floors, carpet and the basement, and starts drying on the same visit.",
  breadcrumb: "Home / Emergency Water Extraction",
  hero: {
    image: "/images/hero-emergency-water-extraction.webp",
    alt: "Technician extracting water from wet carpet with a weighted extraction tool",
  },
  trust: [
    "Answered by a person 24/7",
    "Pumps and extractors on every truck",
    "Drying started the same visit",
    "Photos for your insurer",
  ],
  sections: [
    {
      h2: "How Fast Can Water Be Removed From an Elyria Home?",
      blocks: [
        {
          p: [
            "Most rooms are cleared of standing water within 1 to 3 hours of the crew arriving. A large basement with several inches of water takes longer. Extraction starts as soon as the power is confirmed safe.",
          ],
        },
        {
          p: [
            "Speed matters because water keeps moving. It runs under paneling, wicks up drywall, soaks through carpet pad and into wood framing. The longer it sits, the more has to be torn out instead of dried. Fast extraction is the step that saves the most later.",
          ],
        },
      ],
    },
    {
      h2: "What To Do in the First Hour",
      blocks: [
        {
          ul: [
            [
              "Stop the water. Shut the main valve if a pipe or appliance is leaking.",
            ],
            [
              "Make it safe. Turn off power to wet rooms at the breaker, only if you can reach it from a dry spot. If you smell gas, leave and call the gas company from outside.",
            ],
            [
              "Call for extraction. Call (440) 291-9431. Don't wait for the adjuster.",
            ],
            [
              "Take photos and video of the water, the source and damaged items before anything moves.",
            ],
            [
              "Move what you can. Rugs, boxes, photos and electronics go to a dry room. Put foil or wood blocks under furniture legs.",
            ],
            ["Call your insurer to open a claim."],
          ],
        },
        {
          p: [
            "Don't use a household vacuum on water. It's a shock risk and won't remove enough to matter.",
          ],
        },
      ],
    },
    {
      h2: "What Happens if Water Sits",
      blocks: [
        {
          ul: [
            {
              label: "First few hours",
              parts: ["water spreads and wicks up drywall and baseboards"],
            },
            {
              label: "Within a day",
              parts: [
                "carpet pad is soaked, wood starts to swell, odors begin",
              ],
            },
            {
              label: "24 to 48 hours",
              parts: [
                "mold can start on wet drywall paper, wood and carpet backing",
              ],
            },
            {
              label: "After 48 hours",
              parts: [
                "clean water can turn dirty, and more has to be removed",
              ],
            },
          ],
        },
        {
          p: [
            "A crew on site in the first hours often means drying in place instead of tearing out walls and floors.",
          ],
        },
      ],
    },
    {
      h2: "Where We Extract Water",
      image: {
        src: "/images/body-emergency-water-extraction-sticky-2.webp",
        alt: "A worker extracting water from a soaked living-room carpet with a wet vacuum",
        sticky: true,
      },
      blocks: [
        {
          ul: [
            {
              label: "Basements",
              parts: [
                "submersible pumps for deep water, then extraction wands for concrete, carpet and seams",
              ],
            },
            {
              label: "Carpet and pad",
              parts: [
                "weighted extraction tools squeeze out far more than a shop vac",
              ],
            },
            {
              label: "Hardwood, laminate and vinyl plank",
              parts: [
                "floor tools and drying mats pull water from between and under boards",
              ],
            },
            {
              label: "Crawl spaces",
              parts: ["low-profile pumps for tight spaces"],
            },
            {
              label: "Upper floors",
              parts: [
                "we extract the room that overflowed and check the ceilings and rooms below",
              ],
            },
          ],
        },
      ],
    },
    {
      h2: "What We Bring",
      image: {
        src: "/images/body-sump-pump-failure-cleanup-2.webp",
        alt: "Submersible pump in a flooded basement",
      },
      blocks: [
        {
          ul: [
            ["Truck-mounted extractors for large volumes"],
            ["Portable extractors for upper floors"],
            ["Submersible pumps for flooded basements"],
            ["Moisture meters and a thermal camera"],
            ["Commercial dehumidifiers and air movers to start drying"],
            ["Protective gear and disinfectant for dirty water"],
          ],
        },
        {
          p: [
            "Water still standing? Call (440) 291-9431. A crew is sent right after your call.",
          ],
        },
      ],
    },
    {
      h2: "Clean Water, Gray Water and Sewage",
      blocks: [
        {
          p: [
            "A broken supply line is clean water and can usually be extracted and dried. Washing machine overflow is gray water and needs cleaning too. Sewage, or storm water that came up the floor drain, needs protective gear, disinfection and removal of carpet and drywall it touched. If you see sewage, read ",
            {
              link: "sewage backup cleanup",
              href: "/sewage-backup-cleanup",
            },
          ],
        },
      ],
    },
    {
      h2: "After Extraction: Drying",
      blocks: [
        {
          p: [
            "Extraction removes the standing water. What's left inside walls, floors and concrete is removed by drying, usually over 3 to 5 days with daily readings. See ",
            {
              link: "water mitigation and drying",
              href: "/water-mitigation",
            },
            ". If the water is in the basement, see ",
            {
              link: "flooded basement cleanup",
              href: "/flooded-basement-cleanup",
            },
          ],
        },
      ],
    },
    {
      h2: "Water Extraction Questions",
      faq: [
        {
          q: "What should I do first when my house floods?",
          a: "Stop the water at the main valve, turn off power to wet rooms if it's safe, take photos and call for extraction.",
        },
        {
          q: "How long does water extraction take?",
          a: "Usually 1 to 3 hours for a room. A full basement can take longer.",
        },
        {
          q: "Can I use a shop vac instead?",
          a: "For a small spill, yes. For more than an inch of water, a shop vac can't keep up and leaves water in the pad and walls.",
        },
        {
          q: "Do I need to wait for my insurance adjuster?",
          a: "No. Take photos, then start extraction. Most policies expect you to stop further damage.",
        },
        {
          q: "Do you answer at night in Elyria?",
          a: "Yes. We answer 24/7, nights, weekends and holidays.",
        },
      ],
    },
    {
      h2: "Call Now for Water Removal",
      closing: true,
      blocks: [
        {
          p: [
            "Every hour the water sits, more of your home soaks it up. Call (440) 291-9431 now.",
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
        "@id": "https://www.waterdamagerestorationelyria.site/emergency-water-extraction#service",
        "name": "Emergency Water Extraction in Elyria, OH",
        "serviceType": "Emergency water extraction",
        "description": "24/7 removal of standing water from basements, carpet, hard floors, crawl spaces and upper floors, with drying started on the same visit.",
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
        "url": "https://www.waterdamagerestorationelyria.site/emergency-water-extraction"
      },
      {
        "@type": "WebPage",
        "@id": "https://www.waterdamagerestorationelyria.site/emergency-water-extraction#webpage",
        "url": "https://www.waterdamagerestorationelyria.site/emergency-water-extraction",
        "name": "Emergency Water Extraction Elyria, OH | 24/7 Water Removal",
        "about": {
          "@id": "https://www.waterdamagerestorationelyria.site/emergency-water-extraction#service"
        },
        "breadcrumb": {
          "@id": "https://www.waterdamagerestorationelyria.site/emergency-water-extraction#breadcrumb"
        }
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://www.waterdamagerestorationelyria.site/emergency-water-extraction#breadcrumb",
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
            "name": "Emergency Water Extraction",
            "item": "https://www.waterdamagerestorationelyria.site/emergency-water-extraction"
          }
        ]
      }
    ]
  },
};
