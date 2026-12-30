import { useEffect } from "react";
import { Outlet, useLocation } from "react-router";
import Header from "./Header";
import Footer from "./Footer";

export default function Layout() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="flex min-h-svh flex-col">
      <Header />
      <main
        className={`flex-1 ${pathname === "/" ? "" : "wrap space-y-16 py-10"}`}
      >
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
