import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { UserRound, Settings, LogOut } from "lucide-react";

import "./UserMenu.scss";

interface UserMenuProps {
  onLogout: () => void | Promise<void>;
}

export function UserMenu({ onLogout }: UserMenuProps) {
  const [isOpen, setIsOpen] = useState(false);

  const menuRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (event: PointerEvent) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        buttonRef.current?.focus();
      }
    };

    document.addEventListener("pointerdown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("pointerdown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen]);

  const handleLogout = async () => {
    setIsOpen(false);
    await onLogout();
  };

  return (
    <div className="user-menu" ref={menuRef}>
      <button
        ref={buttonRef}
        type="button"
        className="user-menu__trigger"
        aria-label="Opciones de usuario"
        aria-expanded={isOpen}
        aria-controls="user-menu-options"
        onClick={() => setIsOpen((prev) => !prev)}
      >
        <UserRound size={22} aria-hidden="true" />
      </button>

      {isOpen && (
        <nav
          id="user-menu-options"
          className="user-menu__dropdown"
          aria-label="Opciones de cuenta"
        >
          <Link
            to="/profile"
            onClick={() => setIsOpen(false)}
          >
            <UserRound size={18} aria-hidden="true" />
            Mi perfil
          </Link>

          <Link
            to="/settings"
            onClick={() => setIsOpen(false)}
          >
            <Settings size={18} aria-hidden="true" />
            Configuración
          </Link>

          <button
            type="button"
            onClick={handleLogout}
          >
            <LogOut size={18} aria-hidden="true" />
            Cerrar sesión
          </button>
        </nav>
      )}
    </div>
  );
}