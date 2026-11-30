import { Suspense, type ReactNode } from "react";
import ReactQueryProvider from "@/providers/ReactQueryProvider";

export default function SearchLayout({ children }: { children: ReactNode }) {
  return (
    <ReactQueryProvider>
      <Suspense fallback={<div className="py-12 text-center text-sm text-text-muted">Đang tải tìm kiếm...</div>}>
        {children}
      </Suspense>
    </ReactQueryProvider>
  );
}
