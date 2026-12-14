import { siteContent } from "@/content/site-content";
import { BookCallLink } from "@/components/book-call-link";
import { CountUp } from "@/components/count-up";
import { CreatorVideoWall } from "@/components/video-player";

function Arrow() {
  return <span className="arrow-mark" aria-hidden="true">↗</span>;
}

export function HeroSection() {
  return (
    <section className="hero-section" id="top">
      <div className="shell hero-layout">
        <div className="hero-copy">
          <h1>Top-tier UGC.<br />Four languages.<br /><span>Zero agency fees.</span></h1>
          <p className="hero-description">{siteContent.hero.description}</p>
          <div className="hero-actions">
            <BookCallLink className="button button-blue button-large" location="hero">
              Book a free call <Arrow />
            </BookCallLink>
            <a className="text-link" href="#case-studies">See the work <span aria-hidden="true">↓</span></a>
          </div>
          <p className="hero-proof">{siteContent.hero.proof}</p>
        </div>

        <div className="hero-visual" role="group" aria-label="Creator video previews">
          <div className="visual-topline"><span>THE CREATOR NETWORK</span></div>
          <div className="video-wall">
            <CreatorVideoWall />
          </div>
          <div className="visual-footnote"><span>Creator previews</span><span>150+ qualified creators</span></div>
        </div>
      </div>
    </section>
  );
}

export function StatsSection() {
  return (
    <section className="stats-section" aria-label="Vidfluencer network stats">
      <div className="shell stats-grid">
        {siteContent.stats.map((stat) => (
          <CountUp key={stat.label} value={stat.value} suffix={stat.suffix} label={stat.label} />
        ))}
      </div>
    </section>
  );
}

export function FreeForBrandsSection() {
  const offer = siteContent.freeForBrands;
  return (
    <section className="free-section" id="free-for-brands">
      <div className="shell free-layout">
        <div className="free-lead">
          <p className="eyebrow eyebrow-light">{siteContent.hero.badge}</p>
          <p className="free-zero">$0<span>*</span></p>
          <h2>{offer.heading}</h2>
          <p className="free-explanation">{offer.explanation}</p>
          <BookCallLink className="button button-white" location="free-section">
            Talk through your campaign <Arrow />
          </BookCallLink>
        </div>

        <div className="comparison" aria-label="How agency fees compare">
          <div className="comparison-column comparison-muted">
            <p className="comparison-label">{offer.traditional.label}</p>
            {offer.traditional.items.map((item) => <p className="comparison-item" key={item}>{item}</p>)}
          </div>
          <div className="comparison-column comparison-featured">
            <p className="comparison-label">{offer.vidfluencer.label}</p>
            {offer.vidfluencer.items.map((item) => <p className="comparison-item" key={item}><span aria-hidden="true">✓</span>{item}</p>)}
            <p className="comparison-commission">Commission comes from creators only.</p>
          </div>
          <p className="free-note">* {offer.note}</p>
        </div>
      </div>
    </section>
  );
}

export function NetworkSection() {
  const network = siteContent.creatorNetwork;
  return (
    <section className="network-section section-space" id="network">
      <div className="shell network-layout">
        <div className="network-copy">
          <p className="eyebrow">The network</p>
          <h2>{network.heading}</h2>
          <p className="section-intro">{network.description}</p>
          <p className="network-detail">{network.vetting}</p>
          <div className="language-list" aria-label="Campaign languages">
            {network.languages.map((language, index) => (
              <span key={language}><b>0{index + 1}</b>{language}</span>
            ))}
          </div>
        </div>

        <div className="location-panel">
          <div className="location-heading"><span>01 / REACH</span><h3>{network.locationLabel}</h3></div>
          <div className="location-bars" role="img" aria-label="Creator and audience location split: USA 60 percent, UK 20 percent, Spain 10 percent, France 5 percent, Germany 5 percent.">
            {network.locations.map((item) => (
              <div className="location-row" key={item.country}>
                <div className="location-label"><span>{item.country}</span><strong>{item.percentage}%</strong></div>
                <div className="location-track"><span style={{ width: `${item.percentage}%` }} /></div>
              </div>
            ))}
          </div>
          <p className="location-footnote">Together, the locations shown account for 100%.</p>
        </div>
      </div>
    </section>
  );
}

