// Phase 2 flood and storm damage copy (owner-supplied optimized
// copy, 2026-12-13). Visible strings are verbatim from
// phase2/optimized-copy-extracted.md, section "9. Flood damage
// page". Owner notes (Target queries, Merge), the image-alt
// instruction line and bracket URL annotations are not visible
// copy. Schema is the doc's one JSON-LD block, extracted
// programmatically (qa/phase2-extract-schema.py).
// Images verified by viewed pixels 2026-12-13: hero kept (crew
// member in waders pumping muddy floodwater, wet drywall cut away,
// matches doc hero alt). Body slot: NO verified Black River photo
// exists in the site pool (the flood-zones blog's river images are
// generic scenes still live on that blog), and the doc allows only
// an own or free-license photo for this slot — so the page's
// existing street-floodwater photo stays with the doc alt verbatim
// until the owner supplies a real Black River photo. Second body
// image is the page's existing mud-out crew photo.

export const FLOOD_DAMAGE_PAGE = {
  slug: "flood-damage-restoration",
  kind: "service",
  title: "Flood Damage Restoration Elyria, OH | 24/7 Storm Cleanup",
  description:
    "Storm or river water got inside your Elyria home? We pump it out, remove mud, disinfect and dry the house 24/7. Call (440) 291-9431.",
  h1: "Flood and Storm Damage Restoration in Elyria, OH",
  intro:
    "When storm water or river water gets inside, it brings mud, debris and contamination with it. Call (440) 291-9431 any time. We pump out the water, shovel out the mud, remove what it soaked, disinfect every surface and dry the house so it's safe to rebuild.",
  breadcrumb: "Home / Flood and Storm Damage Restoration",
  hero: {
    image: "/images/hero-flood-damage-restoration.webp",
    alt: "Crew removing mud and wet drywall from a home after a flash flood",
  },
  trust: [
    "Storm calls answered 24/7",
    "Mud-out and full disinfection",
    "Protective gear for flood water",
    "Item lists and photos for your claim",
  ],
  sections: [
    {
      h2: "Where Elyria Floods: Storms and the Black River",
      image: {
        src: "/images/body-flood-damage-restoration-1.webp",
        alt: "Black River high water after heavy rain",
        sticky: true,
      },
      blocks: [
        {
          p: [
            "Most flood damage here comes from flash flooding in summer storms, when rain falls faster than storm drains and yards can take it. Low ground near the East and West Branches of the Black River, homes near creeks and streets with overloaded drains get hit hardest.",
          ],
        },
        {
          p: [
            "It happens fast. In one severe storm, city rain gauges recorded 4 to 5 inches of rain in under an hour, and the city responded to more than 80 homes and businesses (WKYC). On August 23, 2023, storms flooded the city's own wastewater treatment plant, for the first time since July 4, 1969 (News 5 Cleveland). To check your street, see ",
            {
              link: "the Black River flood zones guide",
              href: "/blog/elyria-flood-zones-black-river",
            },
          ],
        },
        {
          p: [
            "The Black River gauge in Elyria sits about 9 miles above Lake Erie and collects water from 396 square miles upstream (USGS). Flood stage there is 9.5 feet, and the National Weather Service has issued flood warnings for the river at Elyria more than once, including September 2020 and April 2021 (News 5 Cleveland). Minor flooding starts south of the city, along Woodside Drive in Carlisle Township.",
          ],
        },
      ],
    },
    {
      h2: "Flash Flood, River Flood or Groundwater?",
      blocks: [
        {
          ul: [
            {
              label: "Flash flood",
              parts: [
                "heavy rain in a short time pours through window wells, garage doors and basement walls. Can happen on any street.",
              ],
            },
            {
              label: "River flood",
              parts: [
                "the Black River rises after long rain or snowmelt upstream and reaches low-lying homes.",
              ],
            },
            {
              label: "Groundwater",
              parts: [
                "soaked soil pushes water up through basement walls and floors.",
              ],
            },
          ],
        },
        {
          p: [
            "Each one leaves a different mess. A window well flood is usually in one area. River and groundwater floods reach a whole floor.",
          ],
        },
      ],
    },
    {
      h2: "Why Flood Water Is Treated as Contaminated",
      blocks: [
        {
          p: [
            "Outside flood water picks up soil, oil, fertilizer, animal waste and sewage from overflowing lines. It is Category 3, the dirtiest type of water. That means:",
          ],
        },
        {
          ul: [
            ["Carpet, pad, drywall and insulation it touched come out"],
            ["Every surface is cleaned and disinfected"],
            ["Crews wear protective gear"],
            ["Food, medicine and cosmetics it touched are thrown out"],
          ],
        },
        {
          p: [
            "The city's wastewater department also recommends disinfecting any area that flooded.",
          ],
        },
      ],
    },
    {
      h2: "Stay Safe After a Flood",
      blocks: [
        {
          ul: [
            [
              "Don't walk through water near outlets, cords or the electrical panel",
            ],
            ["Don't drive or walk through flooded streets"],
            [
              "If you smell gas, leave and call the gas company from outside",
            ],
            ["Wear boots and gloves, and wash your hands after any contact"],
            ["Keep children and pets away from the water and mud"],
          ],
        },
      ],
    },
    {
      h2: "How We Clean Up Flood Damage",
      image: {
        src: "/images/body-flood-damage-restoration-sticky-1.webp",
        alt: "Two workers squeegeeing and vacuuming muddy floodwater from a living-room floor, with sandbags at the window",
      },
      blocks: [
        {
          ul: [
            ["Check power, gas and the structure for safety."],
            ["Pump out water, mud and silt."],
            ["Shovel out remaining mud and debris."],
            [
              "Cut drywall above the flood line and remove wet insulation, flooring and pad.",
            ],
            [
              "Wash and disinfect framing, concrete and hard surfaces.",
            ],
            [
              "Dry the structure with dehumidifiers and air movers, with daily readings.",
            ],
            [
              "Give you photos, item lists and drying logs for your insurer.",
            ],
          ],
        },
        {
          p: [
            "Flood water in your home right now? Call (440) 291-9431. We answer 24/7.",
          ],
        },
        {
          p: [
            "If the flood is in the basement, see ",
            {
              link: "flooded basement cleanup",
              href: "/flooded-basement-cleanup",
            },
          ],
        },
      ],
    },
    {
      h2: "Storm Damage Beyond Flooding",
      blocks: [
        {
          p: [
            "Wind can tear off shingles and siding, and rain then gets into walls and ceilings. Hail and fallen limbs can open a roof. We handle the water damage inside, removal of wet materials and drying, while a roofer or contractor fixes the outside.",
          ],
        },
      ],
    },
    {
      h2: "Saving Belongings After a Flood",
      blocks: [
        {
          ul: [
            ["Move dry items upstairs right away"],
            ["Photograph everything before you move it"],
            ["Rinse hard items like dishes and tools, then disinfect"],
            [
              "Put wet photos and papers in zip bags in the freezer until they can be dried by a specialist",
            ],
            [
              "Throw out mattresses, upholstered furniture and stuffed toys soaked by flood water",
            ],
          ],
        },
      ],
    },
    {
      h2: "Flood Insurance or Homeowners Insurance?",
      blocks: [
        {
          p: [
            "Most homeowners policies don't cover outside flooding, meaning surface water that comes in from outside. That needs a flood policy through the National Flood Insurance Program or a private insurer. A new NFIP policy usually takes 30 days to start (FEMA), so it has to be in place before storm season, not bought when rain is in the forecast. Water from a burst pipe is different and usually falls under homeowners coverage. Water that backs up through a drain needs a water backup endorsement. Full guide: ",
            {
              link: "water damage insurance claim help",
              href: "/water-damage-insurance-claim-help",
            },
          ],
        },
      ],
    },
    {
      h2: "Flood Damage Questions",
      faq: [
        {
          q: "Is flood water dangerous?",
          a: "Yes. It carries sewage, bacteria and chemicals. Avoid contact and wash right away if you touch it.",
        },
        {
          q: "What has to be thrown out after a flood?",
          a: "Carpet, pad, insulation and drywall the water touched, plus mattresses, upholstered furniture and any food, medicine or cosmetics it reached.",
        },
        {
          q: "Does homeowners insurance cover flood damage?",
          a: "Usually not for outside flood water. That needs flood insurance. A burst pipe or appliance leak is usually covered.",
        },
        {
          q: "How soon should flood cleanup start?",
          a: "Within 24 to 48 hours. After that, mold can start and more material has to be removed.",
        },
        {
          q: "Do you handle storm damage in Elyria and nearby towns?",
          a: "Yes. We handle the water damage inside after storms in Elyria and nearby Lorain County towns.",
        },
      ],
    },
    {
      h2: "Call Now for Flood Cleanup",
      closing: true,
      blocks: [
        {
          p: [
            "Flood water and mud keep soaking into your home until they're removed. Call (440) 291-9431, day or night.",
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
        "@id": "https://www.waterdamagerestorationelyria.site/flood-damage-restoration#service",
        "name": "Flood and Storm Damage Restoration in Elyria, OH",
        "serviceType": "Flood damage restoration",
        "description": "Cleanup after flash floods, river flooding and storm water: pump-out, mud-out, removal of contaminated materials, disinfection and structural drying.",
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
        "url": "https://www.waterdamagerestorationelyria.site/flood-damage-restoration"
      },
      {
        "@type": "WebPage",
        "@id": "https://www.waterdamagerestorationelyria.site/flood-damage-restoration#webpage",
        "url": "https://www.waterdamagerestorationelyria.site/flood-damage-restoration",
        "name": "Flood Damage Restoration Elyria, OH | 24/7 Storm Cleanup",
        "about": {
          "@id": "https://www.waterdamagerestorationelyria.site/flood-damage-restoration#service"
        },
        "breadcrumb": {
          "@id": "https://www.waterdamagerestorationelyria.site/flood-damage-restoration#breadcrumb"
        }
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://www.waterdamagerestorationelyria.site/flood-damage-restoration#breadcrumb",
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
            "name": "Flood and Storm Damage Restoration",
            "item": "https://www.waterdamagerestorationelyria.site/flood-damage-restoration"
          }
        ]
      }
    ]
  },
};
