"use client";

import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { IconCash, IconPlus } from "@tabler/icons-react";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import { formatDateTimeVi, formatVnd } from "@/lib/format";
import { depositFormSchema, type DepositFormValues } from "@/lib/validators/order";
import { addOrderDepositAction } from "@/app/(admin)/admin/orders/actions";
import type { SerializedAdminOrder } from "@/components/admin/orders/types";

const DEPOSIT_METHOD_OPTIONS = [
  { label: "Chuyển khoản ngân hàng", value: "Chuyển khoản" },
  { label: "Tiền mặt tại xưởng", value: "Tiền mặt" },
  { label: "VNPay", value: "VNPAY" },
  { label: "Momo / Ví điện tử", value: "Ví điện tử" },
];

interface OrderDepositsSectionProps {
  order: SerializedAdminOrder;
  onOrderPatched: (orderId: number, updater: (prev: SerializedAdminOrder) => SerializedAdminOrder) => void;
}

export function OrderDepositsSection({ order, onOrderPatched }: OrderDepositsSectionProps) {
  const [depositError, setDepositError] = useState<string | null>(null);
  const [depositSuccess, setDepositSuccess] = useState<string | null>(null);

  const depositForm = useForm<DepositFormValues>({
    resolver: zodResolver(depositFormSchema),
    defaultValues: {
      amount: "",
      method: "Chuyển khoản",
      note: "",
    },
  });

  useEffect(() => {
    setDepositError(null);
    setDepositSuccess(null);
    depositForm.reset({ amount: "", method: "Chuyển khoản", note: "" });
  }, [order.id]); // eslint-disable-line react-hooks/exhaustive-deps

  const handleAddDeposit = depositForm.handleSubmit(async (values) => {
    setDepositError(null);
    setDepositSuccess(null);

    const res = await addOrderDepositAction({
      orderId: order.id,
      amount: Number(values.amount),
      method: values.method || null,
      note: values.note || null,
    });

    if (!res.ok || !res.data) {
      setDepositError(res.error ?? "Thêm khoản cọc thất bại");
      return;
    }

    const { depositLog, depositPaid, workshopStatus } = res.data;
    onOrderPatched(order.id, (prev) => ({
      ...prev,
      depositPaid,
      workshopStatus,
      depositLogs: [depositLog, ...prev.depositLogs],
    }));

    depositForm.reset({
      amount: "",
      method: values.method || "Chuyển khoản",
      note: "",
    });
    setDepositSuccess(`Đã ghi nhận cọc ${formatVnd(depositLog.amount)}`);
  });

  return (
    <section className="rounded-[12px] border border-brand-100 bg-bg-page p-4 space-y-3">
      <div className="flex items-center justify-between gap-2">
        <h3 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-brand-300">
          <IconCash size={15} stroke={1.75} />
          <span>Lịch sử đặt cọc ({order.depositLogs.length})</span>
        </h3>
        <span className="text-xs font-semibold text-green-700">Tổng cọc: {formatVnd(order.depositPaid)}</span>
      </div>

      {order.depositLogs.length === 0 ? (
        <p className="rounded-[8px] border border-dashed border-brand-100 bg-bg-muted px-3 py-3 text-center text-xs text-text-muted">
          Chưa có lần đặt cọc nào được ghi nhận.
        </p>
      ) : (
        <ol className="space-y-2 border-l-2 border-brand-100 pl-3.5">
          {order.depositLogs.map((log) => (
            <li key={log.id} className="relative text-xs">
              <span className="absolute -left-[19px] top-1.5 h-2 w-2 rounded-full bg-brand-400" aria-hidden="true" />
              <div className="flex items-baseline justify-between gap-2">
                <span className="font-semibold text-brand-400">+{formatVnd(log.amount)}</span>
                <span className="text-[11px] text-text-muted">{formatDateTimeVi(log.createdAt)}</span>
              </div>
              <p className="text-text-muted">
                {[log.method, log.recordedBy ? `Bởi ${log.recordedBy}` : null].filter(Boolean).join(" · ")}
              </p>
              {log.note && <p className="mt-0.5 text-text-default">{log.note}</p>}
            </li>
          ))}
        </ol>
      )}

      <form onSubmit={handleAddDeposit} className="rounded-[8px] border border-brand-100 bg-bg-muted p-3 space-y-2.5">
        <p className="text-xs font-semibold text-brand-400">Ghi nhận đợt cọc mới</p>
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          <Input
            label="Số tiền (VND)"
            type="number"
            min={1000}
            step={100000}
            placeholder="VD: 5000000"
            inputSize="sm"
            fullWidth
            error={depositForm.formState.errors.amount?.message}
            {...depositForm.register("amount")}
          />
          <Select
            label="Hình thức"
            selectSize="sm"
            fullWidth
            options={DEPOSIT_METHOD_OPTIONS}
            {...depositForm.register("method")}
          />
        </div>

        <Input
          label="Ghi chú"
          placeholder="Cọc đợt 1 làm khung, CK Vietcombank..."
          inputSize="sm"
          fullWidth
          {...depositForm.register("note")}
        />

        <div className="flex items-center justify-between gap-2">
          <div className="text-xs">
            {depositError && <span className="text-red-600">{depositError}</span>}
            {depositSuccess && <span className="text-green-700">{depositSuccess}</span>}
          </div>
          <Button
            type="submit"
            variant="primary"
            size="sm"
            loading={depositForm.formState.isSubmitting}
            leftIcon={<IconPlus size={15} stroke={1.75} />}>
            Thêm cọc
          </Button>
        </div>
      </form>
    </section>
  );
}
