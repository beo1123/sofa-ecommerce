import React, { ViewTransition } from "react";

export default function ProductsLoading() {
  return (
    <ViewTransition exit="slide-down">
      <div className="py-6 lg:py-8 space-y-6">
        <div className="h-24 animate-pulse rounded-[12px] bg-bg-muted" />
        <div className="flex flex-col gap-6 lg:flex-row">
          <div className="hidden h-[460px] w-[240px] shrink-0 animate-pulse rounded-[12px] bg-bg-muted lg:block" />
          <div className="flex-1 space-y-4">
            <div className="h-14 animate-pulse rounded-[12px] bg-bg-muted" />
            <div className="grid grid-cols-[repeat(auto-fill,minmax(220px,1fr))] gap-4">
              {Array.from({ length: 8 }).map((_, idx) => (
                <div key={idx} className="h-72 animate-pulse rounded-[12px] bg-bg-muted" />
              ))}
            </div>
          </div>
        </div>
      </div>
    </ViewTransition>
  );
}
