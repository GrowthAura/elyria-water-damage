// Phase 2 category 1, 2 and 3 water blog copy (owner-supplied
// optimized copy, 2026-12-13). Visible strings are verbatim from
// phase2/optimized-copy-extracted.md, section "4B. Category 1, 2 and
// 3 water blog (naya copy)". Owner notes (Target queries, Kya badla),
// the image-alt instruction line and bracket URL annotations are not
// visible copy. Schema is the doc's one JSON-LD block, extracted
// programmatically (qa/phase2-extract-schema.py); dateModified set to
// 2026-12-13 per the doc's paste instruction.
// Images verified by viewed pixels 2026-12-13: old hero (flooded
// living room, no technician) mismatched the doc alt; replaced with
// the site's existing technician-in-protective-gear basement sewage
// photo, unused by any surviving page. Body contaminated-water photo
// kept.

export const CATEGORY_WATER_PAGE = {
  slug: "blog/category-1-2-3-water-damage",
  kind: "blog",
  title: "Category 3 Water Damage: Categories 1, 2 and 3 Explained",
  description:
    "What is Category 3 water damage? Category 1, 2 and 3 water explained with IICRC S500 examples, and what each means for cleanup. Call (440) 291-9431.",
  h1: "Category 1, 2 and 3 Water Damage, Explained",
  intro:
    "Water damage is sorted into three categories by how contaminated the water is. Category 1 is clean water, Category 2 has significant contamination, and Category 3 is grossly contaminated water like sewage and river flood water. The category decides what can be dried in place and what has to be thrown out. Water in your home right now? Call (440) 291-9431.",
  breadcrumb: "Home / Category 1, 2 and 3 Water Damage",
  hero: {
    image: "/images/body-sewage-backup-cleanup-1.webp",
    alt: "Restoration technician in protective gear cleaning Category 3 sewage water from a basement floor",
  },
  trust: null,
  sections: [
    {
      h2: "What Is Category 3 Water Damage?",
      image: {
        src: "/images/body-blog-category-1-2-3-water-damage-1.webp",
        alt: "Dark contaminated flood water with debris and a soaked cardboard box on a basement floor",
      },
      blocks: [
        {
          p: [
            'Category 3 water damage is damage from grossly contaminated water, such as sewage or flood water from a river. The IICRC S500 standard says Category 3 water "can contain pathogenic, toxigenic or other harmful agents." It\'s often called black water.',
          ],
        },
        { p: ["S500 examples of Category 3 water:"] },
        {
          ul: [
            ["Sewage"],
            ["Toilet backflow that comes from beyond the toilet trap"],
            ["Rising water from rivers or streams, and ground surface water"],
            ["Wind-driven rain from storms and other weather events"],
          ],
        },
        { p: ["What it means for the cleanup:"] },
        {
          ul: [
            ["The crew wears protective gear and seals off the area"],
            ["Soaked carpet, pad, drywall and insulation are usually removed"],
            ["Every surface that stays is cleaned and disinfected before drying"],
            [
              "Children, older adults and anyone with health problems should stay away from the area",
            ],
          ],
        },
        {
          p: [
            "More on this: ",
            { link: "sewage backup cleanup", href: "/sewage-backup-cleanup" },
          ],
        },
      ],
    },
    {
      h2: "What Is a Cat 3 Water Loss?",
      blocks: [
        {
          p: [
            "A Cat 3 water loss is the term restoration companies and insurance adjusters use for a job or claim involving Category 3 water. It tells everyone the job needs removal of soaked materials and full disinfection, not just drying.",
          ],
        },
      ],
    },
    {
      h2: "What Is Category 2 Water?",
      blocks: [
        {
          p: [
            "Category 2 water, also called gray water, has significant contamination and can make people sick if they touch or swallow it. S500 examples:",
          ],
        },
        {
          ul: [
            ["Water from a washing machine or dishwasher"],
            ["A toilet overflow with urine but no feces"],
            ["Seepage through basement walls from water pressure in the ground"],
            ["A broken aquarium or punctured water bed"],
          ],
        },
        {
          p: [
            "Carpet pad soaked with Category 2 water is usually replaced. Carpet, walls and floors can often be cleaned, sanitized and dried.",
          ],
        },
      ],
    },
    {
      h2: "What Is Category 1 Water?",
      blocks: [
        {
          p: [
            "Category 1 water, or clean water, comes from a clean source and isn't a health risk on contact. S500 examples:",
          ],
        },
        {
          ul: [
            ["A broken water supply line"],
            ["A sink or tub overflow with nothing added"],
            ["A failed appliance supply line"],
            ["Melting ice or snow, and falling rain"],
            ["A broken toilet tank, or a toilet bowl with no contaminants"],
          ],
        },
        {
          p: [
            "Caught fast, Category 1 water damage can often be dried in place without tearing much out.",
          ],
        },
      ],
    },
    {
      h2: "Clean Water Doesn't Stay Clean",
      blocks: [
        {
          p: [
            "The category can change during the job. The S500 says time and temperature change water quality, and clean water picks up dirt once it runs across floors, through walls and into soil. A bad smell is often the first sign. A burst pipe that floods a basement and sits for days can turn into a Category 2 or 3 job, which is why fast drying matters. How drying works: ",
            { link: "water mitigation", href: "/water-mitigation" },
          ],
        },
        {
          p: [
            "Not sure which category you have? Call (440) 291-9431. We check the source and the water on site and tell you what has to go.",
          ],
        },
      ],
    },
    {
      h2: "Category vs Class",
      blocks: [
        {
          p: [
            "Category is how dirty the water is. Class is how much water there is and how hard it will be to dry, from Class 1 (a small area that soaked up little water) to Class 4 (dense materials like hardwood, plaster and concrete that need special drying). Every job gets both.",
          ],
        },
      ],
    },
    {
      h2: "Which Category Is the Water in My Basement?",
      blocks: [
        { p: ["It depends on where it came from:"] },
        {
          ul: [
            {
              label: "Burst supply pipe or water heater",
              parts: ["Category 1 at the start"],
            },
            {
              label: "Washing machine overflow or seepage through the walls",
              parts: ["Category 2"],
            },
            { label: "Floor drain or sewer backup", parts: ["Category 3"] },
            { label: "River or surface flood water", parts: ["Category 3"] },
          ],
        },
      ],
    },
    {
      h2: "Does the Category Change Insurance Coverage?",
      blocks: [
        {
          p: [
            "Insurers look mostly at the cause, not the category. A burst pipe is usually covered by homeowners insurance. A sewer or drain backup needs a water backup endorsement. Outside flood water needs a flood policy. Your policy decides. Claim help: ",
            {
              link: "water damage insurance claim help",
              href: "/water-damage-insurance-claim-help",
            },
          ],
        },
      ],
    },
    {
      h2: "Water Damage Category Questions",
      faq: [
        {
          q: "What is Category 3 water damage?",
          a: "Damage from grossly contaminated water, like sewage, toilet backflow from beyond the trap, or river and surface flood water. It needs protective gear, removal of soaked materials and full disinfection.",
        },
        {
          q: "What are examples of Category 2 water?",
          a: "Water from a washing machine or dishwasher, a toilet overflow with urine but no feces, seepage through basement walls, and a broken aquarium.",
        },
        {
          q: "Is Category 1 water damage serious?",
          a: "It's the easiest to clean, but it still soaks drywall, wood and carpet, and mold can start in 24 to 48 hours. Left too long, it can become Category 2 or 3.",
        },
        {
          q: "Can carpet be saved after Category 3 water?",
          a: "Usually not. Carpet and pad soaked with sewage or flood water are normally removed and thrown out.",
        },
        {
          q: "What is the IICRC S500?",
          a: "The IICRC S500 is the industry standard for water damage restoration. Restoration crews and many insurers use its categories to decide how a job is done.",
        },
      ],
    },
    {
      h2: "Water Damage in Your Home? Call Now",
      closing: true,
      blocks: [
        {
          p: [
            "Whatever the category, the first hours matter most. Call (440) 291-9431 for water damage help in Elyria, day or night.",
          ],
        },
      ],
    },
  ],
  schema: {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BlogPosting",
      "@id": "https://www.waterdamagerestorationelyria.site/blog/category-1-2-3-water-damage#article",
      "headline": "Category 1, 2 and 3 Water Damage, Explained",
      "description": "What Category 1, 2 and 3 water damage mean under the IICRC S500 standard, with examples and what each means for cleanup.",
      "dateModified": "2026-12-13",
      "mainEntityOfPage": "https://www.waterdamagerestorationelyria.site/blog/category-1-2-3-water-damage",
      "author": {
        "@id": "https://www.waterdamagerestorationelyria.site/#org"
      },
      "publisher": {
        "@type": "Organization",
        "@id": "https://www.waterdamagerestorationelyria.site/#org",
        "name": "Water Damage Restoration Elyria",
        "telephone": "+1-440-291-9431",
        "url": "https://www.waterdamagerestorationelyria.site"
      },
      "about": "Water damage categories"
    },
    {
      "@type": "BreadcrumbList",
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
          "name": "Category 1, 2 and 3 Water Damage",
          "item": "https://www.waterdamagerestorationelyria.site/blog/category-1-2-3-water-damage"
        }
      ]
    }
  ]
},
};
