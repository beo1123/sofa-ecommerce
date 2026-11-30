import type { ReactNode } from "react";
import ReactQueryProvider from "@/providers/ReactQueryProvider";

export default function AdminArticleCategoriesLayout({ children }: { children: ReactNode }) {
  return <ReactQueryProvider>{children}</ReactQueryProvider>;
}
