"use client";

import React, { useEffect, useState } from "react";
import { IconExternalLink, IconPrinter } from "@tabler/icons-react";
import Drawer from "@/components/ui/Drawer";
import Button from "@/components/ui/Button";
import { formatDateTimeVi } from "@/lib/format";
import type { SerializedAdminOrder } from "@/components/admin/orders/types";
import { OrderFinancialSummary } from "./detail/OrderFinancialSummary";
import { OrderShipmentSection } from "./detail/OrderShipmentSection";
import { OrderDepositsSection } from "./detail/OrderDepositsSection";
import { OrderStatusHistorySection } from "./detail/OrderStatusHistorySection";
import { OrderInternalNoteSection } from "./detail/OrderInternalNoteSection";

interface OrderDetailDrawerProps {
  order: SerializedAdminOrder | null;
  onClose: () => void;
  onOrderPatched: (orderId: number, updater: (prev: SerializedAdminOrder) => SerializedAdminOrder) => void;
}

export default function OrderDetailDrawer({ order, onClose, onOrderPatched }: OrderDetailDrawerProps) {
  const [printingPdf, setPrintingPdf] = useState(false);
  const [pdfError, setPdfError] = useState<string | null>(null);

  useEffect(() => {
    setPdfError(null);
  }, [order?.id]);

  const handlePrintInvoice = async () => {
    if (!order) return;
    setPrintingPdf(true);
    setPdfError(null);

    try {
      const response = await fetch(`/api/admin/orders/${order.id}/invoice`, {
        method: "POST",
      });
      const data = await response.json();

      if (!response.ok || !data?.ok) {
        setPdfError(data?.error ?? "Không thể xuất hóa đơn PDF");
        setPrintingPdf(false);
        return;
      }

      onOrderPatched(order.id, (prev) => ({
        ...prev,
        invoiceUrl: data.invoiceUrl,
      }));

      window.open(data.streamUrl ?? data.invoiceUrl, "_blank", "noopener,noreferrer");
    } catch {
      setPdfError("Lỗi kết nối khi tạo hóa đơn PDF");
    } finally {
      setPrintingPdf(false);
    }
  };

  return (
    <Drawer.Root open={Boolean(order)} onClose={onClose} widthClassName="w-full max-w-[520px]">
      {order && (
        <>
          <Drawer.Header>
            <div className="min-w-0 flex-1">
              <Drawer.Title>{`Đơn hàng ${order.orderNumber}`}</Drawer.Title>
              <Drawer.Subtitle>{`Tạo lúc ${formatDateTimeVi(order.createdAt)}`}</Drawer.Subtitle>
            </div>
            <Drawer.Close />
          </Drawer.Header>

          <Drawer.Body>
            <div className="space-y-6">
              <OrderFinancialSummary order={order} onOrderPatched={onOrderPatched} />
              <OrderShipmentSection order={order} onOrderPatched={onOrderPatched} />
              <OrderDepositsSection order={order} onOrderPatched={onOrderPatched} />
              <OrderStatusHistorySection statusHistory={order.statusHistory} />
              <OrderInternalNoteSection
                orderId={order.id}
                initialNote={order.internalNote}
                onOrderPatched={onOrderPatched}
              />
            </div>
          </Drawer.Body>

          <Drawer.Footer>
            <div className="space-y-2">
              {pdfError && <p className="text-xs text-red-600">{pdfError}</p>}
              <div className="flex flex-wrap items-center justify-between gap-2">
                {order.invoiceUrl ? (
                  <a
                    href={`/api/admin/orders/${order.id}/invoice`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium text-brand-300 hover:text-brand-400 hover:underline">
                    <IconExternalLink size={14} stroke={1.75} />
                    <span>Xem hóa đơn đã lưu</span>
                  </a>
                ) : (
                  <span className="text-xs text-text-muted">Chưa xuất file hóa đơn PDF</span>
                )}

                <div className="flex items-center gap-2">
                  <Button variant="ghost" size="sm" onClick={onClose}>
                    Đóng
                  </Button>
                  <Button
                    variant="primary"
                    size="sm"
                    loading={printingPdf}
                    leftIcon={<IconPrinter size={16} stroke={1.75} />}
                    onClick={handlePrintInvoice}>
                    In hóa đơn PDF
                  </Button>
                </div>
              </div>
            </div>
          </Drawer.Footer>
        </>
      )}
    </Drawer.Root>
  );
}
