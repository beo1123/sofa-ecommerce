"use client";

import React from "react";
import { IconMapPin, IconPhone, IconRuler2, IconUser } from "@tabler/icons-react";
import Badge from "@/components/ui/Badge";
import StatusBadge from "@/components/ui/StatusBadge";
import WorkshopStatusPopover from "@/components/admin/orders/WorkshopStatusPopover";
import { formatDateVi, formatVnd } from "@/lib/format";
import { formatDimensionsMeters } from "@/lib/dimensions";
import type { WorkshopStatus } from "@/lib/workshop-types";
import type { SerializedAdminOrder } from "@/components/admin/orders/types";

interface OrderFinancialSummaryProps {
  order: SerializedAdminOrder;
  onOrderPatched: (orderId: number, updater: (prev: SerializedAdminOrder) => SerializedAdminOrder) => void;
}

export function OrderFinancialSummary({ order, onOrderPatched }: OrderFinancialSummaryProps) {
  const remainingAmount = Math.max(0, order.total - order.depositPaid);

  return (
    <>
      {/* 1. Status & Financials */}
      <section className="rounded-[12px] border border-brand-100 bg-bg-muted p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="text-xs font-medium text-text-muted">Tiến độ xưởng:</span>
            <WorkshopStatusPopover
              orderId={order.id}
              currentStatus={order.workshopStatus}
              onUpdated={(next: WorkshopStatus) =>
                onOrderPatched(order.id, (prev) => ({
                  ...prev,
                  workshopStatus: next,
                }))
              }
            />
          </div>

          <div className="flex items-center gap-1.5">
            <Badge variant="muted">{order.paymentMethod}</Badge>
            <StatusBadge domain="order" status={order.status} />
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2.5 border-t border-brand-100 pt-3">
          <div className="rounded-[8px] border border-brand-100 bg-bg-page p-2.5">
            <p className="text-[11px] text-text-muted">Tổng đơn</p>
            <p className="mt-0.5 text-sm font-bold text-brand-400">{formatVnd(order.total)}</p>
          </div>
          <div className="rounded-[8px] border border-brand-100 bg-bg-page p-2.5">
            <p className="text-[11px] text-text-muted">Đã cọc</p>
            <p className="mt-0.5 text-sm font-bold text-green-700">{formatVnd(order.depositPaid)}</p>
          </div>
          <div className="rounded-[8px] border border-brand-100 bg-bg-page p-2.5">
            <p className="text-[11px] text-text-muted">Còn lại</p>
            <p className="mt-0.5 text-sm font-bold text-brand-300">{formatVnd(remainingAmount)}</p>
          </div>
        </div>
      </section>

      {/* 2. Customer & Order items */}
      <section className="rounded-[12px] border border-brand-100 bg-bg-page p-4 space-y-3">
        <h3 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-brand-300">
          <IconUser size={15} stroke={1.75} />
          <span>Thông tin khách hàng & Sản phẩm</span>
        </h3>

        <div className="space-y-1.5 text-sm">
          <div className="flex items-center justify-between gap-2">
            <span className="font-semibold text-text-default">{order.recipientName}</span>
            <a
              href={`tel:${order.phone}`}
              className="inline-flex items-center gap-1 text-xs font-medium text-brand-300 hover:text-brand-400">
              <IconPhone size={14} stroke={1.75} />
              {order.phone}
            </a>
          </div>
          {order.email && <p className="text-xs text-text-muted">{order.email}</p>}
          <p className="flex items-start gap-1.5 text-xs text-text-muted">
            <IconMapPin size={14} stroke={1.75} className="mt-0.5 shrink-0" />
            <span>
              {order.line1}, {order.city}, {order.province}
            </span>
          </p>
        </div>

        <div className="rounded-[8px] border border-brand-100 bg-bg-muted px-3 py-2.5 text-xs space-y-1">
          <div className="flex items-center gap-1.5 font-medium text-brand-400">
            <IconRuler2 size={14} stroke={1.75} />
            <span>
              Kích thước:{" "}
              {order.isCustomSize
                ? `Đặt riêng (${formatDimensionsMeters(order.customWidthCm, order.customDepthCm, order.customHeightCm) ?? "Theo yêu cầu"})`
                : "Tiêu chuẩn"}
            </span>
          </div>
          <p className="text-text-muted">
            Chất liệu / Màu:{" "}
            <span className="text-text-default">
              {[order.materialChoice, order.colorChoice].filter(Boolean).join(" · ") || "Chưa ghi nhận"}
            </span>
          </p>
          <p className="text-text-muted">
            Ngày giao dự kiến:{" "}
            <span className="text-text-default">
              {formatDateVi(order.deliverDate ?? order.shipment?.scheduledDate)}
            </span>
          </p>
        </div>

        <ul className="divide-y divide-brand-100/60 border-t border-brand-100 pt-2">
          {order.items.map((item) => (
            <li key={item.id} className="flex items-start justify-between gap-3 py-2 text-xs">
              <div className="min-w-0">
                <p className="font-medium text-text-default">{item.name}</p>
                <p className="text-text-muted">
                  {[item.workshopCode, item.variantName, `SL: ${item.quantity}`].filter(Boolean).join(" · ")}
                </p>
              </div>
              <span className="shrink-0 font-semibold text-brand-400">{formatVnd(item.total)}</span>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
