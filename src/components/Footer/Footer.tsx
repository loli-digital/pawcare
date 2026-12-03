import { Link, useLocation } from "react-router-dom";
import { footerBrand, footerLinks } from "@/data";
import "./Footer.scss";

export function Footer() {
  const { pathname } = useLocation();
  const isHomePage = pathname === "/";

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <Link className="brand__container" to="/" aria-label="Ir al inicio">
              <img
                src="/pawcare-logo.svg"
                alt="PawCare"
                className="footer__logo"
              />
              <span className="brand__title">PawCare</span>
            </Link>
            <p className="footer__text">{footerBrand.description}</p>
          </div>

          {isHomePage && (
            <nav className="footer__nav">
              <h3 className="footer__title">Navegación</h3>

              <ul className="footer__list">
                {footerLinks.navigation.map((navigationLink) => (
                  <li key={navigationLink.id}>
                    <a href={navigationLink.href}>{navigationLink.label}</a>
                  </li>
                ))}
              </ul>
            </nav>
          )}

          <div className="footer__account">
            <h3 className="footer__title">Cuenta</h3>

            <ul className="footer__list">
              {footerLinks.account.map((accountLink) => (
                <li key={accountLink.id}>
                  <Link to={accountLink.href}>{accountLink.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer__legal">
            <h3 className="footer__title">Legal</h3>
            <ul className="footer__list">
              {footerLinks.legal.map((legalLink) => (
                <li key={legalLink.id}>
                  <Link to={legalLink.href}>{legalLink.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <p>
            © {new Date().getFullYear()} PawCare. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
