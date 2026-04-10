import { Outlet, useLocation } from "react-router-dom";
import { AppFooter } from "./AppFooter";

export function AppShell() {
  const location = useLocation();

  return (
    <div>
      <div key={location.pathname} className="page-route-enter">
        <Outlet />
      </div>
      <AppFooter />
    </div>
  );
}
