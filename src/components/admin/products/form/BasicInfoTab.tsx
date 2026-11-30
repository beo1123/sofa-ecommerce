"use client";

import React from "react";
import dynamic from "next/dynamic";
import clsx from "clsx";
import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import type { ProductStatus } from "@/lib/prisma";
import { useProductForm } from "./ProductFormContext";

const TiptapBodyEditor = dynamic(() => import("@/components/admin/articles/TiptapBodyEditor"), {
  ssr: false,
  loading: () => <div className="h-64 animate-pulse rounded-[8px] border border-brand-100 bg-bg-muted" />,
});

const PRODUCT_STATUS_OPTIONS: Array<{ value: ProductStatus; label: string }> = [
  { value: "PUBLISHED", label: "Đang hiển thị" },
  { value: "DRAFT", label: "Bản nháp" },
  { value: "ARCHIVED", label: "Lưu trữ" },
];

export function BasicInfoTab() {
  const { state, actions, meta } = useProductForm();

  return (
    <div className="rounded-[12px] border border-brand-100 bg-bg-page p-5 space-y-5">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <Input
          label="Mã xưởng (Workshop Code)"
          value={state.workshopCode}
          onChange={(e) => actions.setWorkshopCode(e.target.value)}
          placeholder="VD: PGG-01, PGB-03"
          helperText="Tự gợi ý PGG- / PGB- theo danh mục, có thể sửa tự do"
          fullWidth
        />

        <Select
          label="Danh mục"
          value={state.categoryId}
          onChange={(e) => actions.handleCategoryChange(e.target.value)}
          options={meta.categoryOptions}
          fullWidth
        />

        <div>
          <span className="block text-sm font-medium text-text-default mb-1.5">Trạng thái hiển thị</span>
          <div className="grid grid-cols-3 gap-1.5">
            {PRODUCT_STATUS_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => actions.setStatus(opt.value)}
                className={clsx(
                  "h-10 rounded-[8px] border text-xs font-medium transition-colors cursor-pointer",
                  state.status === opt.value
                    ? "border-brand-400 bg-brand-50 text-brand-400"
                    : "border-brand-100 bg-bg-page text-text-muted hover:border-brand-200"
                )}>
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <Input
          label="Tên sản phẩm"
          required
          value={state.title}
          onChange={(e) => actions.handleTitleChange(e.target.value)}
          placeholder="VD: Sofa góc chữ L bọc da Microfiber Ý PGG-01"
          fullWidth
        />

        <Input
          label="Đường dẫn (Slug)"
          required
          value={state.slug}
          onChange={(e) => actions.setSlug(e.target.value)}
          placeholder="sofa-goc-chu-l-pgg-01"
          helperText="Tự động tạo từ tên sản phẩm"
          fullWidth
        />
      </div>

      <div>
        <label htmlFor="product-short-desc" className="block text-sm font-medium text-text-default mb-1.5">
          Mô tả ngắn
        </label>
        <textarea
          id="product-short-desc"
          rows={3}
          value={state.shortDescription}
          onChange={(e) => actions.setShortDescription(e.target.value)}
          placeholder="Tóm tắt ngắn nổi bật: khung gỗ dầu tự nhiên, nệm D40 chống xẹp..."
          className="block w-full rounded-[8px] border border-brand-100 bg-bg-page px-3 py-2 text-sm text-text-default placeholder:text-text-muted/70 transition-colors hover:border-brand-200 focus:border-brand-300 focus:outline-none focus:ring-[3px] focus:ring-brand-50"
        />
      </div>

      <div>
        <div className="mb-1.5 flex items-center justify-between gap-2">
          <span className="block text-sm font-medium text-text-default">Mô tả chi tiết sản phẩm</span>
          <span className="text-[11px] text-text-muted">Hỗ trợ soạn thảo trực quan & mã HTML</span>
        </div>
        <TiptapBodyEditor
          key={meta.initialProductId ?? "new"}
          initialHtml={state.description}
          folder={`products/${state.slug || "draft"}`}
          placeholder="Mô tả chi tiết cấu tạo khung, đệm, bề mặt da/vải, hướng dẫn bảo quản và chính sách bảo hành xưởng..."
          onChange={({ html }) => actions.setDescription(html === "<p></p>" ? "" : html)}
        />
      </div>
    </div>
  );
}
