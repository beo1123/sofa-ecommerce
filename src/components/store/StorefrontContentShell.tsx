"use client";

import React from "react";
import { usePathname } from "next/navigation";
import Container from "@/components/ui/Container";

export default function StorefrontContentShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isHome = pathname === "/";

  if (isHome) {
    return <main className="flex-1">{children}</main>;
  }

  return (
    <Container className="flex-1">
      <main>{children}</main>
    </Container>
  );
}