export function CaseStudiesSection() {
  const [revizely, capcut, kori, volo] = siteContent.caseStudies;
  return (
    <section className="cases-section section-space" id="case-studies">
      <div className="shell">
        <div className="section-heading section-heading-split">
          <div><p className="eyebrow">Selected campaigns</p><h2>Work that earns<br />the next brief.</h2></div>
          <p>Campaign snapshots from the work. Every figure below comes from the brief.</p>
        </div>

        <div className="case-grid">
          <article className="case-card case-featured">
            <div className="case-card-top"><span className="case-wordmark">{revizely.name}</span><span className="case-type">{revizely.type}</span></div>
            <p className="case-number">{revizely.metric}</p>
            <p className="case-metric-label">{revizely.metricLabel}</p>
            <div className="case-details">{revizely.details.map((item) => <span key={item}>{item}</span>)}</div>
          </article>

          <article className="case-card case-capcut">
            <div className="case-card-top"><span className="case-wordmark">{capcut.name}</span><span className="case-status">In progress</span></div>
            <p className="case-type">Cross-language campaign</p>
            <p className="case-number">{capcut.metric}</p>
            <p className="case-metric-label">{capcut.metricLabel}</p>
            <p className="case-detail-single">{capcut.details[0]}</p>
          </article>

          <article className="case-card case-kori">
            <div className="case-card-top"><span className="case-wordmark">{kori.name}</span><span className="case-type">{kori.type}</span></div>
            <p className="case-number">{kori.metric}</p>
            <p className="case-metric-label">{kori.metricLabel}</p>
          </article>

          <article className="case-card case-volo">
            <div className="case-volo-left">
              <div className="case-card-top"><span className="case-wordmark">{volo.name}</span><span className="case-type">{volo.type}</span></div>
              <p className="case-detail-single">{volo.details[0]}</p>
            </div>
            <div className="case-volo-right"><p className="case-number">{volo.metric}</p><p className="case-metric-label">{volo.metricLabel}</p></div>
          </article>
        </div>
        <p className="case-note">Brand names are shown as text wordmarks.</p>
      </div>
    </section>
  );
}

export function ServicesSection() {
  return (
    <section className="services-section section-space" id="services">
      <div className="shell services-layout">
        <div className="services-heading">
          <p className="eyebrow">What we do</p>
          <h2>One partner.<br />Four ways to<br /><span>make the work.</span></h2>
          <BookCallLink className="text-link text-link-dark" location="services">Talk to the team <Arrow /></BookCallLink>
        </div>
        <div className="service-list">
          {siteContent.services.map((service) => (
            <article className="service-row" key={service.number}>
              <span className="service-number">{service.number}</span>
              <div><h3>{service.name}</h3><p>{service.description}</p></div>
              <Arrow />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ProcessSection() {
  return (
    <section className="process-section section-space" id="how-it-works">
      <div className="shell">
        <div className="section-heading section-heading-split">
          <div><p className="eyebrow eyebrow-light">The process</p><h2>From brief<br />to live content.</h2></div>
          <p>Clear steps. The right creators. A campaign plan everyone understands.</p>
        </div>
        <ol className="process-list">
          {siteContent.process.map((step) => (
            <li className="process-step" key={step.number}>
              <span className="process-number">{step.number}</span>
              <div><h3>{step.title}</h3><p>{step.description}</p></div>
              {step.number === "01" && <BookCallLink className="process-book" location="process">Book a call <Arrow /></BookCallLink>}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function FaqSection() {
  return (
    <section className="faq-section section-space" id="faq">
      <div className="shell faq-layout">
        <div className="faq-heading">
          <p className="eyebrow">Good questions</p>
          <h2>Clear answers<br />before the call.</h2>
          <p>Brands pay no agency fee. Creator costs are agreed for each campaign.</p>
        </div>
        <div className="faq-list">
          {siteContent.faqs.map((faq, index) => (
            <details className="faq-item" key={faq.question} open={index === 0}>
              <summary><span>{faq.question}</span><span className="faq-plus" aria-hidden="true" /></summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FinalCtaSection() {
  return (
    <section className="final-cta-section">
      <div className="shell final-cta-layout">
        <div><p className="eyebrow eyebrow-light">Next move</p><h2>Let’s make<br />your next campaign.</h2></div>
        <div className="final-cta-action">
          <p>Book a free 30-minute call. No agency fees for brands.</p>
          <BookCallLink className="button button-white button-large" location="final-cta">
            Book a free call <Arrow />
          </BookCallLink>
          <p className="social-line">Or find us on <a href={siteContent.social.tiktok.url} target="_blank" rel="noreferrer">TikTok</a> and <a href={siteContent.social.instagram.url} target="_blank" rel="noreferrer">Instagram</a>.</p>
        </div>
      </div>
    </section>
  );
}
