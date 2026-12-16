import {
  CalendarDays,
  HeartPulse,
  House,
  PawPrint,
  Settings,
  UserRound,
  LogOut,
} from "lucide-react";
import { NavLink } from "react-router-dom";
import "./Sidebar.scss";

const primaryLinks = [
  { label: "Inicio", to: "/dashboard", icon: House },
  { label: "Mascotas", to: "/pets", icon: PawPrint },
  { label: "Salud", to: "/health", icon: HeartPulse },
  { label: "Calendario", to: "/calendar", icon: CalendarDays },
];

const accountLinks = [
  { label: "Mi perfil", to: "/profile", icon: UserRound },
  { label: "Configuración", to: "/configuration", icon: Settings },
];

interface SidebarProps {
  onLogout: () => void | Promise<void>;
}

function renderLink({
  label,
  to,
  icon: Icon,
}: (typeof primaryLinks)[number] | (typeof accountLinks)[number]) {
  return (
    <li className="sidebar__item" key={to}>
      <NavLink
        className={({ isActive }) =>
          `sidebar__link${isActive ? " sidebar__link--active" : ""}`
        }
        to={to}
        end={to === "/dashboard"}
      >
        <Icon className="sidebar__icon" size={20} aria-hidden="true" />
        <span>{label}</span>
      </NavLink>
    </li>
  );
}

export function Sidebar({ onLogout }: SidebarProps) {
  return (
    <aside className="sidebar" aria-label="Menú de la aplicación">
      <nav className="sidebar__navigation" aria-label="Navegación principal">
        <ul className="sidebar__list">{primaryLinks.map(renderLink)}</ul>
      </nav>

      <nav className="sidebar__account" aria-label="Cuenta y configuración">
        <ul className="sidebar__list">{accountLinks.map(renderLink)}</ul>
      </nav>
      <button
        type="button"
        className="sidebar__link sidebar__logout"
        onClick={() => void onLogout()}
      >
        <LogOut size={20} aria-hidden="true" />
        <span>Cerrar sesión</span>
      </button>
    </aside>
  );
}
