"use client";

import React, { useEffect, useRef, useState } from "react";
import { IconNotes } from "@tabler/icons-react";
import { updateOrderInternalNoteAction } from "@/app/(admin)/admin/orders/actions";
import type { SerializedAdminOrder } from "@/components/admin/orders/types";

interface OrderInternalNoteSectionProps {
  orderId: number;
  initialNote: string | null;
  onOrderPatched: (orderId: number, updater: (prev: SerializedAdminOrder) => SerializedAdminOrder) => void;
}

export function OrderInternalNoteSection({ orderId, initialNote, onOrderPatched }: OrderInternalNoteSectionProps) {
  const [noteValue, setNoteValue] = useState(initialNote ?? "");
  const [noteSaveState, setNoteSaveState] = useState<"idle" | "saving" | "saved" | "error">("idle");
  const lastSavedNoteRef = useRef<string>(initialNote ?? "");

  useEffect(() => {
    const nextNote = initialNote ?? "";
    setNoteValue(nextNote);
    lastSavedNoteRef.current = nextNote;
    setNoteSaveState("idle");
  }, [orderId]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (noteValue === lastSavedNoteRef.current) return;

    const timer = setTimeout(async () => {
      setNoteSaveState("saving");
      const res = await updateOrderInternalNoteAction({
        orderId,
        internalNote: noteValue,
      });

      if (res.ok) {
        lastSavedNoteRef.current = noteValue;
        setNoteSaveState("saved");
        onOrderPatched(orderId, (prev) => ({
          ...prev,
          internalNote: noteValue.trim() === "" ? null : noteValue,
        }));
      } else {
        setNoteSaveState("error");
      }
    }, 700);

    return () => clearTimeout(timer);
  }, [noteValue, orderId, onOrderPatched]);

  return (
    <section className="rounded-[12px] border border-brand-100 bg-bg-page p-4 space-y-2">
      <div className="flex items-center justify-between gap-2">
        <label
          htmlFor="order-internal-note"
          className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-brand-300">
          <IconNotes size={15} stroke={1.75} />
          <span>Ghi chú nội bộ xưởng</span>
        </label>
        <span className="text-[11px] text-text-muted">
          {noteSaveState === "saving" && "Đang tự động lưu..."}
          {noteSaveState === "saved" && "Đã tự động lưu"}
          {noteSaveState === "error" && <span className="text-red-600">Lỗi lưu ghi chú</span>}
        </span>
      </div>

      <textarea
        id="order-internal-note"
        rows={4}
        value={noteValue}
        onChange={(e) => setNoteValue(e.target.value)}
        placeholder="Ghi chú cho thợ bọc, gỗ khung, lưu ý riêng của khách (tự động lưu sau khi ngừng gõ)..."
        className="block w-full rounded-[8px] border border-brand-100 bg-bg-page px-3 py-2 text-sm text-text-default placeholder:text-text-muted/70 transition-colors hover:border-brand-200 focus:border-brand-300 focus:outline-none focus:ring-[3px] focus:ring-brand-50"
      />
    </section>
  );
}
