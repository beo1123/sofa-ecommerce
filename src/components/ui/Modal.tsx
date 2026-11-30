"use client";

import React, { ViewTransition, createContext, use, useEffect } from "react";
import clsx from "clsx";
import { IconX } from "@tabler/icons-react";

interface ModalContextValue {
  onClose: () => void;
}

const ModalContext = createContext<ModalContextValue | null>(null);

function useModalContext() {
  const ctx = use(ModalContext);
  if (!ctx) {
    throw new Error("Modal compound subcomponents must be used within <Modal.Root>.");
  }
  return ctx;
}

const SIZE_CLASSES = {
  sm: "max-w-2xl",
  md: "max-w-4xl",
  lg: "max-w-5xl",
  xl: "max-w-7xl",
};

export interface ModalRootProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
}

export function ModalRoot({ isOpen, onClose, children, size = "md", className }: ModalRootProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <ModalContext value={{ onClose }}>
      <ViewTransition enter="scale-in" exit="scale-out" default="none">
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}>
          <div
            className={clsx(
              "relative w-full mx-4 bg-[var(--color-bg-page)] rounded-lg shadow-xl",
              SIZE_CLASSES[size],
              className
            )}
            onClick={(e) => e.stopPropagation()}>
            {children}
          </div>
        </div>
      </ViewTransition>
    </ModalContext>
  );
}

export function ModalHeader({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={clsx("flex items-center justify-between p-4 border-b border-[var(--color-brand-100)]", className)}>
      {children}
    </div>
  );
}

export function ModalTitle({ children, className }: { children: React.ReactNode; className?: string }) {
  return <h2 className={clsx("text-xl font-semibold text-[var(--color-text-default)]", className)}>{children}</h2>;
}

export function ModalClose({ className }: { className?: string }) {
  const { onClose } = useModalContext();
  return (
    <button
      type="button"
      onClick={onClose}
      className={clsx(
        "ml-auto p-1 text-[var(--color-text-muted)] hover:text-[var(--color-brand-400)] focus:outline-none focus:ring-2 focus:ring-[var(--color-brand-300)] rounded cursor-pointer",
        className
      )}
      aria-label="Close modal">
      <IconX size={20} stroke={1.75} aria-hidden="true" />
    </button>
  );
}

export function ModalBody({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={clsx("p-6 overflow-y-auto max-h-[80vh]", className)}>{children}</div>;
}

export function ModalFooter({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={clsx(
        "flex items-center justify-end gap-3 px-6 py-4 border-t border-[var(--color-brand-100)] bg-[var(--color-bg-muted)] rounded-b-lg",
        className
      )}>
      {children}
    </div>
  );
}

interface ModalProps extends ModalRootProps {
  title?: string;
  showCloseButton?: boolean;
  footer?: React.ReactNode;
}

function ModalBase({ title, showCloseButton = true, footer, children, ...rootProps }: ModalProps) {
  return (
    <ModalRoot {...rootProps}>
      {(title || showCloseButton) && (
        <ModalHeader>
          {title && <ModalTitle>{title}</ModalTitle>}
          {showCloseButton && <ModalClose />}
        </ModalHeader>
      )}
      <ModalBody>{children}</ModalBody>
      {footer && <ModalFooter>{footer}</ModalFooter>}
    </ModalRoot>
  );
}

export const Modal = Object.assign(ModalBase, {
  Root: ModalRoot,
  Header: ModalHeader,
  Title: ModalTitle,
  Close: ModalClose,
  Body: ModalBody,
  Footer: ModalFooter,
});

export default Modal;
