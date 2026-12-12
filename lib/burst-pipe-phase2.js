// Phase 2 burst pipe and leak copy (owner-supplied optimized copy,
// 2026-12-13). Visible strings are verbatim from
// phase2/optimized-copy-extracted.md, section "5. Burst pipe and leak
// page". Owner notes (Target queries, Merge), the image-alt
// instruction line and bracket URL annotations are not visible copy.
// Schema is the doc's one JSON-LD block, extracted programmatically
// (qa/phase2-extract-schema.py).
// Images verified by viewed pixels 2026-12-13: hero kept (split
// copper pipe gushing water in a basement; doc alt says "inside an
// opened wall after freezing" — pipe is exposed at the basement
// ceiling, no opened wall or frost in frame; the opened-wall photo
// on this page is only 588px, too small for the hero slot). Body
// image from the merged appliance leak page (open dishwasher
// leaking onto a kitchen floor, swollen cabinet bases; doc alt
// mentions air movers, none in frame). Second body image is the
// page's existing air-mover-at-opened-wall photo.

export const BURST_PIPE_PAGE = {
  slug: "burst-pipe-water-damage",
  kind: "service",
  title: "Burst Pipe & Leak Water Damage Elyria, OH | 24/7 Help",
  description:
    "Burst pipe, water heater or washer leak in Elyria? We help you stop the water, then dry walls, floors and ceilings 24/7. Call (440) 291-9431.",
  h1: "Burst Pipe and Leak Water Damage Cleanup in Elyria, OH",
  intro:
    "A burst pipe can put hundreds of gallons into your walls, ceilings and floors in an hour. Call (440) 291-9431 any time. We help you shut off the water, pull it out and dry the hidden spots before they turn into mold and rot.",
  breadcrumb: "Home / Burst Pipe and Leak Water Damage",
  hero: {
    image: "/images/hero-burst-pipe-water-damage.webp",
    alt: "Split copper pipe inside an opened wall after freezing",
  },
  trust: [
    "Help finding your shut-off on the phone",
    "Thermal camera finds hidden water",
    "Small holes, not big tear-outs, where possible",
    "Moisture logs for your adjuster",
  ],
  sections: [
    {
      h2: "Pipe Burst in Your Elyria Home? Do This First",
      blocks: [
        {
          p: [
            "Shut off the main water valve, turn off power to wet rooms if you can do it safely, open a faucet on the lowest floor to drain the lines, and call a water damage crew.",
          ],
        },
        {
          p: [
            "The main valve is usually in the basement where the water line comes through the front wall, next to the meter. Turn the handle clockwise until it stops. If you can't find it or it won't turn, call us at (440) 291-9431 and we'll talk you through it. Your water utility can also shut it off at the curb.",
          ],
        },
      ],
    },
    {
      h2: "Why Pipes Freeze and Burst Here",
      blocks: [
        {
          p: [
            "Last winter showed the risk. December and January ran 5 to 7.5 degrees colder than normal across Northeast Ohio, and Lake Erie froze over completely in late January (National Weather Service Cleveland, winter 2025-26 summary).",
          ],
        },
        { p: ["Pipes freeze where cold air reaches them:"] },
        {
          ul: [
            ["Supply lines in outside walls, especially kitchens and bathrooms"],
            ["Pipes in unheated garages, crawl spaces and attics"],
            ["Outdoor faucets that weren't shut off and drained"],
            ["Lines near basement windows and the rim joist"],
            ["Homes where the heat was turned down or the furnace quit"],
          ],
        },
        {
          p: [
            "Ice builds pressure inside the pipe, and the pipe often splits away from the frozen spot. The leak usually starts when it thaws, which is why burst pipe calls jump on the first warm afternoon after a cold snap.",
          ],
        },
      ],
    },
    {
      h2: "Where the Water Hides",
      blocks: [
        {
          p: [
            "The water on the floor is only part of it. A burst pipe in a wall or ceiling can soak:",
          ],
        },
        {
          ul: [
            ["Wall cavities and insulation"],
            ["The ceiling under a bathroom or kitchen"],
            ["Subfloor under tile, hardwood or vinyl"],
            ["Cabinet bases and toe kicks"],
            ["The basement right below"],
          ],
        },
        {
          p: [
            "If water came through the ceiling, see ",
            {
              link: "ice dam and ceiling leak repair",
              href: "/ice-dam-roof-leak-water-damage",
            },
          ],
        },
      ],
    },
    {
      h2: "How We Clean Up After a Burst Pipe",
      image: {
        src: "/images/body-burst-pipe-water-damage-sticky-1.webp",
        alt: "A worker aiming an air mover at an opened wall with a split copper pipe dripping into a bucket",
        sticky: true,
      },
      blocks: [
        {
          ul: [
            ["Confirm the water is off and the area is safe."],
            ["Extract standing water from floors, carpet and the basement."],
            [
              "Trace moisture inside walls, ceilings and floors with meters and a thermal camera.",
            ],
            [
              "Open only what's needed: small holes or a low cut to let trapped water out and air in.",
            ],
            [
              "Remove soaked insulation, pad or ceiling material that can't be dried.",
            ],
            ["Set dehumidifiers, air movers and in-wall drying where needed."],
            ["Take readings every day until everything is dry."],
            ["Hand off to repairs once the plumber has fixed the line."],
          ],
        },
        {
          p: [
            "How the drying works: ",
            {
              link: "water mitigation and structural drying",
              href: "/water-mitigation",
            },
          ],
        },
        {
          p: ["Water still spreading? Call (440) 291-9431. We answer 24/7."],
        },
      ],
    },
    {
      h2: "Water Heater Leaks",
      blocks: [
        {
          p: [
            "A tank that fails can empty 40 to 80 gallons onto the basement floor, and it keeps refilling until you shut the cold water valve.",
          ],
        },
        {
          ul: [
            {
              label: "Water",
              parts: [
                "close the cold water valve on the pipe going into the top of the tank",
              ],
            },
            {
              label: "Gas tank",
              parts: [
                "turn the gas knob to OFF or PILOT; if you smell gas, leave and call the gas company from outside",
              ],
            },
            {
              label: "Electric tank",
              parts: ["switch off its double breaker"],
            },
            {
              label: "Still running",
              parts: ["shut the main house valve"],
            },
          ],
        },
        {
          p: [
            "Most tanks fail from age, around 10 to 12 years. Warning signs are rusty hot water, rumbling sounds, rust on the tank and small puddles at the base. A drain pan with a leak sensor or an automatic shut-off valve catches the next one early.",
          ],
        },
      ],
    },
    {
      h2: "Washing Machine, Dishwasher and Fridge Leaks",
      image: {
        src: "/images/body-appliance-leak-water-damage-2.webp",
        alt: "Air movers drying a kitchen floor after a dishwasher leak",
      },
      blocks: [
        {
          p: [
            "Appliance leaks are slow and hidden, so the damage is often bigger than the puddle.",
          ],
        },
        {
          ul: [
            {
              label: "Washer hose",
              parts: [
                "a burst hose can run several gallons a minute. Close both valves behind the washer, then unplug it if you can do so from a dry spot.",
              ],
            },
            {
              label: "Dishwasher",
              parts: [
                "water spreads under the cabinets and into the subfloor and the basement ceiling below.",
              ],
            },
            {
              label: "Fridge ice maker line",
              parts: [
                "a pinhole leak can soak the floor for weeks. Look for cupped flooring near the fridge.",
              ],
            },
            {
              label: "Under-sink and toilet supply lines",
              parts: [
                "rubber lines fail with age. Braided steel lines last longer.",
              ],
            },
          ],
        },
        {
          p: [
            "We check under cabinets, behind the appliance and the ceiling below so nothing stays wet.",
          ],
        },
      ],
    },
    {
      h2: "Pipe Burst in an Empty House",
      blocks: [
        {
          p: [
            "In an empty house, water can run for days before anyone notices. By then ceilings may have fallen, floors buckled and mold started. We help families with inherited homes, owners who winter out of state, landlords between tenants and agents with listed homes.",
          ],
        },
        {
          p: [
            "When a house has been empty for weeks, we confirm the water and power are safe, check ceilings before entering rooms, pump out every level, remove what collapsed or soaked, set up containment for mold and dry the structure.",
          ],
        },
        {
          p: [
            "Insurance often limits coverage when a home was left unheated or vacant for a set number of days. Read your policy's vacancy section and call your agent before winter.",
          ],
        },
      ],
    },
    {
      h2: "Keep Pipes From Bursting Again",
      blocks: [
        {
          ul: [
            [
              "Keep the heat at 55°F or higher, day and night, even when you travel",
            ],
            [
              "Open cabinet doors under sinks on outside walls in a cold snap",
            ],
            ["Let a faucet drip on the coldest nights"],
            ["Shut off and drain outdoor faucets each fall"],
            [
              "Insulate pipes in crawl spaces, garages and near the rim joist",
            ],
            [
              "For an empty house, shut off the main valve or have the plumbing winterized",
            ],
          ],
        },
        {
          p: [
            "Full winter guide: ",
            {
              link: "how to prevent frozen pipes",
              href: "/blog/prevent-frozen-pipes-elyria",
            },
          ],
        },
      ],
    },
    {
      h2: "Does Insurance Cover a Burst Pipe?",
      blocks: [
        {
          p: [
            "Most Ohio homeowners policies cover sudden water damage from a burst pipe, a failed water heater or a broken washer hose. Coverage can be limited if the house was left unheated or empty, or if the leak was slow and went on for months. Take photos right away, keep heating records and call your insurer early. We give you photos, moisture logs and a written scope for your adjuster.",
          ],
        },
      ],
    },
    {
      h2: "Burst Pipe and Leak Questions",
      faq: [
        {
          q: "What do I do first when a pipe bursts?",
          a: "Shut off the main water valve, turn off power to wet rooms if it's safe, and call a water damage crew. Then call a plumber to fix the pipe.",
        },
        {
          q: "Should I call a plumber or a water damage company?",
          a: "Both. The plumber fixes the pipe. A water damage crew removes the water and dries the walls and floors so mold doesn't start.",
        },
        {
          q: "Why did my pipe burst when it warmed up?",
          a: "The pipe split while frozen, but the ice held the water in. When it thawed, the water started flowing through the crack.",
        },
        {
          q: "How long do walls take to dry after a burst pipe?",
          a: "Usually 3 to 5 days with commercial dryers and daily readings.",
        },
        {
          q: "Can a leaking water heater flood the whole basement?",
          a: "Yes. A failed tank keeps refilling until the cold water valve is closed, so shut it off first.",
        },
      ],
    },
    {
      h2: "Call Now To Stop the Damage",
      closing: true,
      blocks: [
        {
          p: [
            "Water from a burst pipe keeps moving into walls and floors after it's shut off. Call (440) 291-9431, day or night.",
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
        "@id": "https://www.waterdamagerestorationelyria.site/burst-pipe-water-damage#service",
        "name": "Burst Pipe and Leak Water Damage Cleanup in Elyria, OH",
        "serviceType": "Burst pipe water damage cleanup",
        "description": "Water removal and drying after burst or frozen pipes, water heater failures, appliance leaks and leaks in vacant homes.",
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
        "url": "https://www.waterdamagerestorationelyria.site/burst-pipe-water-damage"
      },
      {
        "@type": "WebPage",
        "@id": "https://www.waterdamagerestorationelyria.site/burst-pipe-water-damage#webpage",
        "url": "https://www.waterdamagerestorationelyria.site/burst-pipe-water-damage",
        "name": "Burst Pipe & Leak Water Damage Elyria, OH | 24/7 Help",
        "about": {
          "@id": "https://www.waterdamagerestorationelyria.site/burst-pipe-water-damage#service"
        },
        "breadcrumb": {
          "@id": "https://www.waterdamagerestorationelyria.site/burst-pipe-water-damage#breadcrumb"
        }
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://www.waterdamagerestorationelyria.site/burst-pipe-water-damage#breadcrumb",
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
            "name": "Burst Pipe and Leak Water Damage",
            "item": "https://www.waterdamagerestorationelyria.site/burst-pipe-water-damage"
          }
        ]
      }
    ]
  },
};
