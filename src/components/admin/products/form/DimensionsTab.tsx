"use client";

import React from "react";
import Input from "@/components/ui/Input";
import { useProductForm } from "./ProductFormContext";

export function DimensionsTab() {
  const { state, actions } = useProductForm();

  return (
    <div className="rounded-[12px] border border-brand-100 bg-bg-page p-5 space-y-5">
      <div>
        <h3 className="text-sm font-semibold text-brand-400">Kích thước tiêu chuẩn (m)</h3>
        <p className="mt-0.5 text-xs text-text-muted">
          Thông số kích thước mặc định tính theo mét (VD: 2.6 m, 0.9 m, 0.85 m) hiển thị trong bộ cấu hình sản phẩm.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Input
          label="Chiều dài / Rộng (m)"
          type="number"
          step="0.05"
          min={0.2}
          max={10}
          value={state.defaultWidthM}
          onChange={(e) => actions.setDefaultWidthM(e.target.value)}
          placeholder="VD: 2.6"
          fullWidth
        />
        <Input
          label="Chiều sâu (m)"
          type="number"
          step="0.05"
          min={0.2}
          max={10}
          value={state.defaultDepthM}
          onChange={(e) => actions.setDefaultDepthM(e.target.value)}
          placeholder="VD: 0.9"
          fullWidth
        />
        <Input
          label="Chiều cao (m)"
          type="number"
          step="0.05"
          min={0.2}
          max={4}
          value={state.defaultHeightM}
          onChange={(e) => actions.setDefaultHeightM(e.target.value)}
          placeholder="VD: 0.85"
          fullWidth
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 rounded-[12px] border border-brand-100 bg-bg-muted p-4">
        <div>
          <p className="text-sm font-medium text-brand-400">Cho phép đặt đóng kích thước riêng (allowCustomSize)</p>
          <p className="mt-0.5 text-xs text-text-muted">
            Bật tùy chọn này để khách nhập kích thước riêng theo phòng khách trên trang sản phẩm.
          </p>
        </div>
        <label className="inline-flex items-center gap-2.5 text-sm font-medium text-brand-400 cursor-pointer">
          <input
            type="checkbox"
            checked={state.allowCustomSize}
            onChange={(e) => actions.setAllowCustomSize(e.target.checked)}
            className="h-5 w-5 rounded border-brand-200 accent-brand-400"
          />
          <span>{state.allowCustomSize ? "Đang bật" : "Đang tắt"}</span>
        </label>
      </div>

      {(state.defaultWidthM || state.defaultDepthM || state.defaultHeightM) && (
        <div className="rounded-[8px] border border-brand-100 bg-brand-50/50 px-4 py-3 text-xs text-brand-400">
          Hiển thị kích thước mẫu:{" "}
          <span className="font-semibold">
            {state.defaultWidthM || "—"} × {state.defaultDepthM || "—"} × {state.defaultHeightM || "—"} m
          </span>
        </div>
      )}
    </div>
  );
}
