// components/Heading.tsx
import React from "react";

type Props = {
  children: React.ReactNode;
  level?: 1 | 2 | 3 | 4 | 5 | 6;
  className?: string;
};

export default function Heading({ children, level = 2, className = "" }: Props) {
  const sizeMap: Record<number, string> = {
    1: "text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-[-0.02em] leading-[1.15]",
    2: "text-2xl sm:text-3xl font-bold tracking-[-0.015em] leading-[1.2]",
    3: "text-lg sm:text-xl font-semibold tracking-[-0.01em] leading-snug",
    4: "text-base sm:text-lg font-semibold leading-snug",
    5: "text-base font-medium leading-snug",
    6: "text-sm font-semibold leading-snug",
  };

  const Tag = `h${level}` as const;

  return <Tag className={`${sizeMap[level]} ${className}`}>{children}</Tag>;
}
