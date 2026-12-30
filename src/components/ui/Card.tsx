import React from "react";

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  ref?: React.Ref<HTMLDivElement>;
  variant?: "default" | "bordered" | "elevated";
  padding?: "none" | "sm" | "md" | "lg";
  hoverable?: boolean;
}

function CardBase({
  ref,
  children,
  variant = "default",
  padding = "md",
  hoverable = false,
  className = "",
  ...props
}: CardProps) {
  const baseClasses = "rounded-xl bg-[var(--color-bg-page)] transition-colors duration-150";
  const variantClasses = {
    default: "border border-[var(--color-brand-100)]",
    bordered: "border border-[var(--color-brand-200)]",
    elevated: "border border-[var(--color-brand-100)] bg-[var(--color-bg-muted)]/60",
  };
  const paddingClasses = { none: "", sm: "p-3.5", md: "p-5", lg: "p-6" };
  const hoverClass = hoverable ? "hover:border-[var(--color-brand-300)] cursor-pointer" : "";
  const classes = `${baseClasses} ${variantClasses[variant]} ${paddingClasses[padding]} ${hoverClass} ${className}`;

  return (
    <div ref={ref} className={classes} {...props}>
      {children}
    </div>
  );
}

export const CardHeader = ({ children, className = "", ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={`border-b border-[var(--color-brand-50)] pb-3 mb-3 ${className}`} {...props}>
    {children}
  </div>
);

export const CardTitle = ({ children, className = "", ...props }: React.HTMLAttributes<HTMLHeadingElement>) => (
  <h3 className={`text-lg font-semibold text-[var(--color-text-default)] ${className}`} {...props}>
    {children}
  </h3>
);

export const CardFooter = ({ children, className = "", ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={`border-t border-[var(--color-brand-50)] pt-3 mt-3 ${className}`} {...props}>
    {children}
  </div>
);

export const CardContent = ({ children, className = "", ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={`text-[var(--text-base)] leading-relaxed ${className}`} {...props}>
    {children}
  </div>
);

export const Card = Object.assign(CardBase, {
  Header: CardHeader,
  Title: CardTitle,
  Content: CardContent,
  Footer: CardFooter,
});

export default Card;
