"use client";

import React from "react";
import { IconAdjustmentsHorizontal } from "@tabler/icons-react";
import Select from "@/components/ui/Select";
import { useCatalogFilter, type StoreSortKey } from "./CatalogFilterProvider";

const SORT_OPTIONS: Array<{ value: StoreSortKey; label: string }> = [
  { value: "newest", label: "Mới nhất" },
  { value: "price_asc", label: "Giá thấp đến cao" },
  { value: "price_desc", label: "Giá cao đến thấp" },
];

export function CatalogToolbar() {
  const { state, actions, meta } = useCatalogFilter();

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-[12px] border border-brand-100 bg-bg-muted px-4 py-3">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => actions.setMobileFilterOpen(true)}
          className="inline-flex h-8 items-center gap-1.5 rounded-[8px] border border-brand-200 bg-bg-page px-3 text-xs font-medium text-brand-400 lg:hidden cursor-pointer">
          <IconAdjustmentsHorizontal size={15} stroke={1.75} />
          <span>Bộ lọc</span>
        </button>

        <p className="text-xs text-text-muted">
          Tìm thấy <span className="font-semibold text-brand-400">{meta.filteredProducts.length}</span> mẫu sofa
        </p>
      </div>

      <div className="flex items-center gap-2">
        <span className="text-xs text-text-muted hidden sm:inline">Sắp xếp:</span>
        <div className="w-44">
          <Select
            aria-label="Sắp xếp sản phẩm"
            value={state.sort}
            onChange={(e) => actions.applyFilter({ sort: e.target.value as StoreSortKey })}
            selectSize="sm"
            fullWidth
            options={SORT_OPTIONS}
          />
        </div>
      </div>
    </div>
  );
}
