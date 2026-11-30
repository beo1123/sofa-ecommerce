"use client";

import React, { ViewTransition } from "react";
import { IconX } from "@tabler/icons-react";
import { formatVndCompact } from "@/lib/format";
import { useCatalogFilter } from "./CatalogFilterProvider";

export function CatalogActiveChips() {
  const { state, actions, meta } = useCatalogFilter();

  if (!meta.hasActiveFilters) return null;

  return (
    <ViewTransition enter="fade-in" exit="fade-out" default="none">
      <div className="flex flex-wrap items-center gap-1.5">
        {meta.activeCategoryObj && (
          <button
            type="button"
            onClick={() => actions.applyFilter({ category: "" })}
            className="inline-flex items-center gap-1 rounded-[20px] bg-brand-50 px-2.5 py-1 text-xs font-medium text-brand-400 cursor-pointer">
            <span>Danh mục: {meta.activeCategoryObj.name}</span>
            <IconX size={13} stroke={1.75} />
          </button>
        )}
        {state.material && (
          <button
            type="button"
            onClick={() => actions.applyFilter({ material: "" })}
            className="inline-flex items-center gap-1 rounded-[20px] bg-brand-50 px-2.5 py-1 text-xs font-medium text-brand-400 cursor-pointer">
            <span>Chất liệu: {state.material}</span>
            <IconX size={13} stroke={1.75} />
          </button>
        )}
        {state.color && (
          <button
            type="button"
            onClick={() => actions.applyFilter({ color: "" })}
            className="inline-flex items-center gap-1.5 rounded-[20px] bg-brand-50 px-2.5 py-1 text-xs font-medium text-brand-400 cursor-pointer">
            <span
              className="h-3 w-3 shrink-0 rounded-full border border-brand-200"
              style={{ backgroundColor: meta.activeColorBg }}
            />
            <span>Màu: {meta.activeColorLabel}</span>
            <IconX size={13} stroke={1.75} />
          </button>
        )}
        {(state.priceMin > meta.priceBounds.min || state.priceMax < meta.priceBounds.max) && (
          <button
            type="button"
            onClick={() =>
              actions.applyFilter({
                priceMin: meta.priceBounds.min,
                priceMax: meta.priceBounds.max,
              })
            }
            className="inline-flex items-center gap-1 rounded-[20px] bg-brand-50 px-2.5 py-1 text-xs font-medium text-brand-400 cursor-pointer">
            <span>
              Giá: {formatVndCompact(state.priceMin)} – {formatVndCompact(state.priceMax)}
            </span>
            <IconX size={13} stroke={1.75} />
          </button>
        )}
      </div>
    </ViewTransition>
  );
}
