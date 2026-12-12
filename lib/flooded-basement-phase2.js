// Phase 2 flooded basement copy (owner-supplied optimized copy,
// 2026-12-13). Visible strings are verbatim from
// phase2/optimized-copy-extracted.md, section "3. Flooded basement
// page". Owner notes (Target queries, Merge), the image-alt
// instruction line and bracket URL annotations are not visible copy.
// Schema is the doc's one JSON-LD block, extracted programmatically
// (qa/phase2-extract-schema.py).
// Images verified by viewed pixels 2026-12-13: hero kept (submersible
// pump discharging standing water in a flooded basement; no crew
// member in frame — the crew-with-pump photo is 600px and sits in the
// body instead). Body flood-cut photo from the merged finished
// basement page matches the doc body alt (flood cut, studs, air mover).

export const FLOODED_BASEMENT_PAGE = {
  slug: "flooded-basement-cleanup",
  kind: "service",
  title: "Flooded Basement Cleanup Elyria, OH | 24/7 Pump-Out",
  description:
    "Water in your basement in Elyria? We pump it out, clean, disinfect and dry finished or unfinished basements 24/7. Call (440) 291-9431.",
  h1: "Flooded Basement Cleanup in Elyria, OH",
  intro:
    "A flooded basement gets worse every hour the water sits. Call (440) 291-9431 any time. We pump out the water, clean and disinfect, take out only what can't be saved, and dry the walls and floor so mold doesn't start.",
  breadcrumb: "Home / Flooded Basement Cleanup",
  hero: {
    image: "/images/hero-flooded-basement-cleanup.webp",
    alt: "Crew pumping standing water out of a flooded basement",
  },
  trust: [
    "Submersible pumps on every truck",
    "Finished and unfinished basements",
    "Daily moisture readings",
    "Photos for your insurer",
  ],
  sections: [
    {
      h2: "Why Elyria Basements Flood",
      blocks: [
        {
          p: [
            "Most basement water comes from one of four places: a floor drain backing up during heavy rain, a sump pump that stops, water seeping through walls during thaw, or a leak inside the house.",
          ],
        },
        {
          p: [
            "Houses here are older than most: the median Elyria home dates from 1965, and about 4 in 10 were built before 1960 (US Census survey data). Many have full basements with block walls, floor drains and old clay or cast iron sewer lines. When a summer storm drops inches of rain in an hour, or snowmelt soaks the ground in March, the water heads for the lowest point in the house. Older block basements usually take water through the floor drain and the joint where wall meets floor. Newer homes with a sump pit usually flood when the pump fails.",
          ],
        },
      ],
    },
    {
      h2: "First, Stay Safe",
      blocks: [
        {
          ul: [
            [
              "Don't step into the water if outlets, cords, the furnace or appliances are near the water line",
            ],
            [
              "Turn off basement power at the breaker only if you can reach it from a dry spot",
            ],
            ["If you smell gas, leave the house and call the gas company from outside"],
            ["Keep children and pets upstairs"],
            ["Take photos, then move what you can off the floor"],
          ],
        },
        {
          p: ["Then call (440) 291-9431. A crew is sent right after your call."],
        },
      ],
    },
    {
      h2: "Is the Water Clean, Gray or Sewage?",
      blocks: [
        { p: ["The type of water decides how much has to come out."] },
        {
          ul: [
            {
              label: "Clean",
              parts: [
                "a burst supply line or water heater. Carpet and drywall can often be dried.",
              ],
            },
            {
              label: "Gray",
              parts: [
                "washing machine water or an overflowing sump pit. Pad comes out, most other things can be cleaned.",
              ],
            },
            {
              label: "Contaminated",
              parts: [
                "water that came up the floor drain, or outside floodwater. Treat it as sewage. Carpet, pad and wet drywall come out and everything is disinfected.",
              ],
            },
          ],
        },
        {
          p: [
            "If the water came up the floor drain or smells like sewage, see ",
            { link: "sewage backup cleanup", href: "/sewage-backup-cleanup" },
          ],
        },
      ],
    },
    {
      h2: "How We Clean Up a Flooded Basement",
      image: {
        src: "/images/body-flooded-basement-cleanup-sticky-1.webp",
        alt: "A worker lowering a submersible pump into murky water in a flooded block basement",
        sticky: true,
      },
      blocks: [
        {
          ul: [
            [
              "Pump out standing water with submersible pumps, then extract water from concrete, carpet and seams.",
            ],
            [
              "Map moisture with meters and a thermal camera to find water inside walls, stairs and framing.",
            ],
            [
              "Remove soaked pad, baseboards, paneling, wet insulation and drywall that can't be dried or touched dirty water.",
            ],
            ["Clean and disinfect floors, walls and framing."],
            [
              "Dry concrete, block and wood with dehumidifiers and air movers. Concrete holds water, so basements need strong dehumidification.",
            ],
            ["Take readings every day until every area is dry."],
            ["Hand off for rebuild once the readings are clear."],
          ],
        },
        {
          p: [
            "Unfinished basements are usually usable again in 4 to 6 days. Finished basements take longer because walls and floors go back in after drying.",
          ],
        },
      ],
    },
    {
      h2: "What Is Usually Saved",
      blocks: [
        {
          ul: [
            {
              label: "Concrete floor and block walls",
              parts: ["cleaned, disinfected and dried"],
            },
            {
              label: "Carpet",
              parts: [
                "sometimes saved after clean water caught fast, removed after drain or storm water",
              ],
            },
            { label: "Carpet pad", parts: ["almost always replaced"] },
            {
              label: "Drywall and paneling",
              parts: ["cut out above the wet line when soaked or dirty"],
            },
            { label: "Wood furniture", parts: ["often cleaned and dried"] },
            {
              label: "Upholstered furniture touched by drain water",
              parts: ["usually can't be saved"],
            },
            {
              label: "Photos and papers",
              parts: [
                "move them first; specialists can sometimes freeze-dry them",
              ],
            },
          ],
        },
        {
          p: ["Water in the basement right now? Call (440) 291-9431, day or night."],
        },
      ],
    },
    {
      h2: "Finished Basement Water Damage",
      image: {
        src: "/images/body-finished-basement-water-damage-1.webp",
        alt: "Flood cut on basement drywall with air movers drying the studs",
      },
      blocks: [
        {
          p: [
            "A finished basement adds drywall, insulation, carpet or vinyl plank, and often a bedroom, office or bathroom, right where water collects. That's why a small leak can turn into a big tear-out.",
          ],
        },
        {
          ul: [
            {
              label: "Flood cut",
              parts: [
                "wet drywall is cut in a straight line, usually 2 or 4 feet up, so we can pull wet insulation and dry the studs and bottom plate",
              ],
            },
            {
              label: "Insulation",
              parts: [
                "fiberglass batts and paper-faced insulation come out when wet; rigid foam and spray foam can often stay",
              ],
            },
            {
              label: "Vinyl plank",
              parts: [
                "the planks are waterproof, but water spreads under them and can't dry, so they're lifted, the slab dried, then relaid",
              ],
            },
            { label: "Laminate", parts: ["swells and is replaced"] },
            { label: "Tile", parts: ["usually stays"] },
          ],
        },
        {
          p: [
            "When you rebuild, rigid foam against the concrete, moisture-resistant drywall and vinyl plank or tile instead of carpet make the next event much easier to recover from.",
          ],
        },
      ],
    },
    {
      h2: "When the Sump Pump Fails",
      blocks: [
        {
          p: [
            "Most sump failures happen in the worst storm: the power goes out, the float sticks, an old pump burns out, or the discharge line freezes in winter. Quick checks before you call:",
          ],
        },
        {
          ul: [
            ["Is the pump plugged in, and did a breaker or GFCI outlet trip?"],
            ["Is the float stuck against the side of the pit?"],
            ["Is the intake clogged with silt?"],
            ["Is the discharge line outside frozen or blocked?"],
          ],
        },
        {
          p: [
            "If water is already on the floor, call us for the pump-out and drying. To stop it next time, a battery or water-powered backup pump and a high-water alarm are the main fixes. Full guide: ",
            {
              link: "sump pump battery backup guide",
              href: "/blog/sump-pump-battery-backup-guide",
            },
          ],
        },
      ],
    },
    {
      h2: "Seepage Through Walls After Rain or Snowmelt",
      blocks: [
        {
          p: [
            "Seepage is slow water that comes through the walls or the joint where wall meets floor, usually during spring thaw or after a long rain. Signs:",
          ],
        },
        {
          ul: [
            ["Damp stripes along the bottom of walls"],
            ["Wet carpet edges near outside walls after rain"],
            ["White chalky crust on block walls"],
            ["Water around the base of window wells"],
            ["A musty smell that gets worse in spring"],
          ],
        },
        {
          p: [
            "We dry the wet area, pull pad and any wet drywall behind finished walls, and check for mold. Then the cause needs fixing: extend downspouts 6 to 10 feet from the house, regrade soil to slope away, clean gutters before the thaw and cover window wells. If water comes back every spring, the walls are bowing or water rises through the middle of the floor, call a waterproofing company.",
          ],
        },
      ],
    },
    {
      h2: "Crawl Space Water",
      blocks: [
        {
          p: [
            "Water in a crawl space soaks insulation, rots joists and sends a musty smell into the rooms above. Signs from inside the house are cupping wood floors, cold floors, damp air and that smell.",
          ],
        },
        {
          p: [
            "We pump out the water, pull wet insulation and torn vapor barrier, dry the joists and soil area, and treat any mold on the wood. A new vapor barrier and a sump pit in the lowest spot help keep it dry.",
          ],
        },
      ],
    },
    {
      h2: "Furnace, Water Heater and Electrical",
      blocks: [
        {
          ul: [
            [
              "Don't restart a furnace or water heater that sat in water until a technician checks it",
            ],
            ["Keep power off to any circuit with a wet outlet"],
            ["Have an electrician check a panel or outlet that went under water"],
          ],
        },
      ],
    },
    {
      h2: "Does Insurance Cover a Flooded Basement?",
      blocks: [
        {
          p: [
            "It depends on the cause. A burst pipe or water heater is usually covered. Floor drain backup and sump pump overflow usually need a water backup endorsement on your policy. Slow seepage is often not covered. Outside floodwater needs a separate flood policy. Call your insurer early and keep our photos and moisture logs. More help: ",
            {
              link: "water damage insurance claim help",
              href: "/water-damage-insurance-claim-help",
            },
          ],
        },
      ],
    },
    {
      h2: "Flooded Basement Questions",
      faq: [
        {
          q: "My basement flooded after rain. What do I do first?",
          a: "Stay out of the water until the power is off, take photos, move what you can, and call a cleanup crew. Rain water in a basement is often contaminated.",
        },
        {
          q: "Who pumps water out of a basement?",
          a: "A water damage restoration crew with submersible pumps and drying equipment. Most plumbers fix the leak but don't remove the water or dry the house.",
        },
        {
          q: "How long does a flooded basement take to dry?",
          a: "Usually 3 to 5 days after the water is pumped out. Block walls and plaster can take longer.",
        },
        {
          q: "Can I dry it myself with fans and a dehumidifier?",
          a: "Home units rarely pull enough water out of concrete and walls, which is how mold shows up weeks later. Moisture readings tell you when it's really dry.",
        },
        {
          q: "Do I have to tear out drywall in my finished basement?",
          a: "After drain or storm water, yes, at least above the wet line. After clean water caught fast, it can sometimes be dried in place.",
        },
      ],
    },
    {
      h2: "Call Now To Pump Out Your Basement",
      closing: true,
      blocks: [
        {
          p: [
            "Every hour the water sits, more drywall, carpet and framing soaks it up. Call (440) 291-9431, day or night.",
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
      "@id": "https://www.waterdamagerestorationelyria.site/flooded-basement-cleanup#service",
      "name": "Flooded Basement Cleanup in Elyria, OH",
      "serviceType": "Flooded basement cleanup",
      "description": "Pump-out, cleaning, disinfection and drying for flooded finished and unfinished basements, sump pump failures, wall seepage and wet crawl spaces.",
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
      "url": "https://www.waterdamagerestorationelyria.site/flooded-basement-cleanup"
    },
    {
      "@type": "WebPage",
      "@id": "https://www.waterdamagerestorationelyria.site/flooded-basement-cleanup#webpage",
      "url": "https://www.waterdamagerestorationelyria.site/flooded-basement-cleanup",
      "name": "Flooded Basement Cleanup Elyria, OH | 24/7 Pump-Out",
      "about": {
        "@id": "https://www.waterdamagerestorationelyria.site/flooded-basement-cleanup#service"
      },
      "breadcrumb": {
        "@id": "https://www.waterdamagerestorationelyria.site/flooded-basement-cleanup#breadcrumb"
      }
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.waterdamagerestorationelyria.site/flooded-basement-cleanup#breadcrumb",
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
          "name": "Flooded Basement Cleanup",
          "item": "https://www.waterdamagerestorationelyria.site/flooded-basement-cleanup"
        }
      ]
    }
  ]
},
};
