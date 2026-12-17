import { Outlet } from "react-router-dom";

import { Sidebar } from "@/components";
import { MobileHeader } from "@/components";
import { MobileNavigation } from "@/components";

interface PrivateLayoutProps {
  onLogout: () => void | Promise<void>;
}

export function PrivateLayout({ onLogout }: PrivateLayoutProps) {
  return (
    <div className="private-layout">
      <MobileHeader onLogout={onLogout} />

      <Sidebar onLogout={onLogout} />

      <main className="private-layout__content">
        <Outlet />
      </main>

      <MobileNavigation />
    </div>
  );
}
