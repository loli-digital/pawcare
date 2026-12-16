import { Link } from "react-router-dom";
import { UserMenu } from "@/components";

import "./MobileHeader.scss";

interface MobileHeaderProps {
  onLogout: () => void | Promise<void>;
}

export function MobileHeader({ onLogout }: MobileHeaderProps) {
  return (
    <header className="mobile-header">
      <Link
        to="/dashboard"
        className="mobile-header__logo"
      >
        🐾 PawCare
      </Link>

      <UserMenu onLogout={onLogout} />
    </header>
  );
}