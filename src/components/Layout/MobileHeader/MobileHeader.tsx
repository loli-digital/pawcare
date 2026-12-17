import { Link } from "react-router-dom";
import { UserMenu } from "@/components";
import { PawPrint } from "lucide-react";

import "./MobileHeader.scss";

interface MobileHeaderProps {
  onLogout: () => void | Promise<void>;
}

export function MobileHeader({ onLogout }: MobileHeaderProps) {
  return (
    <header className="mobile-header">
      <Link to="/dashboard" className="mobile-header__logo">
        <PawPrint
          className="mobile-header__logo-icon"
          size={22}
          strokeWidth={2.2}
          aria-hidden="true"
        />
        <span>PawCare</span>
      </Link>

      <UserMenu onLogout={onLogout} />
    </header>
  );
}