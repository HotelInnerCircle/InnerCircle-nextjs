"use client";

import { usePathname } from "next/navigation";
import SiteHeader from "./components/site/SiteHeader";
import SiteFooter from "./components/site/SiteFooter";
import { Toaster } from "react-hot-toast";

export default function LayoutWrapper({ children }) {
  const pathname = usePathname();
  const isAdminRoute = pathname.startsWith("/admin");

  return (
    <div className={`min-h-screen flex flex-col `}>
      <Toaster position="top-center" />

      {!isAdminRoute && <SiteHeader />}

      <main className="grow">{children}</main>

      {!isAdminRoute && <SiteFooter />}
    </div>
  );
}
