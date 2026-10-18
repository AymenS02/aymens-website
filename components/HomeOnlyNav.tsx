"use client";

import { usePathname } from "next/navigation";
import Navigation from "@/components/Navigation";
import MobileNavigation from "@/components/MobileNavigation";

const HomeOnlyNav = () => {
  const pathname = usePathname();

  if (pathname !== "/") return null;

  return (
    <>
      <Navigation />
      <MobileNavigation />
    </>
  );
};

export default HomeOnlyNav;