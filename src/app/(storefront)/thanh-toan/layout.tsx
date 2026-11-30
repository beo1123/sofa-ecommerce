import type { ReactNode } from "react";
import ReduxProvider from "@/providers/ReduxProvider";

export default function CheckoutLayout({ children }: { children: ReactNode }) {
  return <ReduxProvider>{children}</ReduxProvider>;
}
