import "./LandingPage.scss";
import {
  hero,
  benefitsSection,
  benefits,
  functionalitiesSection,
  functionalities,
  howItWorksSection,
  howItWorks,
  cta,
  faqsSection,
  faqs,
} from "@/data";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components";
import dogAndCat from "@/assets/images/dog-and-cat-CTA.svg";
import { ArrowRight } from "lucide-react";

function LandingPage() {
  const navigate = useNavigate();

  return (
    <main className="landing">
      <div className="landing__wrapper">
        {/* Hero section */}
        <section className="hero">
          <h1>{hero.title}</h1>
          <p>{hero.description}</p>
          <div className="hero__grid">
            <Link className="button button--primary button--lg" to="/register">
              Empieza gratis
            </Link>
            <a
              className="button button--secondary button--lg"
              href="#dashboard-preview"
            >
              Ver demostración
            </a>
          </div>
        </section>
        {/* Benefits */}
        <section className="benefits" id="benefits">
          <h2>{benefitsSection.title}</h2>
          <p>{benefitsSection.description}</p>
          <div className="benefits__grid">
            {benefits.map((benefit) => {
              const Icon = benefit.icon;
              return (
                <article className="benefits__card" key={benefit.id}>
                  <Icon
                    size={24}
                    aria-hidden="true"
                    className="benefits__icon"
                  />
                  <div className="benefits__card-wrapper">
                    <h3>{benefit.title}</h3>
                    <p>{benefit.description}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
        {/* Functionalities */}
        <section className="functionalities" id="functionalities">
          <h2>{functionalitiesSection.title}</h2>
          <p>{functionalitiesSection.description}</p>
          <div className="functionalities__grid">
            {functionalities.map((functionalitie) => {
              const Icon = functionalitie.icon;
              return (
                <article
                  className="functionalities__card"
                  key={functionalitie.id}
                >
                  <Icon
                    size={24}
                    aria-hidden="true"
                    className="functionalities__icon"
                  />
                  <div className="funcionalities__card-wrapper">
                    <h3>{functionalitie.title}</h3>
                    <p>{functionalitie.description}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
        {/* Dashboard preview */}
        <section className="dashboard-preview" id="dashboard-preview">
          <h2>Toda su información de un vistazo</h2>
          <p>
            Consulta fácilmente el estado de salud de tu mascota, sus próximas
            vacunas, tratamientos y citas veterinarias desde un único panel.
          </p>
          {/* Captura real de la app */}
        </section>
        {/* How it works */}
        <section className="how-it-works" id="how-it-works">
          <h2>{howItWorksSection.title}</h2>
          <p>{howItWorksSection.description}</p>
          <div className="how-it-works__grid">
            {howItWorks.map((how) => {
              const Icon = how.icon;
              return (
                <article className="how-it-works__card" key={how.id}>
                  <Icon
                    size={24}
                    aria-hidden="true"
                    className="how-it-works__icon"
                  />
                  <div className="how-it-works__card-wrapper">
                    <h3>{how.title}</h3>
                    <p>{how.description}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
        {/* CTA */}
        <section className="cta" aria-labelledby="cta-title">
          <div className="cta__content">
            <div className="cta__text">
              <h2 id="cta-title">{cta.title}</h2>
              <p>{cta.description}</p>
              <Button
                className="cta__button"
                variant="outline"
                size="lg"
                onClick={() => navigate("/register")}
              >
                Crear cuenta
                <ArrowRight size={18} aria-hidden="true" />
              </Button>
            </div>

            <img
              src={dogAndCat}
              alt=""
              aria-hidden="true"
              className="cta__image"
            />
          </div>
        </section>
        {/* FAQ's */}
        <section className="faqs" id="faqs">
          <h2>{faqsSection.title}</h2>
          <p>{faqsSection.description}</p>
          <div className="faqs__grid">
            {faqs.map((faq) => (
              <details key={faq.id}>
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}

export default LandingPage;
