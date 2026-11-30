import React, { ViewTransition } from "react";

export default function BlogLoading() {
  return (
    <ViewTransition exit="slide-down">
      <div className="min-h-screen py-4 sm:py-8 lg:py-10 space-y-6 sm:space-y-8">
        <div className="h-36 animate-pulse rounded-3xl bg-[var(--color-bg-muted)]" />
        <div className="flex flex-wrap gap-2">
          {Array.from({ length: 5 }).map((_, idx) => (
            <div key={idx} className="h-9 w-28 animate-pulse rounded-full bg-[var(--color-bg-muted)]" />
          ))}
        </div>
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, idx) => (
            <div key={idx} className="h-80 animate-pulse rounded-3xl bg-[var(--color-bg-muted)]" />
          ))}
        </div>
      </div>
    </ViewTransition>
  );
}
