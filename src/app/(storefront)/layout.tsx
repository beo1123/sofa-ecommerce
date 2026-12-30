import type { ReactNode } from "react";
import { getSharedCategories } from "@/lib/cache/categories";
import StoreNavbar from "@/components/store/StoreNavbar";
import StorefrontContentShell from "@/components/store/StorefrontContentShell";
import Footer from "@/components/Footer";

export default async function StorefrontLayout({ children }: { children: ReactNode }) {
  const categories = await getSharedCategories();

  return (
    <div className="min-h-screen flex flex-col bg-bg-page text-text-default">
      <StoreNavbar categories={categories} />
      <StorefrontContentShell>{children}</StorefrontContentShell>
      <Footer />
    </div>
  );
}
