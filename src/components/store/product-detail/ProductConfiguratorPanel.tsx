"use client";

import React, { ViewTransition, startTransition } from "react";
import Link from "next/link";
import clsx from "clsx";
import { IconBrandWhatsapp, IconCheck, IconPhone, IconRuler2, IconShieldCheck, IconStar } from "@tabler/icons-react";
import Input from "@/components/ui/Input";
import { formatVnd } from "@/lib/format";
import { formatColorLabel, getSwatchDedupeKey, isLightColorSwatch, resolveColorSwatch } from "@/lib/color-swatch";
import { useProductConfigurator } from "./ProductConfiguratorProvider";

const HOTLINE_TEL = "tel:0932111620";
const ZALO_URL = "https://zalo.me/0932111620";

export function ProductConfiguratorPanel() {
  const { state, actions, meta } = useProductConfigurator();
  const { product, selectedMaterial, availableColors, activeColorKey, activeColorName, activeVariant, estimatedPrice } =
    meta;

  const showComparePrice =
    activeVariant?.compareAtPrice != null &&
    activeVariant.compareAtPrice > 0 &&
    estimatedPrice !== null &&
    activeVariant.compareAtPrice > estimatedPrice;

  return (
    <aside className="space-y-5 lg:sticky lg:top-20 lg:col-span-5 lg:row-span-2">
      <div className="rounded-[12px] border border-brand-100 bg-bg-page p-5 sm:p-6 space-y-5">
        {/* Code + Title + Price */}
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            {product.workshopCode ? (
              <p className="text-xs font-medium text-text-muted">Mã xưởng: {product.workshopCode}</p>
            ) : (
              <span className="text-xs text-text-muted">Xưởng Sofa Phạm Gia</span>
            )}

            {meta.avgRating && (
              <a
                href="#danh-gia"
                className="inline-flex items-center gap-1 text-xs font-medium text-brand-300 hover:text-brand-400">
                <IconStar size={14} stroke={1.75} />
                <span>
                  {meta.avgRating} ({product.reviews.length} đánh giá)
                </span>
              </a>
            )}
          </div>

          <h1 className="text-2xl font-bold leading-snug tracking-[-0.01em] text-text-default">{product.title}</h1>

          <div className="flex flex-wrap items-baseline gap-2.5 pt-1">
            <p className="text-xl font-bold tabular-nums text-brand-400">
              {estimatedPrice !== null
                ? product.materialOptions.length > 0 && selectedMaterial
                  ? formatVnd(estimatedPrice)
                  : `Giá từ ${formatVnd(estimatedPrice)}`
                : "Liên hệ báo giá"}
            </p>
            {showComparePrice && activeVariant?.compareAtPrice ? (
              <span className="text-sm tabular-nums text-text-muted line-through">
                {formatVnd(activeVariant.compareAtPrice)}
              </span>
            ) : null}
          </div>
        </div>

        {/* Configurator */}
        <div className="space-y-4 rounded-[12px] border border-brand-100 bg-bg-muted p-4">
          {/* Size select */}
          <div>
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wide text-brand-400">
                <IconRuler2 size={14} stroke={1.75} />
                <span>Kích thước</span>
              </span>
              <span className="text-[11px] text-text-muted">{meta.defaultDimensionLabel}</span>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => startTransition(() => actions.setSizeMode("standard"))}
                className={clsx(
                  "rounded-[8px] border px-3 py-2 text-left text-xs font-medium transition-colors cursor-pointer",
                  state.sizeMode === "standard"
                    ? "border-brand-400 bg-brand-50 text-brand-400"
                    : "border-brand-100 bg-bg-page text-text-default hover:border-brand-200"
                )}>
                <p className="font-semibold">Tiêu chuẩn</p>
                <p className="mt-0.5 text-[11px] text-text-muted truncate">{meta.defaultDimensionLabel}</p>
              </button>

              <button
                type="button"
                disabled={!product.allowCustomSize}
                onClick={() => startTransition(() => actions.setSizeMode("custom"))}
                className={clsx(
                  "rounded-[8px] border px-3 py-2 text-left text-xs font-medium transition-colors",
                  !product.allowCustomSize
                    ? "border-brand-100/60 bg-bg-page/50 text-text-muted/60 cursor-not-allowed"
                    : state.sizeMode === "custom"
                      ? "border-brand-400 bg-brand-50 text-brand-400 cursor-pointer"
                      : "border-brand-100 bg-bg-page text-text-default hover:border-brand-200 cursor-pointer"
                )}>
                <p className="font-semibold">Đặt riêng</p>
                <p className="mt-0.5 text-[11px] text-text-muted">
                  {product.allowCustomSize ? "Theo diện tích phòng" : "Chỉ có size chuẩn"}
                </p>
              </button>
            </div>

            {state.sizeMode === "custom" && product.allowCustomSize && (
              <ViewTransition enter="fade-in" exit="fade-out" default="none">
                <div className="mt-3 grid grid-cols-3 gap-2">
                  <Input
                    label="Dài (m)"
                    type="number"
                    step="0.05"
                    min={0.6}
                    max={6}
                    inputSize="sm"
                    fullWidth
                    value={state.customWidth}
                    onChange={(e) => actions.setCustomWidth(e.target.value)}
                    placeholder="2.6"
                  />
                  <Input
                    label="Sâu (m)"
                    type="number"
                    step="0.05"
                    min={0.5}
                    max={3}
                    inputSize="sm"
                    fullWidth
                    value={state.customDepth}
                    onChange={(e) => actions.setCustomDepth(e.target.value)}
                    placeholder="0.9"
                  />
                  <Input
                    label="Cao (m)"
                    type="number"
                    step="0.05"
                    min={0.4}
                    max={1.5}
                    inputSize="sm"
                    fullWidth
                    value={state.customHeight}
                    onChange={(e) => actions.setCustomHeight(e.target.value)}
                    placeholder="0.85"
                  />
                </div>
              </ViewTransition>
            )}
          </div>

          {/* Material select */}
          {product.materialOptions.length > 0 && (
            <div>
              <span className="block text-xs font-semibold uppercase tracking-wide text-brand-400 mb-2">
                Chất liệu bọc
              </span>
              <div className="flex flex-wrap gap-1.5">
                {product.materialOptions.map((mat, idx) => {
                  const active = idx === state.selectedMaterialIdx;
                  return (
                    <button
                      key={mat.label}
                      type="button"
                      onClick={() => actions.setSelectedMaterialIdx(idx)}
                      className={clsx(
                        "rounded-[8px] border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer",
                        active
                          ? "border-brand-400 bg-brand-400 text-white"
                          : "border-brand-100 bg-bg-page text-text-default hover:border-brand-300"
                      )}>
                      <span>{mat.label}</span>
                      {mat.priceDelta !== 0 && (
                        <span className="ml-1 opacity-85">
                          ({mat.priceDelta > 0 ? "+" : ""}
                          {formatVnd(mat.priceDelta)})
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Color swatch row */}
          {availableColors.length > 0 && (
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold uppercase tracking-wide text-brand-400">Màu sắc</span>
                <span className="text-xs font-medium text-brand-300">{activeColorName}</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {availableColors.map((swatch) => {
                  const key = getSwatchDedupeKey(swatch);
                  const active = key === activeColorKey;
                  const swatchBg = resolveColorSwatch(swatch.hex);
                  const label = formatColorLabel(swatch.name);
                  const isLight = isLightColorSwatch(swatchBg) || isLightColorSwatch(swatch.name);
                  return (
                    <button
                      key={key}
                      type="button"
                      title={label}
                      aria-label={`Chọn màu ${label}`}
                      aria-pressed={active}
                      onClick={() => actions.setSelectedColorKey(key)}
                      className={clsx(
                        "flex h-8 w-8 items-center justify-center rounded-full border transition-transform hover:scale-105 cursor-pointer focus:outline-none focus-visible:ring-[3px] focus-visible:ring-brand-50",
                        active ? "border-brand-400 ring-2 ring-brand-300 ring-offset-2" : "border-brand-200"
                      )}
                      style={{ backgroundColor: swatchBg }}>
                      {active && (
                        <IconCheck size={14} stroke={2.5} className={isLight ? "text-brand-400" : "text-white"} />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        <p className="text-xs italic text-text-muted">
          * {product.priceNote || "Giá cuối phụ thuộc kích thước và chất liệu thực tế."}
        </p>

        {/* Primary CTAs */}
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          <a
            href={ZALO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-[8px] bg-brand-400 px-4 text-sm font-semibold text-white transition-colors hover:bg-brand-300 focus:outline-none focus-visible:ring-[3px] focus-visible:ring-brand-50">
            <IconBrandWhatsapp size={18} stroke={1.75} />
            <span>Nhắn tư vấn Zalo</span>
          </a>

          <a
            href={HOTLINE_TEL}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-[8px] border border-brand-300 bg-bg-page px-4 text-sm font-semibold text-brand-400 transition-colors hover:bg-brand-50 focus:outline-none focus-visible:ring-[3px] focus-visible:ring-brand-50">
            <IconPhone size={18} stroke={1.75} />
            <span>Gọi Mr. Giang</span>
          </a>
        </div>

        <div className="text-center">
          <Link
            href={`/lien-he?note=${encodeURIComponent(meta.consultQueryNote)}`}
            className="text-xs font-medium text-brand-300 underline-offset-4 hover:text-brand-400 hover:underline">
            Gửi yêu cầu báo giá chi tiết theo cấu hình vừa chọn →
          </Link>
        </div>

        {/* Warranty mini-table */}
        <div className="overflow-hidden rounded-[12px] border border-brand-100">
          <div className="flex items-center gap-1.5 border-b border-brand-100 bg-bg-muted px-3.5 py-2.5 text-xs font-semibold text-brand-400">
            <IconShieldCheck size={15} stroke={1.75} />
            <span>Chính sách bảo hành tại xưởng</span>
          </div>
          <table className="w-full border-collapse text-xs">
            <tbody className="divide-y divide-brand-100/70">
              <tr>
                <td className="bg-bg-muted/40 px-3.5 py-2 font-medium text-text-muted">Khung gỗ tự nhiên</td>
                <td className="px-3.5 py-2 text-right font-semibold text-brand-400">{meta.warranty.frame}</td>
              </tr>
              <tr>
                <td className="bg-bg-muted/40 px-3.5 py-2 font-medium text-text-muted">Bề mặt da / vải</td>
                <td className="px-3.5 py-2 text-right font-semibold text-brand-400">{meta.warranty.surface}</td>
              </tr>
              <tr>
                <td className="bg-bg-muted/40 px-3.5 py-2 font-medium text-text-muted">Đệm mút & lò xo</td>
                <td className="px-3.5 py-2 text-right font-semibold text-brand-400">{meta.warranty.cushion}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <p className="text-sm leading-relaxed text-text-muted">
          Đặt cọc 30% khi chốt kích thước và mẫu da/vải tại xưởng; thanh toán 70% còn lại sau khi kiểm tra & giao lắp
          hoàn thiện tận nhà tại TP.HCM.
        </p>
      </div>
    </aside>
  );
}
