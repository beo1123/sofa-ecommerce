"use client";

import React from "react";
import clsx from "clsx";
import { IconCheck, IconChevronDown, IconChevronUp, IconFilterOff } from "@tabler/icons-react";
import Button from "@/components/ui/Button";
import { formatVnd, formatVndCompact } from "@/lib/format";
import {
  formatColorLabel,
  getSwatchDedupeKey,
  getSwatchFilterValue,
  isLightColorSwatch,
  isSwatchMatch,
  resolveColorSwatch,
} from "@/lib/color-swatch";
import { useCatalogFilter } from "./CatalogFilterProvider";

export function CatalogFilterSidebar() {
  const { state, actions, meta } = useCatalogFilter();

  return (
    <div className="space-y-6">
      {/* 1. Category */}
      <div>
        <h3 className="text-xs font-semibold uppercase tracking-wider text-brand-400">Danh mục Sofa</h3>
        <ul className="mt-2.5 space-y-1">
          <li>
            <button
              type="button"
              onClick={() => actions.applyFilter({ category: "" })}
              className={clsx(
                "flex w-full items-center justify-between rounded-[8px] px-2.5 py-1.5 text-left text-sm transition-colors cursor-pointer",
                state.category === ""
                  ? "bg-brand-50 font-semibold text-brand-400"
                  : "text-text-default hover:bg-brand-50/60 hover:text-brand-400"
              )}>
              <span>Tất cả sản phẩm</span>
              <span className="text-xs text-text-muted">{meta.productsCount}</span>
            </button>
          </li>
          {meta.categories.map((cat) => {
            const active = state.category === cat.slug;
            return (
              <li key={cat.id}>
                <button
                  type="button"
                  onClick={() => actions.applyFilter({ category: active ? "" : cat.slug })}
                  className={clsx(
                    "flex w-full items-center justify-between rounded-[8px] px-2.5 py-1.5 text-left text-sm transition-colors cursor-pointer",
                    active
                      ? "bg-brand-50 font-semibold text-brand-400"
                      : "text-text-default hover:bg-brand-50/60 hover:text-brand-400"
                  )}>
                  <span className="truncate">{cat.name}</span>
                  <span className="text-xs text-text-muted">{cat.productCount}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* 2. Material */}
      {meta.allMaterials.length > 0 && (
        <div className="border-t border-brand-100 pt-5">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-brand-400">Chất liệu bọc</h3>
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {meta.allMaterials.map((mat) => {
              const active = state.material === mat;
              return (
                <button
                  key={mat}
                  type="button"
                  onClick={() => actions.applyFilter({ material: active ? "" : mat })}
                  className={clsx(
                    "rounded-[20px] border px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer",
                    active
                      ? "border-brand-400 bg-brand-400 text-white"
                      : "border-brand-100 bg-bg-page text-text-default hover:border-brand-300"
                  )}>
                  {mat}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* 3. Color swatch picker */}
      {meta.allColors.length > 0 && (
        <div className="border-t border-brand-100 pt-5">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-brand-400">Màu sắc</h3>
            {state.color && (
              <span className="inline-flex min-w-0 items-center gap-1.5 text-[11px] font-medium text-brand-300">
                <span
                  className="h-2.5 w-2.5 shrink-0 rounded-full border border-brand-200"
                  style={{ backgroundColor: meta.activeColorBg }}
                />
                <span className="truncate">{meta.activeColorLabel}</span>
              </span>
            )}
          </div>
          <div className="mt-3 grid grid-cols-5 gap-2.5">
            {meta.visibleColors.map((swatch) => {
              const active = isSwatchMatch(swatch, state.color);
              const swatchBg = resolveColorSwatch(swatch.hex);
              const label = formatColorLabel(swatch.name);
              const isLight = isLightColorSwatch(swatchBg) || isLightColorSwatch(swatch.name);
              return (
                <button
                  key={getSwatchDedupeKey(swatch)}
                  type="button"
                  title={label}
                  aria-label={`Chọn màu ${label}`}
                  aria-pressed={active}
                  onClick={() => actions.applyFilter({ color: active ? "" : getSwatchFilterValue(swatch) })}
                  className={clsx(
                    "relative flex h-7 w-7 items-center justify-center rounded-full border transition-transform hover:scale-105 cursor-pointer focus:outline-none focus-visible:ring-[3px] focus-visible:ring-brand-50",
                    active ? "border-brand-400 ring-2 ring-brand-300 ring-offset-2" : "border-brand-200"
                  )}
                  style={{ backgroundColor: swatchBg }}>
                  {active && <IconCheck size={14} stroke={2.5} className={isLight ? "text-brand-400" : "text-white"} />}
                </button>
              );
            })}
          </div>

          {meta.hiddenColorCount > 0 && (
            <button
              type="button"
              onClick={() => actions.setShowAllColors((prev) => !prev)}
              className="mt-3 inline-flex w-full items-center justify-center gap-1 rounded-[8px] border border-brand-100 bg-bg-page py-1.5 text-xs font-medium text-brand-400 transition-colors hover:border-brand-200 hover:bg-brand-50/60 cursor-pointer">
              {state.showAllColors ? (
                <>
                  <span>Thu gọn bảng màu</span>
                  <IconChevronUp size={14} stroke={1.75} />
                </>
              ) : (
                <>
                  <span>Xem thêm {meta.hiddenColorCount} màu</span>
                  <IconChevronDown size={14} stroke={1.75} />
                </>
              )}
            </button>
          )}
        </div>
      )}

      {/* 4. Price range slider */}
      {meta.priceBounds.max > meta.priceBounds.min && (
        <div className="border-t border-brand-100 pt-5 space-y-3">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-brand-400">Khoảng giá</h3>

          <div className="flex items-center justify-between text-xs font-semibold text-brand-300">
            <span>{formatVndCompact(state.priceMin)}</span>
            <span>–</span>
            <span>{formatVndCompact(state.priceMax)}</span>
          </div>

          <div className="space-y-2.5">
            <div>
              <label htmlFor="filter-price-min" className="block text-[11px] text-text-muted mb-1">
                Từ: {formatVnd(state.priceMin)}
              </label>
              <input
                id="filter-price-min"
                type="range"
                min={meta.priceBounds.min}
                max={meta.priceBounds.max}
                step={meta.stepSize}
                value={state.priceMin}
                onChange={(e) => {
                  const val = Math.min(Number(e.target.value), state.priceMax);
                  actions.applyFilter({ priceMin: val }, { debounceUrl: true });
                }}
                onPointerUp={actions.commitUrlSync}
                onKeyUp={actions.commitUrlSync}
                className="w-full accent-brand-400 cursor-pointer"
              />
            </div>

            <div>
              <label htmlFor="filter-price-max" className="block text-[11px] text-text-muted mb-1">
                Đến: {formatVnd(state.priceMax)}
              </label>
              <input
                id="filter-price-max"
                type="range"
                min={meta.priceBounds.min}
                max={meta.priceBounds.max}
                step={meta.stepSize}
                value={state.priceMax}
                onChange={(e) => {
                  const val = Math.max(Number(e.target.value), state.priceMin);
                  actions.applyFilter({ priceMax: val }, { debounceUrl: true });
                }}
                onPointerUp={actions.commitUrlSync}
                onKeyUp={actions.commitUrlSync}
                className="w-full accent-brand-400 cursor-pointer"
              />
            </div>
          </div>
        </div>
      )}

      {/* Reset button */}
      {meta.hasActiveFilters && (
        <div className="border-t border-brand-100 pt-4">
          <Button
            variant="outline"
            size="sm"
            fullWidth
            leftIcon={<IconFilterOff size={15} stroke={1.75} />}
            onClick={actions.resetFilters}>
            Xóa bộ lọc
          </Button>
        </div>
      )}
    </div>
  );
}
