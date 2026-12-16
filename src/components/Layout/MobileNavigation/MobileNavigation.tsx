import {
  CalendarDays,
  HeartPulse,
  House,
  PawPrint,
} from "lucide-react";

import { NavLink } from "react-router-dom";

import "./MobileNavigation.scss";

const navigationLinks = [
  { label: "Inicio", to: "/dashboard", icon: House },
  { label: "Mascotas", to: "/pets", icon: PawPrint },
  { label: "Salud", to: "/health", icon: HeartPulse },
  { label: "Calendario", to: "/calendar", icon: CalendarDays },
];

export function MobileNavigation() {
  return (
    <nav
      className="mobile-navigation"
      aria-label="Navegación móvil"
    >
      <ul className="mobile-navigation__list">
        {navigationLinks.map(({ label, to, icon: Icon }) => (
          <li key={to} className="mobile-navigation__item">
            <NavLink
              to={to}
              end={to === "/dashboard"}
              className={({ isActive }) =>
                `mobile-navigation__link ${
                  isActive ? "mobile-navigation__link--active" : ""
                }`
              }
            >
              <Icon
                size={22}
                strokeWidth={1.8}
                aria-hidden="true"
              />

              <span className="mobile-navigation__label">
                {label}
              </span>
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}