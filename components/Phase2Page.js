import { PHONE, PHONE_TEL } from "../lib/site";
import {
  srcsetFor,
  heroSizesFor,
  heroDimsFor,
  bodyDimsFor,
  BODY_SIZES,
} from "../lib/imageVariants";

// Phase 2 page renderer (owner-supplied optimized copy, 2026-12-13).
// Follows the homepage Phase 2 pattern (lib/homepage-phase2.js + app/page.js):
// - hero: image, H1, intro, call button carrying ONLY the phone number
// - trust band on service pages (doc "Trust strip:" items verbatim)
// - breadcrumb renders the doc's exact breadcrumb text ("Home / ...")
// - sections in doc order; FAQ section as open <details>; closing H2 as
//   the final-CTA band with the call button
// - schema: ONLY the doc's one JSON-LD block (no SiteSchema, no old
//   LocalBusiness/FAQPage/HowTo blocks) — scoped to Phase 2 pages only;
//   pages still on LinkedPage keep their existing schema untouched.
// - bracket annotations are the only body links; phone numbers inside
//   body copy render as tel: links with surrounding words plain.

function PhoneLinked({ text }) {
  const parts = text.split(PHONE);
  if (parts.length === 1) return <>{text}</>;
  return (
    <>
      {parts.map((part, i) => (
        <span key={i}>
          {part}
          {i < parts.length - 1 ? <a href={PHONE_TEL}>{PHONE}</a> : null}
        </span>
      ))}
    </>
  );
}

function Segments({ parts }) {
  return (
    <>
      {parts.map((part, i) =>
        typeof part === "string" ? (
          <PhoneLinked key={i} text={part} />
        ) : (
          <a key={i} href={part.href}>
            {part.link}
          </a>
        )
      )}
    </>
  );
}

function Blocks({ blocks }) {
  return (
    <>
      {blocks.map((b, i) => {
        if (b.p) {
          return (
            <p key={i}>
              <Segments parts={b.p} />
            </p>
          );
        }
        if (b.h3) {
          return <h3 key={i}>{b.h3}</h3>;
        }
        if (b.ul) {
          return (
            <ul className="check-list" key={i}>
              {b.ul.map((item, j) =>
                Array.isArray(item) ? (
                  <li key={j}>
                    <Segments parts={item} />
                  </li>
                ) : (
                  <li key={j}>
                    <strong>{item.label}:</strong>{" "}
                    <Segments parts={item.parts} />
                  </li>
                )
              )}
            </ul>
          );
        }
        return null;
      })}
    </>
  );
}

// Contact form fields kept exactly as-is from components/LinkedPage.js
// (doc: fields Name, Phone, Address, Describe the water damage,
// Submit — "(same as now)"). Round D owner addition (2026-12-13):
// submissions go to the owner's inbox via FormSubmit, same pattern as
// his other sites. Visible fields/labels unchanged; hidden fields only.
function ContactForm() {
  return (
    <form
      className="contact-form"
      id="contact-form"
      action="https://formsubmit.co/noorullahchhachher3@gmail.com"
      method="POST"
    >
      <input type="hidden" name="_subject" value="New Elyria Water Damage Website Lead" />
      <input type="hidden" name="_template" value="table" />
      <input type="hidden" name="_captcha" value="false" />
      <div className="field">
        <label htmlFor="contact-name">Name</label>
        <input id="contact-name" name="name" type="text" autoComplete="name" required />
      </div>
      <div className="field">
        <label htmlFor="contact-phone">Phone</label>
        <input id="contact-phone" name="phone" type="tel" autoComplete="tel" required />
      </div>
      <div className="field">
        <label htmlFor="contact-address">Address</label>
        <input id="contact-address" name="address" type="text" autoComplete="street-address" required />
      </div>
      <div className="field">
        <label htmlFor="contact-damage">Describe the Water Damage</label>
        <textarea id="contact-damage" name="describe-the-water-damage" required />
      </div>
      <button type="submit" className="btn btn-call">Submit</button>
    </form>
  );
}

