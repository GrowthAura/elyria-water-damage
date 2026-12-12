// Phase 2 water mitigation and drying copy (owner-supplied optimized
// copy, 2026-12-13). Visible strings are verbatim from
// phase2/optimized-copy-extracted.md, section "6. Water mitigation
// and drying page". Owner notes (Target queries, Merge), the
// image-alt instruction line and bracket URL annotations are not
// visible copy. Schema is the doc's one JSON-LD block, extracted
// programmatically (qa/phase2-extract-schema.py).
// Images verified by viewed pixels 2026-12-13: hero kept (crew
// setting up air movers and a dehumidifier on a wet wood floor,
// matches doc hero alt). Body image from the merged hardwood floor
// page (close-up of cupped, buckled oak planks; doc alt mentions
// drying mats, none in frame). Second body image is the page's
// existing living-room drying photo.

export const WATER_MITIGATION_PAGE = {
  slug: "water-mitigation",
  kind: "service",
  title: "Water Mitigation Elyria, OH | 24/7 Drying & Damage Control",
  description:
    "Water mitigation in Elyria: we remove the water, take out only what can't be saved and dry walls, carpet and hardwood floors 24/7. Call (440) 291-9431.",
  h1: "Water Mitigation and Drying in Elyria, OH",
  intro:
    "Water mitigation is the fast work that stops water damage from spreading. Call (440) 291-9431 any time. We remove the water, take out only what can't be dried, treat the surfaces and set up drying on the first visit, with photos and readings for your insurer.",
  breadcrumb: "Home / Water Mitigation and Drying",
  hero: {
    image: "/images/hero-water-mitigation.webp",
    alt: "Dehumidifier and air movers drying a living room after a leak",
  },
  trust: [
    "Drying set up on the first visit",
    "Save first, tear out only when needed",
    "Daily moisture readings",
    "Logs your adjuster can follow",
  ],
  sections: [
    {
      h2: "What Water Mitigation Covers in Elyria Homes",
      blocks: [
        {
          p: [
            "Water mitigation means removing the water, taking out soaked materials that can't be saved, cleaning, treating for mold and drying the structure. Its job is to stop the damage before repairs start.",
          ],
        },
        {
          p: [
            "Think of it as emergency care for the house. It doesn't put drywall or flooring back. It keeps water from reaching more rooms, more framing and more of your things, and it keeps mold from starting. Good mitigation in the first day often decides whether the repair is small or large.",
          ],
        },
      ],
    },
    {
      h2: "Water Mitigation vs Restoration",
      blocks: [
        {
          ul: [
            {
              label: "Mitigation",
              parts: [
                "stopping the damage. Extraction, removing wet materials, cleaning and drying.",
              ],
            },
            {
              label: "Restoration",
              parts: [
                "putting things back. Drywall, paint, trim and flooring.",
              ],
            },
          ],
        },
        {
          p: [
            "Insurers often handle the two as separate parts of the claim. You don't have to wait for the adjuster before calling. Most policies expect you to take reasonable steps to stop more damage, and damage that grows because nothing was done may not be paid. More: ",
            {
              link: "water damage insurance claim help",
              href: "/water-damage-insurance-claim-help",
            },
          ],
        },
      ],
    },
    {
      h2: "How We Do It, Step by Step",
      image: {
        src: "/images/body-water-mitigation-1.webp",
        alt: "Two workers setting up an air mover and a dehumidifier on a wet wood living-room floor",
        sticky: true,
      },
      blocks: [
        {
          ul: [
            [
              "Check for electrical hazards, sagging ceilings and gas, and find where the water came from.",
            ],
            ["Stop or isolate the leak."],
            [
              "Pump and extract standing water. More on this step: ",
              {
                link: "emergency water extraction",
                href: "/emergency-water-extraction",
              },
            ],
            [
              "Map moisture behind walls and under floors with meters and a thermal camera.",
            ],
            [
              "Remove only what can't be dried or got dirty water: pad, swollen baseboards, wet insulation, soaked drywall.",
            ],
            ["Clean and apply an antimicrobial to slow mold and bacteria."],
            ["Set dehumidifiers and air movers."],
            [
              "Take readings every day until every area hits its dry goal, then hand off to repairs.",
            ],
          ],
        },
        {
          p: ["Water on the floor right now? Call (440) 291-9431. We answer 24/7."],
        },
      ],
    },
    {
      h2: "How Long Drying Takes",
      blocks: [
        {
          p: [
            "Most homes dry in 3 to 5 days. It depends on how much water soaked in and what it soaked into:",
          ],
        },
        {
          ul: [
            {
              label: "Small area, little soaked in",
              parts: ["fastest, often 2 to 3 days"],
            },
            {
              label: "Whole room, water wicked up the walls",
              parts: ["3 to 4 days"],
            },
            {
              label: "Water from above, soaking ceilings, walls and floors",
              parts: ["4 to 5 days or more"],
            },
            {
              label: "Hardwood, plaster, concrete or brick",
              parts: [
                "slowest, often a week or more with special equipment",
              ],
            },
          ],
        },
        {
          p: [
            "Winter adds time. Cold rooms and cold concrete dry slower, so we keep the heat on and may use desiccant dehumidifiers that work in the cold.",
          ],
        },
      ],
    },
    {
      h2: "The Equipment We Use",
      blocks: [
        {
          ul: [
            {
              label: "Commercial dehumidifiers",
              parts: ["pull many gallons of water out of the air each day"],
            },
            {
              label: "Desiccant dehumidifiers",
              parts: ["for cold rooms and dense materials"],
            },
            {
              label: "Air movers",
              parts: ["push dry air across wet surfaces"],
            },
            {
              label: "In-wall drying",
              parts: [
                "forces dry air into wall cavities through small holes",
              ],
            },
            {
              label: "Floor drying mats",
              parts: ["pull water out of hardwood from the top"],
            },
            {
              label: "Moisture meters and thermal camera",
              parts: ["show progress and confirm it's dry"],
            },
          ],
        },
      ],
    },
    {
      h2: "Drying Mistakes That Cause Mold Later",
      blocks: [
        {
          ul: [
            ["Turning equipment off at night to stop the noise"],
            ["Opening windows on humid days"],
            [
              "Using only household fans, which move air but don't remove water",
            ],
            ["Painting or patching before readings are normal"],
            ["Closing walls with wet insulation inside"],
          ],
        },
      ],
    },
    {
      h2: "Wet Carpet: Keep It or Replace It?",
      blocks: [
        {
          ul: [
            {
              label: "Clean water",
              parts: [
                "extract, lift the carpet, replace the pad and dry the carpet in place",
              ],
            },
            {
              label: "Gray water, like washer water",
              parts: [
                "carpet can often be cleaned and saved if treated fast",
              ],
            },
            {
              label: "Sewage or storm water",
              parts: [
                "carpet and pad come out and the floor is disinfected",
              ],
            },
          ],
        },
        {
          p: [
            "The pad almost always gets replaced, because it soaks up water like a sponge and can't be dried well. Carpet should also go if it sat wet more than 2 to 3 days, the backing has separated, or a smell remains after cleaning. Signs it's still wet underneath: a musty smell, dark edges, rust stains near the walls, or carpet that feels cool when you press down.",
          ],
        },
      ],
    },
    {
      h2: "Can Wet Hardwood Floors Be Saved?",
      image: {
        src: "/images/body-hardwood-floor-water-damage-2.webp",
        alt: "Drying mats on a cupped oak floor",
      },
      blocks: [
        {
          p: [
            "Often, yes, if drying starts fast. Solid oak floors, common in older homes here, take on water quickly but can dry back with floor mats and dehumidifiers.",
          ],
        },
        {
          ul: [
            {
              label: "Cupping",
              parts: [
                "board edges higher than the middle. Water is coming from below. Often flattens after drying.",
              ],
            },
            {
              label: "Crowning",
              parts: [
                "middle higher than the edges. Usually happens when a cupped floor is sanded too soon.",
              ],
            },
            {
              label: "Buckling",
              parts: [
                "boards lift off the subfloor. Those sections usually get replaced.",
              ],
            },
          ],
        },
        {
          p: [
            "Wait until readings are normal before sanding or refinishing. Sanding a floor that is still wet is the most common reason good floors get ruined. Laminate with swollen edges is replaced. Vinyl plank is lifted, the subfloor dried and most planks relaid.",
          ],
        },
      ],
    },
    {
      h2: "Plaster, Concrete and Block Walls",
      blocks: [
        {
          p: [
            "Plaster walls hold water longer than drywall but can usually be dried in place with patience and in-wall drying. Basement concrete and block hold a lot of water and need strong dehumidification and readings at several depths before rebuild.",
          ],
        },
      ],
    },
    {
      h2: "How We Decide: Dry It or Remove It",
      blocks: [
        {
          ul: [
            ["Can it dry back to normal in a reasonable time?"],
            ["Was the water clean, gray or contaminated?"],
            ["Has it swelled, peeled apart or gone soft?"],
            ["Is mold already there?"],
          ],
        },
        {
          p: [
            "If mold is already growing, that area moves to ",
            { link: "mold remediation", href: "/mold-remediation" },
          ],
        },
      ],
    },
    {
      h2: "Water Mitigation Questions",
      faq: [
        {
          q: "What is water mitigation?",
          a: "It's the emergency part of a water damage job: removing water, taking out what can't be saved, cleaning and drying so the damage stops spreading.",
        },
        {
          q: "Should I wait for my insurance adjuster before calling?",
          a: "No. Most policies expect you to stop further damage right away. Take photos, then start mitigation and keep the records.",
        },
        {
          q: "Can I dry water damage with fans?",
          a: "Household fans move air but don't remove water from walls, floors or the air. That's how mold shows up weeks later.",
        },
        {
          q: "Can wet carpet be saved?",
          a: "After clean water, often yes, with new pad. After sewage or storm water, no.",
        },
        {
          q: "How long does water mitigation take in Elyria?",
          a: "The first visit takes a few hours. Drying usually runs 3 to 5 days, longer for hardwood and plaster.",
        },
      ],
    },
    {
      h2: "Call Now To Stop the Spread",
      closing: true,
      blocks: [
        {
          p: [
            "The first 24 to 48 hours decide how much of your home can be saved. Call (440) 291-9431, day or night.",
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
        "@id": "https://www.waterdamagerestorationelyria.site/water-mitigation#service",
        "name": "Water Mitigation and Drying in Elyria, OH",
        "serviceType": "Water mitigation",
        "description": "Water removal, controlled removal of wet materials, antimicrobial treatment and structural drying of walls, carpet and hardwood floors, with daily moisture readings.",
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
        "url": "https://www.waterdamagerestorationelyria.site/water-mitigation"
      },
      {
        "@type": "WebPage",
        "@id": "https://www.waterdamagerestorationelyria.site/water-mitigation#webpage",
        "url": "https://www.waterdamagerestorationelyria.site/water-mitigation",
        "name": "Water Mitigation Elyria, OH | 24/7 Drying & Damage Control",
        "about": {
          "@id": "https://www.waterdamagerestorationelyria.site/water-mitigation#service"
        },
        "breadcrumb": {
          "@id": "https://www.waterdamagerestorationelyria.site/water-mitigation#breadcrumb"
        }
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://www.waterdamagerestorationelyria.site/water-mitigation#breadcrumb",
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
            "name": "Water Mitigation and Drying",
            "item": "https://www.waterdamagerestorationelyria.site/water-mitigation"
          }
        ]
      }
    ]
  },
};
