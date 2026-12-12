// Phase 2 contact copy (owner-supplied optimized copy,
// 2026-12-13). Visible strings are verbatim from
// phase2/optimized-copy-extracted.md, section "12. About and
// Contact pages" (Contact page). Owner note (Kya badla), the
// form-fields instruction line, the image-alt instruction line
// and bracket URL annotations are not visible copy; the quoted
// line under the form renders verbatim. Schema is the doc's one
// JSON-LD block (ContactPage), extracted programmatically
// (qa/phase2-gen-roundc.py).
// No trust strip, no FAQ, no doc breadcrumb text — breadcrumb
// keeps the pre-existing "Home / <H1>" behavior. Hero image kept
// per doc ("purani image theek hai"), pixel-verified: technician
// extracting standing water from a living room floor, matching
// doc alt. The existing contact form is kept exactly as-is
// (method POST to the same URL, no handler) under
// "Send a Message", per doc "(same as now)".

export const CONTACT_PAGE = {
  slug: "contact",
  kind: "contact",
  title: "Contact Us | Water Damage Help Elyria, OH | (440) 291-9431",
  description: "Water damage in Elyria? Call (440) 291-9431. A person answers 24/7, including nights, weekends and holidays.",
  h1: "Contact Our Elyria Water Damage Crew",
  intro: "If water is in your home right now, call. A person answers 24/7 and a crew is sent right after your call.",
  breadcrumb: "Home / Contact Our Elyria Water Damage Crew",
  hero: {
    image: "/images/hero-contact.webp",
    alt: "Technician extracting standing water from a living room floor"
  },
  sections: [
    {
      h2: "How To Reach a Water Damage Crew in Elyria Right Now",
      blocks: [
        {
          p: [
            "Call (440) 291-9431. The line is answered 24 hours a day, including weekends and holidays."
          ]
        }
      ]
    },
    {
      h2: "What To Tell Us on the Call",
      blocks: [
        {
          ul: [
            [
              "Your address and the best number to reach you"
            ],
            [
              "Where the water is coming from, if you know"
            ],
            [
              "Whether it looks clean, gray or like sewage"
            ],
            [
              "Which rooms and floors are wet"
            ],
            [
              "Whether water is still running"
            ],
            [
              "Whether you plan to file an insurance claim"
            ]
          ]
        },
        {
          p: [
            "If water is still running, shut the main valve first. See ",
            {
              link: "what to do in the first hour",
              href: "/emergency-water-extraction"
            }
          ]
        }
      ]
    },
    {
      h2: "Send a Message",
      blocks: [
        {
          p: [
            "For questions that aren't urgent, leave your details and we'll call you back."
          ]
        }
      ],
      form: true,
      formNote: "Water in your home right now? Don't wait for a reply. Call (440) 291-9431."
    },
    {
      h2: "Service Area and Hours",
      blocks: [
        {
          ul: [
            {
              label: "Area",
              parts: [
                "Elyria and ZIP 44035, plus nearby Lorain County communities"
              ]
            },
            {
              label: "Phone",
              parts: [
                "(440) 291-9431"
              ]
            },
            {
              label: "Hours",
              parts: [
                "24/7, every day of the year"
              ]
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
        "@type": "ContactPage",
        "@id": "https://www.waterdamagerestorationelyria.site/contact#webpage",
        url: "https://www.waterdamagerestorationelyria.site/contact",
        name: "Contact Us | Water Damage Help Elyria, OH | (440) 291-9431",
        about: {
          "@type": "Organization",
          "@id": "https://www.waterdamagerestorationelyria.site/#org",
          name: "Water Damage Restoration Elyria",
          telephone: "+1-440-291-9431",
          url: "https://www.waterdamagerestorationelyria.site",
          contactPoint: {
            "@type": "ContactPoint",
            telephone: "+1-440-291-9431",
            contactType: "emergency service",
            areaServed: "US-OH",
            availableLanguage: "English",
            hoursAvailable: {
              "@type": "OpeningHoursSpecification",
              dayOfWeek: [
                "Monday",
                "Tuesday",
                "Wednesday",
                "Thursday",
                "Friday",
                "Saturday",
                "Sunday"
              ],
              opens: "00:00",
              closes: "23:59"
            }
          }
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
              name: "Contact",
              item: "https://www.waterdamagerestorationelyria.site/contact"
            }
          ]
        }
      }
    ]
  },
};
