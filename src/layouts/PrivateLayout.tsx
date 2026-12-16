import type { ReactNode } from "react";
import { Outlet } from "react-router-dom";

interface PrivateLayoutProps {
  children: ReactNode;
}

export function PrivateLayout({ children }: PrivateLayoutProps) {
  return (
    <div className="private-layout">
      {children}
      <div className="private-layout__content">
        <Outlet />
      </div>
    </div>
  );
}
