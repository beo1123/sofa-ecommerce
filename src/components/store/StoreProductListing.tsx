"use client";

import React, { ViewTransition } from "react";
import Link from "next/link";
import Button from "@/components/ui/Button";
import Drawer from "@/components/ui/Drawer";
import StoreProductCard from "@/components/store/StoreProductCard";
import type { ProductColorOption } from "@/lib/workshop-types";
import type { StoreCategoryFilterItem, StoreProductCardItem } from "@/components/store/types";
import { CatalogFilterProvider, useCatalogFilter, type StoreSortKey } from "./catalog/CatalogFilterProvider";
import { CatalogFilterSidebar } from "./catalog/CatalogFilterSidebar";
import { CatalogToolbar } from "./catalog/CatalogToolbar";
import { CatalogActiveChips } from "./catalog/CatalogActiveChips";

export type { StoreSortKey };

interface StoreProductListingProps {
  products: StoreProductCardItem[];
  categories: StoreCategoryFilterItem[];
  allMaterials: string[];
  allColors: ProductColorOption[];
  priceBounds: { min: number; max: number };
  initialFilters: {
    category: string;
    material: string;
    color: string;
    priceMin: number;
    priceMax: number;
    sort: StoreSortKey;
  };
}

function StoreProductListingContent() {
  const { state, actions, meta } = useCatalogFilter();

  return (
    <div className="py-6 lg:py-8">
      {/* Breadcrumb + Heading */}
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4 border-b border-brand-100 pb-5">
        <div>
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-text-muted">
            <Link href="/" className="hover:text-brand-300">
              Trang chủ
            </Link>
            <span>/</span>
            <Link href="/san-pham" className="hover:text-brand-300">
              Sản phẩm
            </Link>
            {meta.activeCategoryObj && (
              <>
                <span>/</span>
                <span className="font-medium text-brand-400">{meta.activeCategoryObj.name}</span>
              </>
            )}
          </nav>

          <h1 className="mt-2 text-2xl font-bold tracking-[-0.015em] text-text-default sm:text-3xl">
            {meta.activeCategoryObj ? meta.activeCategoryObj.name : "Bộ sưu tập Sofa Phạm Gia"}
          </h1>
          <p className="mt-1 text-sm text-text-muted">
            Sản xuất trực tiếp tại xưởng TP.HCM — Tùy chỉnh kích thước, chất liệu da/vải và màu sắc theo phòng khách.
          </p>
        </div>

        <Link
          href="/lien-he"
          className="inline-flex h-10 shrink-0 items-center rounded-[8px] border border-brand-200 bg-bg-page px-4 text-sm font-medium text-brand-400 transition-colors hover:bg-brand-50">
          Đặt đóng kích thước riêng
        </Link>
      </div>

      {/* Main layout: 240px filter sidebar + grid */}
      <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
        <aside className="hidden w-[240px] shrink-0 rounded-[12px] border border-brand-100 bg-bg-muted p-4 lg:block">
          <CatalogFilterSidebar />
        </aside>

        <div className="min-w-0 flex-1 space-y-4">
          <CatalogToolbar />
          <CatalogActiveChips />

          <ViewTransition>
            {meta.filteredProducts.length === 0 ? (
              <div className="rounded-[12px] border border-brand-100 bg-bg-muted px-6 py-16 text-center space-y-3">
                <p className="text-base font-semibold text-brand-400">Không tìm thấy mẫu sofa phù hợp bộ lọc</p>
                <p className="mx-auto max-w-md text-xs text-text-muted">
                  Bạn có thể xóa bộ lọc để xem toàn bộ sản phẩm, hoặc gửi kích thước & mẫu mong muốn để xưởng Sofa Phạm
                  Gia báo giá trực tiếp.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
                  <Button variant="outline" size="sm" onClick={actions.resetFilters}>
                    Xóa bộ lọc
                  </Button>
                  <Link
                    href="/lien-he"
                    className="inline-flex h-8 items-center rounded-[8px] bg-brand-400 px-3.5 text-sm font-medium text-white hover:bg-brand-300">
                    Nhận tư vấn đặt đóng
                  </Link>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-4">
                {meta.filteredProducts.map((product) => (
                  <ViewTransition key={product.id}>
                    <div className="cv-auto">
                      <StoreProductCard product={product} />
                    </div>
                  </ViewTransition>
                ))}
              </div>
            )}
          </ViewTransition>
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      <Drawer.Root
        open={state.mobileFilterOpen}
        onClose={() => actions.setMobileFilterOpen(false)}
        side="left"
        widthClassName="w-[300px]">
        <Drawer.Header>
          <div className="min-w-0 flex-1">
            <Drawer.Title>Lọc sản phẩm</Drawer.Title>
            <Drawer.Subtitle>{meta.filteredProducts.length} mẫu phù hợp</Drawer.Subtitle>
          </div>
          <Drawer.Close />
        </Drawer.Header>
        <Drawer.Body>
          <CatalogFilterSidebar />
        </Drawer.Body>
      </Drawer.Root>
    </div>
  );
}

export default function StoreProductListing(props: StoreProductListingProps) {
  return (
    <CatalogFilterProvider {...props}>
      <StoreProductListingContent />
    </CatalogFilterProvider>
  );
}
