"use client";

import React from "react";
import { IconPlus, IconTrash } from "@tabler/icons-react";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import { useProductForm } from "./ProductFormContext";

export function SeoTab() {
  const { state, actions, meta } = useProductForm();

  return (
    <div className="space-y-5">
      {/* SERP & Slug Preview */}
      <section className="rounded-[12px] border border-brand-100 bg-bg-muted p-5 space-y-2">
        <p className="text-xs font-semibold uppercase tracking-wide text-brand-300">Xem trước đường dẫn & SEO</p>
        <div className="rounded-[8px] border border-brand-100 bg-bg-page p-4 space-y-1">
          <p className="text-xs text-brand-300">https://sofaphamgia.com/san-pham/{state.slug || "ten-san-pham"}</p>
          <p className="text-base font-semibold text-brand-400">{meta.seoTitlePreview}</p>
          <p className="line-clamp-2 text-xs text-text-muted">{meta.seoDescPreview}</p>
        </div>
      </section>

      {/* Key-Value metadata editor */}
      <section className="rounded-[12px] border border-brand-100 bg-bg-page p-5 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h3 className="text-sm font-semibold text-brand-400">Trường Metadata JSON (Key – Value)</h3>
            <p className="text-xs text-text-muted">Lưu các khóa SEO và thông tin bổ sung vào `Product.metadata`.</p>
          </div>
          <Button
            type="button"
            variant="secondary"
            size="sm"
            leftIcon={<IconPlus size={15} stroke={1.75} />}
            onClick={() => actions.setMetadataRows((prev) => [...prev, { key: "", value: "" }])}>
            Thêm khóa
          </Button>
        </div>

        <div className="space-y-2.5">
          {state.metadataRows.map((row, idx) => (
            <div key={idx} className="grid grid-cols-1 gap-2 sm:grid-cols-12 sm:items-center">
              <div className="sm:col-span-4">
                <Input
                  value={row.key}
                  onChange={(e) =>
                    actions.setMetadataRows((prev) =>
                      prev.map((r, i) => (i === idx ? { ...r, key: e.target.value } : r))
                    )
                  }
                  placeholder="Khóa (VD: seoTitle, warrantyFrame)"
                  inputSize="sm"
                  fullWidth
                />
              </div>
              <div className="sm:col-span-7">
                <Input
                  value={row.value}
                  onChange={(e) =>
                    actions.setMetadataRows((prev) =>
                      prev.map((r, i) => (i === idx ? { ...r, value: e.target.value } : r))
                    )
                  }
                  placeholder="Giá trị"
                  inputSize="sm"
                  fullWidth
                />
              </div>
              <div className="sm:col-span-1 flex justify-end">
                <button
                  type="button"
                  onClick={() => actions.setMetadataRows((prev) => prev.filter((_, i) => i !== idx))}
                  aria-label="Xóa khóa metadata"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-[8px] border border-brand-100 text-red-600 hover:border-red-300 hover:bg-red-50 cursor-pointer">
                  <IconTrash size={14} stroke={1.75} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
