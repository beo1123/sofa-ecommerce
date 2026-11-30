"use client";

import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { IconCheck, IconTruckDelivery } from "@tabler/icons-react";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import StatusBadge from "@/components/ui/StatusBadge";
import { formatDateInputValue } from "@/lib/format";
import { SHIPMENT_STATUSES, SHIPMENT_STATUS_LABELS } from "@/lib/workshop-types";
import { shipmentFormSchema, type ShipmentFormValues } from "@/lib/validators/order";
import { upsertOrderShipmentAction } from "@/app/(admin)/admin/orders/actions";
import type { SerializedAdminOrder } from "@/components/admin/orders/types";

const SHIPMENT_STATUS_OPTIONS = SHIPMENT_STATUSES.map((s) => ({
  value: s,
  label: SHIPMENT_STATUS_LABELS[s],
}));

interface OrderShipmentSectionProps {
  order: SerializedAdminOrder;
  onOrderPatched: (orderId: number, updater: (prev: SerializedAdminOrder) => SerializedAdminOrder) => void;
}

export function OrderShipmentSection({ order, onOrderPatched }: OrderShipmentSectionProps) {
  const [shipmentMessage, setShipmentMessage] = useState<string | null>(null);
  const [shipmentError, setShipmentError] = useState<string | null>(null);

  const shipmentForm = useForm<ShipmentFormValues>({
    resolver: zodResolver(shipmentFormSchema),
    defaultValues: {
      scheduledDate: formatDateInputValue(order.shipment?.scheduledDate ?? order.deliverDate),
      driverName: order.shipment?.driverName ?? "",
      needsCrane: order.shipment?.needsCrane ?? false,
      buildingFloor:
        order.shipment?.buildingFloor !== null && order.shipment?.buildingFloor !== undefined
          ? String(order.shipment.buildingFloor)
          : "",
      hasElevator: order.shipment?.hasElevator ?? true,
      specialNote: order.shipment?.specialNote ?? "",
      status: order.shipment?.status ?? "scheduled",
    },
  });

  useEffect(() => {
    setShipmentMessage(null);
    setShipmentError(null);
    shipmentForm.reset({
      scheduledDate: formatDateInputValue(order.shipment?.scheduledDate ?? order.deliverDate),
      driverName: order.shipment?.driverName ?? "",
      needsCrane: order.shipment?.needsCrane ?? false,
      buildingFloor:
        order.shipment?.buildingFloor !== null && order.shipment?.buildingFloor !== undefined
          ? String(order.shipment.buildingFloor)
          : "",
      hasElevator: order.shipment?.hasElevator ?? true,
      specialNote: order.shipment?.specialNote ?? "",
      status: order.shipment?.status ?? "scheduled",
    });
  }, [order.id]); // eslint-disable-line react-hooks/exhaustive-deps

  const handleSaveShipment = shipmentForm.handleSubmit(async (values) => {
    setShipmentMessage(null);
    setShipmentError(null);

    const res = await upsertOrderShipmentAction({
      orderId: order.id,
      scheduledDate: values.scheduledDate || null,
      driverName: values.driverName || null,
      needsCrane: values.needsCrane,
      buildingFloor: values.buildingFloor.trim() === "" ? null : Number(values.buildingFloor),
      hasElevator: values.hasElevator,
      specialNote: values.specialNote || null,
      status: values.status,
    });

    if (!res.ok || !res.data) {
      setShipmentError(res.error ?? "Lưu vận chuyển thất bại");
      return;
    }

    const saved = res.data;
    onOrderPatched(order.id, (prev) => ({
      ...prev,
      shipment: saved.shipment,
      deliverDate: saved.deliverDate ?? prev.deliverDate,
    }));
    setShipmentMessage("Đã lưu thông tin vận chuyển");
  });

  return (
    <section className="rounded-[12px] border border-brand-100 bg-bg-page p-4 space-y-3">
      <div className="flex items-center justify-between gap-2">
        <h3 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-brand-300">
          <IconTruckDelivery size={15} stroke={1.75} />
          <span>Vận chuyển & Giao lắp</span>
        </h3>
        {order.shipment && <StatusBadge domain="shipment" status={order.shipment.status} />}
      </div>

      <form onSubmit={handleSaveShipment} className="space-y-3">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <Input
            label="Ngày hẹn giao"
            type="date"
            inputSize="sm"
            fullWidth
            {...shipmentForm.register("scheduledDate")}
          />
          <Select
            label="Trạng thái giao"
            selectSize="sm"
            fullWidth
            options={SHIPMENT_STATUS_OPTIONS}
            {...shipmentForm.register("status")}
          />
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <Input
            label="Tài xế / Tổ giao"
            placeholder="VD: Anh Hùng - Xe tải 2T"
            inputSize="sm"
            fullWidth
            {...shipmentForm.register("driverName")}
          />
          <Input
            label="Số tầng chung cư/nhà"
            placeholder="VD: 12"
            inputSize="sm"
            fullWidth
            error={shipmentForm.formState.errors.buildingFloor?.message}
            {...shipmentForm.register("buildingFloor")}
          />
        </div>

        <div className="flex flex-wrap items-center gap-5 pt-0.5 text-xs text-text-default">
          <label className="inline-flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              className="h-4 w-4 rounded border-brand-200 accent-brand-400"
              {...shipmentForm.register("hasElevator")}
            />
            <span>Có thang máy</span>
          </label>

          <label className="inline-flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              className="h-4 w-4 rounded border-brand-200 accent-brand-400"
              {...shipmentForm.register("needsCrane")}
            />
            <span>Cần xe cẩu / kéo dây</span>
          </label>
        </div>

        <Input
          label="Ghi chú giao hàng"
          placeholder="Hẻm nhỏ, khung giờ cấm tải, phí gửi xe..."
          inputSize="sm"
          fullWidth
          {...shipmentForm.register("specialNote")}
        />

        <div className="flex items-center justify-between gap-2 pt-1">
          <div className="text-xs">
            {shipmentError && <span className="text-red-600">{shipmentError}</span>}
            {shipmentMessage && (
              <span className="inline-flex items-center gap-1 text-green-700">
                <IconCheck size={14} stroke={1.75} />
                {shipmentMessage}
              </span>
            )}
          </div>
          <Button type="submit" variant="secondary" size="sm" loading={shipmentForm.formState.isSubmitting}>
            Lưu vận chuyển
          </Button>
        </div>
      </form>
    </section>
  );
}
