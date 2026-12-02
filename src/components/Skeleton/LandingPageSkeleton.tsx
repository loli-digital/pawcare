import "./LandingPageSkeleton.scss";

const benefitCards = Array.from({ length: 3 }, (_, index) => index);
const functionalityCards = Array.from({ length: 4 }, (_, index) => index);
const steps = Array.from({ length: 3 }, (_, index) => index);
const faqItems = Array.from({ length: 4 }, (_, index) => index);

export function LandingPageSkeleton() {
  return (
    <main className="landing-skeleton" aria-busy="true">
      <span className="landing-skeleton__status" role="status">
        Cargando página...
      </span>

      <div className="landing-skeleton__wrapper" aria-hidden="true">
        <section className="landing-skeleton__section landing-skeleton__hero">
          <div className="landing-skeleton__line landing-skeleton__eyebrow" />
          <div className="landing-skeleton__line landing-skeleton__hero-title" />
          <div className="landing-skeleton__line landing-skeleton__hero-title landing-skeleton__hero-title--short" />
          <div className="landing-skeleton__line landing-skeleton__copy" />
          <div className="landing-skeleton__line landing-skeleton__copy landing-skeleton__copy--short" />
          <div className="landing-skeleton__hero-actions">
            <div className="landing-skeleton__line landing-skeleton__button" />
            <div className="landing-skeleton__line landing-skeleton__button landing-skeleton__button--secondary" />
          </div>
        </section>

        <section className="landing-skeleton__section">
          <div className="landing-skeleton__line landing-skeleton__section-title" />
          <div className="landing-skeleton__line landing-skeleton__copy" />
          <div className="landing-skeleton__grid landing-skeleton__grid--benefits">
            {benefitCards.map((card) => (
              <article className="landing-skeleton__card landing-skeleton__benefit-card" key={card}>
                <div className="landing-skeleton__line landing-skeleton__icon" />
                <div className="landing-skeleton__line landing-skeleton__card-title" />
                <div className="landing-skeleton__line landing-skeleton__card-copy" />
                <div className="landing-skeleton__line landing-skeleton__card-copy landing-skeleton__card-copy--short" />
              </article>
            ))}
          </div>
        </section>

        <section className="landing-skeleton__section">
          <div className="landing-skeleton__line landing-skeleton__section-title" />
          <div className="landing-skeleton__line landing-skeleton__copy" />
          <div className="landing-skeleton__grid landing-skeleton__grid--functionalities">
            {functionalityCards.map((card) => (
              <article className="landing-skeleton__card landing-skeleton__functionality-card" key={card}>
                <div className="landing-skeleton__line landing-skeleton__icon" />
                <div className="landing-skeleton__card-content">
                  <div className="landing-skeleton__line landing-skeleton__card-title" />
                  <div className="landing-skeleton__line landing-skeleton__card-copy" />
                  <div className="landing-skeleton__line landing-skeleton__card-copy landing-skeleton__card-copy--short" />
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="landing-skeleton__section landing-skeleton__preview">
          <div className="landing-skeleton__line landing-skeleton__section-title" />
          <div className="landing-skeleton__line landing-skeleton__copy" />
          <div className="landing-skeleton__dashboard">
            <div className="landing-skeleton__dashboard-sidebar">
              <div className="landing-skeleton__line landing-skeleton__dashboard-logo" />
              <div className="landing-skeleton__line landing-skeleton__dashboard-nav" />
              <div className="landing-skeleton__line landing-skeleton__dashboard-nav" />
              <div className="landing-skeleton__line landing-skeleton__dashboard-nav" />
            </div>
            <div className="landing-skeleton__dashboard-content">
              <div className="landing-skeleton__line landing-skeleton__dashboard-heading" />
              <div className="landing-skeleton__dashboard-cards">
                {benefitCards.map((card) => (
                  <div className="landing-skeleton__dashboard-card" key={card}>
                    <div className="landing-skeleton__line landing-skeleton__dashboard-label" />
                    <div className="landing-skeleton__line landing-skeleton__dashboard-value" />
                  </div>
                ))}
              </div>
              <div className="landing-skeleton__dashboard-chart">
                <div className="landing-skeleton__line landing-skeleton__dashboard-label" />
                <div className="landing-skeleton__chart-bars">
                  {steps.map((bar) => (
                    <div className="landing-skeleton__chart-bar" key={bar} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="landing-skeleton__section">
          <div className="landing-skeleton__line landing-skeleton__section-title" />
          <div className="landing-skeleton__line landing-skeleton__copy" />
          <div className="landing-skeleton__grid landing-skeleton__grid--steps">
            {steps.map((step) => (
              <article className="landing-skeleton__card landing-skeleton__step-card" key={step}>
                <div className="landing-skeleton__line landing-skeleton__icon" />
                <div className="landing-skeleton__line landing-skeleton__card-title" />
                <div className="landing-skeleton__line landing-skeleton__card-copy" />
              </article>
            ))}
          </div>
        </section>

        <section className="landing-skeleton__cta">
          <div className="landing-skeleton__line landing-skeleton__cta-title" />
          <div className="landing-skeleton__line landing-skeleton__copy" />
          <div className="landing-skeleton__line landing-skeleton__cta-button" />
        </section>

        <section className="landing-skeleton__section landing-skeleton__faq">
          <div className="landing-skeleton__line landing-skeleton__section-title" />
          <div className="landing-skeleton__line landing-skeleton__copy" />
          <div className="landing-skeleton__faq-list">
            {faqItems.map((item) => (
              <div className="landing-skeleton__faq-item" key={item}>
                <div className="landing-skeleton__line landing-skeleton__faq-question" />
                <div className="landing-skeleton__line landing-skeleton__faq-chevron" />
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}