function CallButton() {
  return (
    <div className="hero-cta">
      <a className="btn btn-call" href={PHONE_TEL}>
        {PHONE}
      </a>
    </div>
  );
}

export default function Phase2Page({ page }) {
  const heroDims =
    heroDimsFor(page.hero.image) ||
    bodyDimsFor(page.hero.image) || { width: 1600, height: 900 };
  const crumbRest = page.breadcrumb.replace(/^Home\s*\/\s*/, "");
  const bodySections = page.sections.filter((s) => !s.closing);
  const closingSection = page.sections.find((s) => s.closing);

  return (
    <>
      {/* Phase 2 schema: the single supplied JSON-LD block only. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(page.schema) }}
      />

      <section className="hero hero-inner-page">
        <div className="hero-media">
          <img
            src={page.hero.image}
            alt={page.hero.alt}
            width={heroDims.width}
            height={heroDims.height}
            fetchPriority="high"
            srcSet={srcsetFor(page.hero.image)}
            sizes={heroSizesFor(page.hero.image)}
          />
        </div>
        <div className="hero-inner">
          <h1>{page.h1}</h1>
          <p className="hero-intro">
            <PhoneLinked text={page.intro} />
          </p>
          <CallButton />
        </div>
      </section>

      {page.trust ? (
        <div className="trust-band">
          <div className="wrap">
            {page.trust.map((item) => (
              <div className="trust-item" key={item}>
                <span className="trust-check" aria-hidden="true">
                  ✓
                </span>
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      ) : null}

      <div className="wrap">
        <p className="breadcrumb">
          <a href="/">Home</a> / {crumbRest}
        </p>
      </div>

      {bodySections.map((section, si) => {
        if (section.faq) {
          return (
            <section className="section section-alt" id="faq" key={si}>
              <div className="wrap">
                <div className="section-head">
                  <h2>{section.h2}</h2>
                </div>
                <div className="faq-list">
                  {section.faq.map((f) => (
                    <details className="faq-item" key={f.q} open>
                      <summary>
                        <h3>{f.q}</h3>
                      </summary>
                      <div className="faq-answer">
                        <p>
                          <PhoneLinked text={f.a} />
                        </p>
                      </div>
                    </details>
                  ))}
                </div>
              </div>
            </section>
          );
        }
        const alt = si % 2 === 1;
        if (section.image) {
          const dims =
            bodyDimsFor(section.image.src) ||
            heroDimsFor(section.image.src) || { width: 1200, height: 800 };
          return (
            <section className={alt ? "section section-alt" : "section"} key={si}>
              <div className="wrap prose">
                <div
                  className={
                    "media-block" +
                    (alt ? " flip" : "") +
                    (section.image.sticky ? " sticky" : "")
                  }
                >
                  <div className="media-img-wrap">
                    <img
                      className="media-img"
                      src={section.image.src}
                      alt={section.image.alt}
                      width={dims.width}
                      height={dims.height}
                      loading="lazy"
                      srcSet={srcsetFor(section.image.src)}
                      sizes={BODY_SIZES}
                    />
                  </div>
                  <div className="media-text">
                    <h2>{section.h2}</h2>
                    <Blocks blocks={section.blocks} />
                  </div>
                </div>
              </div>
            </section>
          );
        }
        return (
          <section className={alt ? "section section-alt" : "section"} key={si}>
            <div className="wrap prose">
              <h2>{section.h2}</h2>
              <Blocks blocks={section.blocks} />
              {section.form ? (
                <>
                  <ContactForm />
                  {section.formNote ? (
                    <p>
                      <PhoneLinked text={section.formNote} />
                    </p>
                  ) : null}
                </>
              ) : null}
            </div>
          </section>
        );
      })}

      {closingSection ? (
        <section className="section final-cta">
          <div className="wrap">
            <h2>{closingSection.h2}</h2>
            <Blocks blocks={closingSection.blocks} />
            <CallButton />
          </div>
        </section>
      ) : null}
    </>
  );
}
