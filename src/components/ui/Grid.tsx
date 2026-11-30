import React from "react";

export interface GridProps extends React.HTMLAttributes<HTMLDivElement> {
  ref?: React.Ref<HTMLDivElement>;
  cols?: 1 | 2 | 3 | 4 | 6 | 12;
  gap?: "none" | "xs" | "sm" | "md" | "lg" | "xl";
  responsive?: {
    sm?: 1 | 2 | 3 | 4 | 6 | 12;
    md?: 1 | 2 | 3 | 4 | 6 | 12;
    lg?: 1 | 2 | 3 | 4 | 6 | 12;
    xl?: 1 | 2 | 3 | 4 | 6 | 12;
  };
}

const GAP_CLASSES = {
  none: "gap-0",
  xs: "gap-1",
  sm: "gap-2",
  md: "gap-4",
  lg: "gap-6",
  xl: "gap-8",
};

const COL_CLASSES = {
  1: "grid-cols-1",
  2: "grid-cols-2",
  3: "grid-cols-3",
  4: "grid-cols-4",
  6: "grid-cols-6",
  12: "grid-cols-12",
};

const SM_COL_CLASSES = {
  1: "sm:grid-cols-1",
  2: "sm:grid-cols-2",
  3: "sm:grid-cols-3",
  4: "sm:grid-cols-4",
  6: "sm:grid-cols-6",
  12: "sm:grid-cols-12",
};

const MD_COL_CLASSES = {
  1: "md:grid-cols-1",
  2: "md:grid-cols-2",
  3: "md:grid-cols-3",
  4: "md:grid-cols-4",
  6: "md:grid-cols-6",
  12: "md:grid-cols-12",
};

const LG_COL_CLASSES = {
  1: "lg:grid-cols-1",
  2: "lg:grid-cols-2",
  3: "lg:grid-cols-3",
  4: "lg:grid-cols-4",
  6: "lg:grid-cols-6",
  12: "lg:grid-cols-12",
};

const XL_COL_CLASSES = {
  1: "xl:grid-cols-1",
  2: "xl:grid-cols-2",
  3: "xl:grid-cols-3",
  4: "xl:grid-cols-4",
  6: "xl:grid-cols-6",
  12: "xl:grid-cols-12",
};

function Grid({ ref, children, cols = 1, gap = "md", responsive, className = "", ...props }: GridProps) {
  let responsiveClasses = "";
  if (responsive) {
    if (responsive.sm) responsiveClasses += ` ${SM_COL_CLASSES[responsive.sm]}`;
    if (responsive.md) responsiveClasses += ` ${MD_COL_CLASSES[responsive.md]}`;
    if (responsive.lg) responsiveClasses += ` ${LG_COL_CLASSES[responsive.lg]}`;
    if (responsive.xl) responsiveClasses += ` ${XL_COL_CLASSES[responsive.xl]}`;
  }

  const classes = `grid ${COL_CLASSES[cols]} ${GAP_CLASSES[gap]}${responsiveClasses} ${className}`;

  return (
    <div ref={ref} className={classes} {...props}>
      {children}
    </div>
  );
}

export interface GridItemProps extends React.HTMLAttributes<HTMLDivElement> {
  ref?: React.Ref<HTMLDivElement>;
  colSpan?: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;
  rowSpan?: 1 | 2 | 3 | 4 | 5 | 6;
  responsive?: {
    sm?: { colSpan?: number; rowSpan?: number };
    md?: { colSpan?: number; rowSpan?: number };
    lg?: { colSpan?: number; rowSpan?: number };
    xl?: { colSpan?: number; rowSpan?: number };
  };
}

export function GridItem({ ref, children, colSpan, rowSpan, responsive, className = "", ...props }: GridItemProps) {
  let classes = "";

  if (colSpan) classes += ` col-span-${colSpan}`;
  if (rowSpan) classes += ` row-span-${rowSpan}`;

  if (responsive) {
    if (responsive.sm?.colSpan) classes += ` sm:col-span-${responsive.sm.colSpan}`;
    if (responsive.sm?.rowSpan) classes += ` sm:row-span-${responsive.sm.rowSpan}`;
    if (responsive.md?.colSpan) classes += ` md:col-span-${responsive.md.colSpan}`;
    if (responsive.md?.rowSpan) classes += ` md:row-span-${responsive.md.rowSpan}`;
    if (responsive.lg?.colSpan) classes += ` lg:col-span-${responsive.lg.colSpan}`;
    if (responsive.lg?.rowSpan) classes += ` lg:row-span-${responsive.lg.rowSpan}`;
    if (responsive.xl?.colSpan) classes += ` xl:col-span-${responsive.xl.colSpan}`;
    if (responsive.xl?.rowSpan) classes += ` xl:row-span-${responsive.xl.rowSpan}`;
  }

  return (
    <div ref={ref} className={`${classes} ${className}`.trim()} {...props}>
      {children}
    </div>
  );
}

export default Grid;
