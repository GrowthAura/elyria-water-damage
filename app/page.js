import { PHONE, PHONE_TEL, SITE_URL } from "../lib/site";
import {
  HOME_META,
  HOME_HERO,
  HOME_TRUST,
  HOME_CALL_FIRST,
  HOME_SERVICES,
  HOME_SERVICES_CLOSING,
  HOME_WHY_COMMON,
  HOME_AFTER_CALL,
  HOME_WATER_TYPES,
  HOME_JOB_SIZE,
  HOME_SIGNS,
  HOME_AREAS,
  HOME_FAQ,
  HOME_FINAL_CTA,
  HOME_SCHEMA,
} from "../lib/homepage-phase2";
import { srcsetFor, heroSizesFor, cardSrcsetFor, CARD_SIZES } from "../lib/imageVariants";

export const metadata = {
  title: HOME_META.title,
  description: HOME_META.description,
  robots: { index: true, follow: true },
  alternates: { canonical: SITE_URL + "/" },
  openGraph: {
    title: HOME_META.title,
    description: HOME_META.description,
    url: SITE_URL + "/",
    type: "website",
    images: [
      {
        url: SITE_URL + HOME_HERO.image,
        width: 1200,
        height: 800,
        alt: HOME_HERO.imageAlt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: HOME_META.title,
    description: HOME_META.description,
    images: [SITE_URL + HOME_HERO.image],
  },
};

function CallButton() {
  return (
    <div className="hero-cta">
      <a className="btn btn-call" href={PHONE_TEL}>{PHONE}</a>
    </div>
  );
}

export default function HomePage() {
  return (
    <>
      {/* Phase 2 homepage schema: the single supplied JSON-LD block only.
          SiteSchema and the old FAQ/Breadcrumb/HowTo/WebPage blocks are
          intentionally not rendered here; other pages are unchanged. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(HOME_SCHEMA) }}
      />

      <section className="hero hero-home">
        <div className="hero-media">
          <img
            src={HOME_HERO.image}
            alt={HOME_HERO.imageAlt}
            width="1200"
            height="800"
            fetchPriority="high"
            srcSet={srcsetFor(HOME_HERO.image)}
            sizes={heroSizesFor(HOME_HERO.image)}
          />
        </div>
        <div className="hero-inner">
          <h1>{HOME_HERO.h1}</h1>
          <p className="hero-intro">{HOME_HERO.intro}</p>
          <CallButton />
        </div>
        {/* CC BY 4.0 attribution for the hero photo (not doc copy). */}
        <p className="hero-credit">
          Photo:{" "}
          <a href="https://idrycolumbus.com/free-restoration-photos/">iDry Columbus</a>
          {" · "}
          <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>
        </p>
      </section>

      <div className="trust-band">
        <div className="wrap">
          {HOME_TRUST.map((item) => (
            <div className="trust-item" key={item}>
              <span className="trust-check" aria-hidden="true">✓</span>
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>

      <section className="section">
        <div className="wrap prose">
          <h2>{HOME_CALL_FIRST.h2}</h2>
          <p>{HOME_CALL_FIRST.intro}</p>
          <p>{HOME_CALL_FIRST.lead}</p>
          <ul className="check-list">
            {HOME_CALL_FIRST.bullets.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p>{HOME_CALL_FIRST.closing}</p>
        </div>
      </section>

      <section className="section section-alt" id="services">
        <div className="wrap">
          <div className="section-head">
            <h2>Our Water Damage Services</h2>
          </div>
          <div className="cards">
            {HOME_SERVICES.map((service) => (
              <article className="card" key={service.h3}>
                <div className="card-media">
                  <img
                    src={service.image}
                    alt={service.alt}
                    width="800"
                    height="450"
                    loading="lazy"
                    srcSet={cardSrcsetFor(service.image) || srcsetFor(service.image)}
                    sizes={CARD_SIZES}
                  />
                </div>
                <div className="card-body">
                  <h3>{service.h3}</h3>
                  <p>
                    {service.body}
                    <a href={service.href}>{service.anchor}</a>
                  </p>
                </div>
              </article>
            ))}
          </div>
          <p className="prose" style={{ marginTop: 32 }}>{HOME_SERVICES_CLOSING}</p>
        </div>
      </section>

      <section className="section">
        <div className="wrap prose">
          <h2>{HOME_WHY_COMMON.h2}</h2>
          <p>{HOME_WHY_COMMON.intro}</p>
          <ul className="check-list">
            {HOME_WHY_COMMON.bullets.map((item) => (
              <li key={item.label}>
                <strong>{item.label}</strong> {item.text}
              </li>
            ))}
          </ul>
          <p>{HOME_WHY_COMMON.closing}</p>
        </div>
      </section>

      <section className="section section-alt">
        <div className="wrap prose">
          <h2>{HOME_AFTER_CALL.h2}</h2>
          <ul className="check-list">
            {HOME_AFTER_CALL.bullets.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="wrap prose">
          <h2>{HOME_WATER_TYPES.h2}</h2>
          <p>
            {HOME_WATER_TYPES.body}
            <a href={HOME_WATER_TYPES.href}>{HOME_WATER_TYPES.anchor}</a>
          </p>
        </div>
      </section>

      <section className="section section-alt">
        <div className="wrap prose">
          <h2>{HOME_JOB_SIZE.h2}</h2>
          <p>{HOME_JOB_SIZE.intro}</p>
          <ul className="check-list">
            {HOME_JOB_SIZE.bullets.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p>{HOME_JOB_SIZE.closing}</p>
        </div>
      </section>

      <section className="section">
        <div className="wrap prose">
          <h2>{HOME_SIGNS.h2}</h2>
          <ul className="check-list">
            {HOME_SIGNS.bullets.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p>{HOME_SIGNS.closing}</p>
        </div>
      </section>

      <section className="section section-alt">
        <div className="wrap prose">
          <h2>{HOME_AREAS.h2}</h2>
          <p>{HOME_AREAS.paragraph}</p>
        </div>
      </section>

      <section className="section" id="faq">
        <div className="wrap">
          <div className="section-head">
            <h2>{HOME_FAQ.h2}</h2>
          </div>
          <div className="faq-list">
            {HOME_FAQ.faqs.map((faq) => (
              <details className="faq-item" key={faq.q} open>
                <summary>
                  <h3>{faq.q}</h3>
                </summary>
                <div className="faq-answer">
                  <p>{faq.a}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="section final-cta">
        <div className="wrap">
          <h2>{HOME_FINAL_CTA.h2}</h2>
          <p>{HOME_FINAL_CTA.paragraph}</p>
          <CallButton />
        </div>
      </section>
    </>
  );
}
