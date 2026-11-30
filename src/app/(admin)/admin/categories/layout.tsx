import type { ReactNode } from "react";
import ReactQueryProvider from "@/providers/ReactQueryProvider";

export default function AdminCategoriesLayout({ children }: { children: ReactNode }) {
  return <ReactQueryProvider>{children}</ReactQueryProvider>;
}
