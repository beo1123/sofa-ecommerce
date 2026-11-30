"use client";

import React from "react";
import { IconPlus, IconTrash, IconX } from "@tabler/icons-react";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import { DEFAULT_SWATCH_HEX, DEFAULT_VARIANT_ATTRIBUTES_JSON, SOFA_COLOR_PRESETS } from "@/lib/sofa-presets";
import { resolveColorSwatch, toSixDigitHex } from "@/lib/color-swatch";
import { useProductForm } from "./ProductFormContext";

function extractColorFromAttributesJson(raw: string): { cssColor: string; pickerHex: string } | null {
  if (!raw.trim()) return null;
  try {
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    if (parsed && typeof parsed === "object" && typeof parsed.color === "string" && parsed.color.trim()) {
      const cssColor = resolveColorSwatch(parsed.color);
      const pickerHex = toSixDigitHex(parsed.color) ?? toSixDigitHex(cssColor) ?? DEFAULT_SWATCH_HEX;
      return { cssColor, pickerHex };
    }
  } catch {
    return null;
  }
  return null;
}

function setColorInAttributesJson(raw: string, nextHex: string): string {
  const upperHex = nextHex.toUpperCase();
  try {
    const parsed = raw.trim() ? (JSON.parse(raw) as Record<string, unknown>) : {};
    if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
      return JSON.stringify({ ...parsed, color: upperHex });
    }
  } catch {
    // Fallback to clean JSON object when current text is invalid JSON
  }
  return JSON.stringify({ color: upperHex, material: "Vải" });
}

