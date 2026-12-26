import { useEffect, useMemo } from "react";
import { Outlet, useLocation } from "react-router";
import { routes } from "wasp/client/router";
import { Toaster } from "../client/components/ui/toaster";
import "./Main.css";
import { NavBar } from "./components/NavBar/NavBar";
import { demoNavigationitems, marketingNavigationItems } from "./components/NavBar/constants";
import { CookieConsentBanner } from "./components/cookie-consent/Banner";

export function App() {
  const location = useLocation();
  const isMarketingPage = useMemo(() => location.pathname === routes.LandingPageRoute.to || location.pathname === routes.PricingPageRoute.to, [location]);
  const navigationItems = isMarketingPage ? marketingNavigationItems : demoNavigationitems;
  const isCorporateHome = location.pathname === routes.LandingPageRoute.to;
  const shouldDisplayAppNavBar = useMemo(() => location.pathname !== routes.LoginRoute.build() && location.pathname !== routes.SignupRoute.build() && !isCorporateHome, [location, isCorporateHome]);
  const isAdminDashboard = useMemo(() => location.pathname.startsWith(routes.AdminRoute.to), [location]);
  useEffect(() => { if (location.hash) { const id = location.hash.replace("#", ""); document.getElementById(id)?.scrollIntoView(); } }, [location]);
  return <><div className="bg-background text-foreground min-h-screen">{isAdminDashboard ? <Outlet /> : <>{shouldDisplayAppNavBar && <NavBar navigationItems={navigationItems} />}<div className={isCorporateHome ? "" : "max-w-(--breakpoint-2xl) mx-auto"}><Outlet /></div></>}</div><Toaster position="bottom-right" /><CookieConsentBanner /></>;
}
