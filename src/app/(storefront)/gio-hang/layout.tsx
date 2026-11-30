import type { ReactNode } from "react";
import ReduxProvider from "@/providers/ReduxProvider";

export default function CartLayout({ children }: { children: ReactNode }) {
  return <ReduxProvider>{children}</ReduxProvider>;
}