export function PricingVariantsTab() {
  const { state, actions } = useProductForm();

  return (
    <div className="space-y-5">
      {/* Price note + ProductVariant table */}
      <section className="rounded-[12px] border border-brand-100 bg-bg-page p-5 space-y-4">
        <Input
          label="Ghi chú giá (hiển thị dưới giá trên trang chi tiết)"
          value={state.priceNote}
          onChange={(e) => actions.setPriceNote(e.target.value)}
          placeholder="Giá cuối phụ thuộc kích thước và chất liệu"
          fullWidth
        />

        <div className="flex items-center justify-between gap-2 pt-2">
          <div>
            <h3 className="text-sm font-semibold text-brand-400">Bảng biến thể sản phẩm (ProductVariant)</h3>
            <p className="text-xs text-text-muted">
              Giá thấp nhất trong danh sách sẽ hiển thị là &ldquo;Giá từ X đ&rdquo; ngoài cửa hàng.
            </p>
          </div>
          <Button
            type="button"
            variant="secondary"
            size="sm"
            leftIcon={<IconPlus size={15} stroke={1.75} />}
            onClick={actions.addVariantRow}>
            Thêm biến thể
          </Button>
        </div>

        <div className="overflow-x-auto rounded-[8px] border border-brand-100">
          <table className="w-full min-w-[760px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-brand-100 bg-bg-muted font-medium text-text-muted">
                <th className="px-3 py-2.5">Tên biến thể *</th>
                <th className="px-3 py-2.5">Giá bán (VND) *</th>
                <th className="px-3 py-2.5">Giá gốc (VND)</th>
                <th className="px-3 py-2.5">SKU Prefix</th>
                <th className="px-3 py-2.5">Attributes JSON</th>
                <th className="px-3 py-2.5 text-right">Xóa</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-100/60">
              {state.variants.map((variant, idx) => {
                const preview = extractColorFromAttributesJson(variant.attributesText);
                return (
                  <tr key={variant.id ?? `new-${idx}`}>
                    <td className="p-2">
                      <input
                        type="text"
                        value={variant.name}
                        onChange={(e) => actions.updateVariant(idx, { name: e.target.value })}
                        placeholder="VD: 2m6 / Da Microfiber / Nâu"
                        className="h-8 w-full rounded-[8px] border border-brand-100 bg-bg-page px-2.5 text-xs focus:border-brand-300 focus:outline-none focus:ring-[3px] focus:ring-brand-50"
                      />
                    </td>
                    <td className="p-2 w-36">
                      <input
                        type="number"
                        min={0}
                        step={100000}
                        value={variant.price}
                        onChange={(e) => actions.updateVariant(idx, { price: e.target.value })}
                        placeholder="16500000"
                        className="h-8 w-full rounded-[8px] border border-brand-100 bg-bg-page px-2.5 text-xs focus:border-brand-300 focus:outline-none focus:ring-[3px] focus:ring-brand-50"
                      />
                    </td>
                    <td className="p-2 w-36">
                      <input
                        type="number"
                        min={0}
                        step={100000}
                        value={variant.compareAtPrice}
                        onChange={(e) => actions.updateVariant(idx, { compareAtPrice: e.target.value })}
                        placeholder="19000000"
                        className="h-8 w-full rounded-[8px] border border-brand-100 bg-bg-page px-2.5 text-xs focus:border-brand-300 focus:outline-none focus:ring-[3px] focus:ring-brand-50"
                      />
                    </td>
                    <td className="p-2 w-32">
                      <input
                        type="text"
                        value={variant.skuPrefix}
                        onChange={(e) => actions.updateVariant(idx, { skuPrefix: e.target.value })}
                        placeholder="PGG01-26"
                        className="h-8 w-full rounded-[8px] border border-brand-100 bg-bg-page px-2.5 text-xs focus:border-brand-300 focus:outline-none focus:ring-[3px] focus:ring-brand-50"
                      />
                    </td>
                    <td className="p-2">
                      <div className="flex items-center gap-2">
                        <label
                          title={preview ? `Màu hiện tại: ${preview.cssColor} (bấm để chọn màu)` : "Bấm để chọn mã màu"}
                          style={{ backgroundColor: preview ? preview.cssColor : "var(--color-bg-muted)" }}
                          className="relative h-6 w-6 shrink-0 cursor-pointer overflow-hidden rounded-full border border-brand-200 transition-transform hover:scale-105">
                          <input
                            type="color"
                            aria-label={`Chọn màu cho biến thể ${variant.name || idx + 1}`}
                            value={preview?.pickerHex ?? DEFAULT_SWATCH_HEX}
                            onChange={(e) =>
                              actions.updateVariant(idx, {
                                attributesText: setColorInAttributesJson(variant.attributesText, e.target.value),
                              })
                            }
                            className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                          />
                        </label>
                        <input
                          type="text"
                          value={variant.attributesText}
                          onChange={(e) => actions.updateVariant(idx, { attributesText: e.target.value })}
                          placeholder={DEFAULT_VARIANT_ATTRIBUTES_JSON}
                          className="h-8 w-full rounded-[8px] border border-brand-100 bg-bg-page px-2.5 font-mono text-[11px] focus:border-brand-300 focus:outline-none focus:ring-[3px] focus:ring-brand-50"
                        />
                      </div>
                    </td>
                    <td className="p-2 text-right">
                      <button
                        type="button"
                        onClick={() => actions.removeVariant(idx)}
                        aria-label="Xóa biến thể"
                        className="inline-flex h-8 w-8 items-center justify-center rounded-[8px] border border-brand-100 text-red-600 hover:border-red-300 hover:bg-red-50 cursor-pointer">
                        <IconTrash size={14} stroke={1.75} />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Material Options & Color Swatches Builder */}
      <section className="rounded-[12px] border border-brand-100 bg-bg-page p-5 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h3 className="text-sm font-semibold text-brand-400">Cấu hình Chất liệu & Bảng màu (materialOptions)</h3>
            <p className="text-xs text-text-muted">
              Dùng cho bộ lọc danh sách sản phẩm và bộ chọn cấu hình trên trang chi tiết.
            </p>
          </div>
          <Button
            type="button"
            variant="secondary"
            size="sm"
            leftIcon={<IconPlus size={15} stroke={1.75} />}
            onClick={actions.addMaterialOption}>
            Thêm chất liệu
          </Button>
        </div>

        {state.materialOptions.length === 0 ? (
          <div className="rounded-[8px] border border-dashed border-brand-100 bg-bg-muted px-4 py-6 text-center text-xs text-text-muted">
            Chưa có tùy chọn chất liệu (VD: Vải bố chống thấm, Da Hàn Quốc, Da Microfiber Ý, Da bò thật...).
          </div>
        ) : (
          <div className="space-y-3">
            {state.materialOptions.map((mat, matIdx) => (
              <div key={matIdx} className="rounded-[12px] border border-brand-100 bg-bg-muted p-4 space-y-3">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-12 sm:items-end">
                  <div className="sm:col-span-6">
                    <Input
                      label="Tên chất liệu"
                      inputSize="sm"
                      fullWidth
                      value={mat.label}
                      onChange={(e) => actions.updateMaterialOption(matIdx, { label: e.target.value })}
                      placeholder="VD: Da Microfiber Ý"
                    />
                  </div>
                  <div className="sm:col-span-4">
                    <Input
                      label="Chênh lệch giá (VND)"
                      type="number"
                      step={100000}
                      inputSize="sm"
                      fullWidth
                      value={String(mat.priceDelta)}
                      onChange={(e) =>
                        actions.updateMaterialOption(matIdx, {
                          priceDelta: Number(e.target.value) || 0,
                        })
                      }
                      placeholder="0"
                    />
                  </div>
                  <div className="sm:col-span-2 flex justify-end">
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => actions.removeMaterialOption(matIdx)}
                      leftIcon={<IconTrash size={14} stroke={1.75} />}>
                      Xóa
                    </Button>
                  </div>
                </div>

                {/* Swatches */}
                <div className="space-y-2 border-t border-brand-100 pt-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-medium text-brand-400">Bảng màu ({mat.colors.length})</span>
                    <div className="flex flex-wrap items-center gap-1.5">
                      {SOFA_COLOR_PRESETS.map((preset) => (
                        <button
                          key={preset.name}
                          type="button"
                          title={`Thêm nhanh ${preset.name}`}
                          onClick={() =>
                            actions.updateMaterialOption(matIdx, {
                              colors: [...mat.colors, { ...preset }],
                            })
                          }
                          className="inline-flex items-center gap-1 rounded-[20px] border border-brand-100 bg-bg-page px-2 py-0.5 text-[11px] text-text-muted hover:border-brand-300 cursor-pointer">
                          <span
                            className="h-2.5 w-2.5 rounded-full border border-brand-100"
                            style={{ backgroundColor: preset.hex }}
                          />
                          <span>{preset.name}</span>
                        </button>
                      ))}
                      <Button
                        type="button"
                        variant="outline"
                        size="xs"
                        onClick={() => actions.addColorToMaterial(matIdx)}
                        leftIcon={<IconPlus size={12} stroke={1.75} />}>
                        Màu tùy chỉnh
                      </Button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
                    {mat.colors.map((color, colorIdx) => (
                      <div
                        key={colorIdx}
                        className="flex items-center gap-2 rounded-[8px] border border-brand-100 bg-bg-page px-2.5 py-1.5">
                        <input
                          type="color"
                          value={color.hex}
                          onChange={(e) => actions.updateMaterialColor(matIdx, colorIdx, { hex: e.target.value })}
                          aria-label="Chọn mã màu"
                          className="h-6 w-6 shrink-0 cursor-pointer rounded border border-brand-100 bg-transparent p-0"
                        />
                        <input
                          type="text"
                          value={color.name}
                          onChange={(e) => actions.updateMaterialColor(matIdx, colorIdx, { name: e.target.value })}
                          placeholder="Tên màu"
                          className="min-w-0 flex-1 bg-transparent text-xs text-text-default focus:outline-none"
                        />
                        <button
                          type="button"
                          onClick={() => actions.removeMaterialColor(matIdx, colorIdx)}
                          aria-label="Xóa màu"
                          className="text-text-muted hover:text-red-600 cursor-pointer">
                          <IconX size={14} stroke={1.75} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
