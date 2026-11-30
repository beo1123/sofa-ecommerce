"use client";

import React, { ViewTransition, createContext, use, useEffect } from "react";
import clsx from "clsx";
import { IconX } from "@tabler/icons-react";

interface DrawerContextValue {
  onClose: () => void;
}

const DrawerContext = createContext<DrawerContextValue | null>(null);

function useDrawerContext() {
  const ctx = use(DrawerContext);
  if (!ctx) {
    throw new Error("Drawer compound subcomponents must be used within <Drawer.Root>.");
  }
  return ctx;
}

export interface DrawerRootProps {
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
  side?: "right" | "left";
  widthClassName?: string;
  closeOnOverlayClick?: boolean;
  className?: string;
}

export function DrawerRoot({
  open,
  onClose,
  children,
  side = "right",
  widthClassName = "w-full max-w-[520px]",
  closeOnOverlayClick = true,
  className,
}: DrawerRootProps) {
  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <DrawerContext value={{ onClose }}>
      <ViewTransition enter="fade-in" exit="fade-out" default="none">
        <div
          className={clsx("fixed inset-0 z-50 flex", side === "right" ? "justify-end" : "justify-start")}
          role="dialog"
          aria-modal="true">
          <div
            className="fixed inset-0 bg-brand-400/20 backdrop-blur-[1px]"
            aria-hidden="true"
            onClick={() => {
              if (closeOnOverlayClick) onClose();
            }}
          />

          <div
            className={clsx(
              "relative z-10 flex h-full flex-col bg-bg-page",
              side === "right" ? "border-l border-brand-100" : "border-r border-brand-100",
              widthClassName,
              className
            )}>
            {children}
          </div>
        </div>
      </ViewTransition>
    </DrawerContext>
  );
}

export function DrawerHeader({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={clsx("flex items-start justify-between gap-4 border-b border-brand-100 px-6 py-4", className)}>
      {children}
    </div>
  );
}

export function DrawerTitle({ children, className }: { children: React.ReactNode; className?: string }) {
  return <h2 className={clsx("truncate text-lg font-semibold text-brand-400", className)}>{children}</h2>;
}

export function DrawerSubtitle({ children, className }: { children: React.ReactNode; className?: string }) {
  return <p className={clsx("mt-0.5 truncate text-xs text-text-muted", className)}>{children}</p>;
}

export function DrawerClose({ className, label = "Đóng" }: { className?: string; label?: string }) {
  const { onClose } = useDrawerContext();
  return (
    <button
      type="button"
      onClick={onClose}
      aria-label={label}
      className={clsx(
        "inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[8px] border border-transparent text-text-muted transition-colors hover:border-brand-100 hover:bg-brand-50/60 hover:text-brand-400 focus:outline-none focus-visible:ring-[3px] focus-visible:ring-brand-50 cursor-pointer",
        className
      )}>
      <IconX size={18} stroke={1.75} aria-hidden="true" />
    </button>
  );
}

export function DrawerBody({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={clsx("flex-1 overflow-y-auto", className ?? "px-6 py-5")}>{children}</div>;
}

export function DrawerFooter({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={clsx("border-t border-brand-100 bg-bg-muted px-6 py-4", className)}>{children}</div>;
}

export interface DrawerProps extends DrawerRootProps {
  title?: React.ReactNode;
  subtitle?: React.ReactNode;
  footer?: React.ReactNode;
  showCloseButton?: boolean;
  bodyClassName?: string;
}

function DrawerBase({
  title,
  subtitle,
  footer,
  children,
  showCloseButton = true,
  bodyClassName,
  ...rootProps
}: DrawerProps) {
  return (
    <DrawerRoot {...rootProps}>
      {(title || subtitle || showCloseButton) && (
        <DrawerHeader>
          <div className="min-w-0 flex-1">
            {title && <DrawerTitle>{title}</DrawerTitle>}
            {subtitle && <DrawerSubtitle>{subtitle}</DrawerSubtitle>}
          </div>
          {showCloseButton && <DrawerClose />}
        </DrawerHeader>
      )}
      <DrawerBody className={bodyClassName}>{children}</DrawerBody>
      {footer && <DrawerFooter>{footer}</DrawerFooter>}
    </DrawerRoot>
  );
}

export const Drawer = Object.assign(DrawerBase, {
  Root: DrawerRoot,
  Header: DrawerHeader,
  Title: DrawerTitle,
  Subtitle: DrawerSubtitle,
  Close: DrawerClose,
  Body: DrawerBody,
  Footer: DrawerFooter,
});

export default Drawer;
