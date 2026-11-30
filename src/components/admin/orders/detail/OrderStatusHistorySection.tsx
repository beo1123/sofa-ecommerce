"use client";

import React from "react";
import { IconHistory } from "@tabler/icons-react";
import StatusBadge from "@/components/ui/StatusBadge";
import { formatDateTimeVi } from "@/lib/format";
import type { SerializedAdminOrder } from "@/components/admin/orders/types";

export function OrderStatusHistorySection({ statusHistory }: { statusHistory: SerializedAdminOrder["statusHistory"] }) {
  return (
    <section className="rounded-[12px] border border-brand-100 bg-bg-page p-4 space-y-3">
      <h3 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-brand-300">
        <IconHistory size={15} stroke={1.75} />
        <span>Lịch sử trạng thái thanh toán ({statusHistory.length})</span>
      </h3>

      {statusHistory.length === 0 ? (
        <p className="text-xs text-text-muted">Chưa có bản ghi chuyển trạng thái thanh toán.</p>
      ) : (
        <ol className="space-y-2.5 border-l-2 border-brand-100 pl-3.5">
          {statusHistory.map((item) => (
            <li key={item.id} className="relative text-xs">
              <span className="absolute -left-[19px] top-1.5 h-2 w-2 rounded-full bg-brand-200" aria-hidden="true" />
              <div className="flex flex-wrap items-center justify-between gap-1.5">
                <div className="flex items-center gap-1.5">
                  {item.fromStatus && (
                    <>
                      <StatusBadge domain="order" status={item.fromStatus} />
                      <span className="text-text-muted">→</span>
                    </>
                  )}
                  <StatusBadge domain="order" status={item.toStatus} />
                </div>
                <span className="text-[11px] text-text-muted">{formatDateTimeVi(item.createdAt)}</span>
              </div>
              {(item.note || item.actorName) && (
                <p className="mt-1 text-text-muted">
                  {[item.note, item.actorName ? `Bởi ${item.actorName}` : null].filter(Boolean).join(" · ")}
                </p>
              )}
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}
