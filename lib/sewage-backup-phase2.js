// Phase 2 sewage backup copy (owner-supplied optimized copy,
// 2026-12-13). Visible strings are verbatim from
// phase2/optimized-copy-extracted.md, section "4. Sewage backup
// page". Owner notes (Target queries, Merge), the image-alt
// instruction line and bracket URL annotations are not visible copy.
// Schema is the doc's one JSON-LD block, extracted programmatically
// (qa/phase2-extract-schema.py).
// Images verified by viewed pixels 2026-12-13: hero kept (crew member
// in protective suit and respirator cleaning sewage at a basement
// floor drain; doc alt mentions removing sewage-soaked carpet, no
// carpet in frame). Body image from the merged floor drain page
// matches the doc body alt (dirty water around a basement floor
// drain). Second body image is the page's existing disinfectant
// spray photo beside sealed waste bags.

export const SEWAGE_BACKUP_PAGE = {
  slug: "sewage-backup-cleanup",
  kind: "service",
  title: "Sewage Backup Cleanup Elyria, OH | 24/7 Emergency Crew",
  description:
    "Sewage or dirty water coming up your floor drain in Elyria? We remove it, disinfect and dry your basement safely, 24/7. Call (440) 291-9431.",
  h1: "Sewage Backup Cleanup in Elyria, OH",
  intro:
    "Sewage in the house is a health risk, not just a mess. Call (440) 291-9431 any time. Our crew arrives in protective gear, removes the sewage and everything it soaked, disinfects every surface and dries the basement so it's safe to use again.",
  breadcrumb: "Home / Sewage Backup Cleanup",
  hero: {
    image: "/images/hero-sewage-backup-cleanup.webp",
    alt: "Crew in protective suits removing sewage-soaked carpet from a basement",
  },
  trust: [
    "Protective gear and sealed work area",
    "Full disinfection, not just a mop",
    "Odor control with HEPA filters",
    "Item list and photos for your claim",
  ],
  sections: [
    {
      h2: "Why Sewage Backs Up Into Elyria Basements",
      image: {
        src: "/images/hero-floor-drain-backup-cleanup.webp",
        alt: "Basement floor drain with dirty water backing up",
      },
      blocks: [
        {
          p: [
            "When the sewer line can't drain fast enough, sewage pushes back up through the lowest opening in the house, usually the basement floor drain. It happens in heavy rain, and it happens on dry days when your own line is blocked.",
          ],
        },
        {
          p: [
            "The city's 2025 sewer overflow report, filed with Ohio EPA in March 2026, logged 222 calls about water in basements. In 218 of them, 98 percent, the cause was on the homeowner's side, mostly tree roots and debris in the private sewer line or footer tile. So when sewage comes up your drain, the problem is usually in the pipe between your house and the street.",
          ],
        },
      ],
    },
    {
      h2: "Storm Backup or Blocked Line?",
      blocks: [
        {
          ul: [
            {
              label: "Storm backup",
              parts: [
                "comes up during heavy rain, often hits several houses on the street at once",
              ],
            },
            {
              label: "Blocked private line",
              parts: [
                "happens when you run water, like laundry or a shower, and only your house is affected",
              ],
            },
          ],
        },
        {
          p: [
            "Either way, the cleanup is the same. A blocked line also needs a drain service to clear it and camera-check the pipe.",
          ],
        },
      ],
    },
    {
      h2: "What To Do Until We Arrive",
      blocks: [
        {
          ul: [
            ["Stay out of the water and keep kids and pets upstairs"],
            ["Stop using water: no flushing, showers, laundry or dishwasher"],
            [
              "Turn off basement power only if you can reach the panel from a dry spot",
            ],
            ["Close the basement door and open windows if it's safe"],
            ["Take photos from the stairs for your insurer"],
          ],
        },
      ],
    },
    {
      h2: "Why You Shouldn't Clean Sewage Yourself",
      blocks: [
        {
          p: [
            'Sewage is Category 3 water, the most contaminated type. The IICRC S500 cleaning standard calls it "grossly contaminated" water that can carry pathogenic, toxigenic or other harmful agents. It carries bacteria and viruses that make people sick through skin contact, splashes and the mist that comes off it. Bleach and a mop clean the surface but don\'t reach sewage soaked into drywall, wood and carpet backing. That\'s where the smell and the germs stay. More on water types: ',
            {
              link: "category 1, 2 and 3 water damage",
              href: "/blog/category-1-2-3-water-damage",
            },
          ],
        },
      ],
    },
    {
      h2: "How We Clean Up a Sewage Backup",
      image: {
        src: "/images/body-sewage-backup-cleanup-sticky-1.webp",
        alt: "A worker in a protective suit spraying disinfectant beside sealed waste bags in a basement",
        sticky: true,
      },
      blocks: [
        {
          ul: [
            ["Seal off the work area and suit up with gloves, boots, suits and respirators."],
            ["Pump out sewage, water and solids."],
            [
              "Remove and bag carpet, pad, drywall, insulation and soft items the sewage touched.",
            ],
            ["Scrub floors, walls, framing and hard items to remove residue."],
            ["Apply disinfectant to every surface in the affected area."],
            [
              "Dry the structure with dehumidifiers and air movers, with readings every day.",
            ],
            ["Clean the air with HEPA filters and remove the odor."],
          ],
        },
        {
          p: ["Sewage in your basement right now? Call (440) 291-9431. We answer 24/7."],
        },
      ],
    },
    {
      h2: "What Has To Be Thrown Out",
      blocks: [
        {
          ul: [
            { label: "Carpet and pad", parts: ["always removed"] },
            { label: "Drywall and paneling", parts: ["cut out above the wet line"] },
            { label: "Insulation in wet walls", parts: ["removed"] },
            {
              label: "Upholstered furniture and mattresses",
              parts: ["usually thrown out"],
            },
            { label: "Cardboard, paper and fabric", parts: ["usually thrown out"] },
            {
              label: "Metal, glass, sealed plastic and tools",
              parts: ["cleaned and disinfected"],
            },
          ],
        },
        {
          p: [
            "We photograph and list every item before it goes, so your insurer has the record.",
          ],
        },
      ],
    },
    {
      h2: "Plumber, Restoration Crew or the City?",
      blocks: [
        {
          ul: [
            {
              label: "Drain service or plumber",
              parts: ["clears the blockage, camera-checks your line, repairs pipe"],
            },
            {
              label: "Restoration crew",
              parts: [
                "removes the sewage, tears out what it soaked, disinfects and dries",
              ],
            },
            {
              label: "The city",
              parts: ["handles problems in the public sewer main in the street"],
            },
          ],
        },
        {
          p: [
            "Most backups need both a drain service and a cleanup crew. Call the cleanup crew first so the sewage doesn't sit while you wait for the line to be cleared.",
          ],
        },
      ],
    },
    {
      h2: "Does Insurance Cover Sewer Backup in Ohio?",
      blocks: [
        {
          p: [
            'Most standard Ohio homeowners policies don\'t cover sewer or drain backup unless you added a water backup endorsement. Many endorsements have a set limit. Flood insurance usually doesn\'t cover it either, unless outside floodwater caused it. Check your declarations page for "water backup" or "sewer backup" and call your agent early.',
          ],
        },
        {
          p: [
            "If you have the endorsement, report the loss right away, take photos before cleanup, and keep a list of everything thrown out. Our documentation helps. More: ",
            {
              link: "water damage insurance claim help",
              href: "/water-damage-insurance-claim-help",
            },
          ],
        },
      ],
    },
    {
      h2: "Help From the City To Stop Repeat Backups",
      blocks: [
        {
          p: [
            "The city runs a sanitary and storm sewer lateral loan program for owner-occupied 1 to 3 family homes inside city limits. It's a 0 percent loan that can pay for repairing the private sewer line, disconnecting downspouts, fixing footer tile and installing a backflow check valve. It's repaid over 10 years. Ask the city engineer's office about current terms.",
          ],
        },
        { p: ["Other ways to stop the next one:"] },
        {
          ul: [
            ["Install a backwater valve on the main sewer line"],
            ["Have the line camera-checked for roots and cracks"],
            ['Never flush wipes, even "flushable" ones'],
            ["Keep grease out of the kitchen drain"],
            ["Use a floor drain plug or check valve made for basement drains"],
          ],
        },
      ],
    },
    {
      h2: "Warning Signs Before a Backup",
      blocks: [
        {
          ul: [
            ["Gurgling in drains or toilets when other fixtures run"],
            ["Slow drains in more than one fixture"],
            ["Water rising in the floor drain when the washer empties"],
            ["Sewer smell near the floor drain"],
            ["Wet or sunken spots in the yard over the sewer line"],
          ],
        },
        {
          p: [
            "A sewer smell with no backup often means the drain trap dried out. Pour a gallon of water into the floor drain every few weeks.",
          ],
        },
      ],
    },
    {
      h2: "Toilet Overflows Upstairs",
      blocks: [
        {
          p: [
            "An overflowing toilet soaks the bathroom floor and can run into the ceiling below. Because it came from the bowl, it's treated as contaminated. We open and dry the ceiling, replace soaked underlayment if needed and disinfect before repairs.",
          ],
        },
      ],
    },
    {
      h2: "Sewage Backup Questions",
      faq: [
        {
          q: "Is sewage in the basement dangerous?",
          a: "Yes. It carries bacteria and viruses. Keep everyone out of the water and leave cleanup to a crew with protective gear.",
        },
        {
          q: "Why is water coming up my basement floor drain?",
          a: "The sewer line downstream is full or blocked, so water flows backward to the lowest opening in the house. Treat it as sewage even if it looks clear.",
        },
        {
          q: "Can carpet be saved after a sewage backup?",
          a: "No. Carpet and pad touched by sewage are removed and thrown out.",
        },
        {
          q: "Who pays when the city sewer backs up into my house?",
          a: "Usually your own homeowners policy, through a water backup endorsement. Most basement backups in Elyria trace to the private line, which is the owner's responsibility.",
        },
        {
          q: "How long does sewage cleanup take?",
          a: "Removal and disinfection usually take a day. Drying takes another 3 to 5 days.",
        },
      ],
    },
    {
      h2: "Call Now for Sewage Cleanup",
      closing: true,
      blocks: [
        {
          p: [
            "Sewage left in a basement spreads into walls and floors and the smell gets worse. Call (440) 291-9431, day or night.",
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
      "@id": "https://www.waterdamagerestorationelyria.site/sewage-backup-cleanup#service",
      "name": "Sewage Backup Cleanup in Elyria, OH",
      "serviceType": "Sewage backup cleanup",
      "description": "Category 3 sewage and floor drain backup cleanup: extraction, removal of contaminated materials, disinfection, drying and odor control.",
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
      "url": "https://www.waterdamagerestorationelyria.site/sewage-backup-cleanup"
    },
    {
      "@type": "WebPage",
      "@id": "https://www.waterdamagerestorationelyria.site/sewage-backup-cleanup#webpage",
      "url": "https://www.waterdamagerestorationelyria.site/sewage-backup-cleanup",
      "name": "Sewage Backup Cleanup Elyria, OH | 24/7 Emergency Crew",
      "about": {
        "@id": "https://www.waterdamagerestorationelyria.site/sewage-backup-cleanup#service"
      },
      "breadcrumb": {
        "@id": "https://www.waterdamagerestorationelyria.site/sewage-backup-cleanup#breadcrumb"
      }
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.waterdamagerestorationelyria.site/sewage-backup-cleanup#breadcrumb",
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
          "name": "Sewage Backup Cleanup",
          "item": "https://www.waterdamagerestorationelyria.site/sewage-backup-cleanup"
        }
      ]
    }
  ]
},
};
