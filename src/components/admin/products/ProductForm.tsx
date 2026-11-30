"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import clsx from "clsx";
import {
  IconArrowLeft,
  IconCheck,
  IconFileDescription,
  IconPhoto,
  IconRuler2,
  IconSearch,
  IconStar,
  IconTag,
} from "@tabler/icons-react";
import Button from "@/components/ui/Button";
import StatusBadge from "@/components/ui/StatusBadge";
import type { SerializedCategoryOption, SerializedProductDetail } from "@/components/admin/products/types";
import { ProductFormProvider, useProductForm, type ProductTabId } from "./form/ProductFormContext";
import { BasicInfoTab } from "./form/BasicInfoTab";
import { PricingVariantsTab } from "./form/PricingVariantsTab";
import { DimensionsTab } from "./form/DimensionsTab";
import { ImagesTab } from "./form/ImagesTab";
import { SeoTab } from "./form/SeoTab";
import { ReviewsTab } from "./form/ReviewsTab";

export interface ProductFormData {
  title: string;
  slug: string;
  shortDescription?: string;
  description?: string;
  status: string;
  categoryId?: number;
  height?: string;
  width?: string;
  customizationNote?: string;
}

interface ProductFormProps {
  initialProduct?: SerializedProductDetail | null;
  categories: SerializedCategoryOption[];
}

function ProductFormShell() {
  const router = useRouter();
  const { state, actions, meta } = useProductForm();

  const tabs: Array<{
    id: ProductTabId;
    label: string;
    icon: React.ComponentType<{ size?: number; stroke?: number }>;
    badge?: number;
  }> = [
    { id: "basic", label: "Cơ bản", icon: IconFileDescription },
    {
      id: "pricing",
      label: "Giá & Biến thể",
      icon: IconTag,
      badge: state.variants.filter((v) => v.name.trim()).length,
    },
    { id: "dimensions", label: "Kích thước", icon: IconRuler2 },
    { id: "images", label: "Hình ảnh", icon: IconPhoto, badge: state.images.length },
    { id: "seo", label: "SEO", icon: IconSearch },
    {
      id: "reviews",
      label: "Đánh giá",
      icon: IconStar,
      badge: meta.pendingReviewsCount || undefined,
    },
  ];

  return (
    <form onSubmit={actions.handleSubmit} className="space-y-5">
      {/* Top sticky action bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-[12px] border border-brand-100 bg-bg-muted px-4 py-3">
        <div className="flex items-center gap-3">
          <Link
            href="/admin/products"
            className="inline-flex h-8 w-8 items-center justify-center rounded-[8px] border border-brand-100 bg-bg-page text-brand-400 transition-colors hover:border-brand-200 hover:bg-brand-50"
            aria-label="Quay lại danh sách sản phẩm">
            <IconArrowLeft size={16} stroke={1.75} />
          </Link>
          <div>
            <h2 className="text-base font-bold text-brand-400">
              {meta.isEditing ? `Chỉnh sửa: ${state.title || "Sản phẩm"}` : "Thêm sản phẩm mới"}
            </h2>
            <p className="text-xs text-text-muted">
              {state.workshopCode ? `Mã xưởng ${state.workshopCode} · ` : ""}
              {state.slug ? `/san-pham/${state.slug}` : "Chưa có đường dẫn"}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <StatusBadge domain="product" status={state.status} />
          <Button type="button" variant="ghost" size="sm" onClick={() => router.push("/admin/products")}>
            Hủy
          </Button>
          <Button
            type="submit"
            variant="primary"
            size="sm"
            loading={state.saving}
            leftIcon={<IconCheck size={16} stroke={1.75} />}>
            {meta.isEditing ? "Lưu thay đổi" : "Tạo sản phẩm"}
          </Button>
        </div>
      </div>

      {state.errorMessage && (
        <div role="alert" className="rounded-[8px] border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {state.errorMessage}
        </div>
      )}

      {state.successMessage && (
        <div
          role="status"
          className="rounded-[8px] border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
          {state.successMessage}
        </div>
      )}

      {/* Tab navigation */}
      <div
        role="tablist"
        aria-label="Các mục thông tin sản phẩm"
        className="flex flex-wrap gap-1 border-b border-brand-100">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const active = state.activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => actions.setActiveTab(tab.id)}
              className={clsx(
                "inline-flex items-center gap-1.5 border-b-2 px-4 py-2.5 text-sm font-medium transition-colors cursor-pointer",
                active
                  ? "border-brand-400 text-brand-400 bg-brand-50/50 rounded-t-[8px]"
                  : "border-transparent text-text-muted hover:text-brand-400 hover:bg-brand-50/30 rounded-t-[8px]"
              )}>
              <Icon size={16} stroke={1.75} />
              <span>{tab.label}</span>
              {tab.badge !== undefined && tab.badge > 0 && (
                <span className="rounded-[20px] bg-brand-50 px-1.5 py-0.5 text-[11px] font-semibold text-brand-400">
                  {tab.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {state.activeTab === "basic" && <BasicInfoTab />}
      {state.activeTab === "pricing" && <PricingVariantsTab />}
      {state.activeTab === "dimensions" && <DimensionsTab />}
      {state.activeTab === "images" && <ImagesTab />}
      {state.activeTab === "seo" && <SeoTab />}
      {state.activeTab === "reviews" && <ReviewsTab />}
    </form>
  );
}

export default function ProductForm({ initialProduct = null, categories }: ProductFormProps) {
  return (
    <ProductFormProvider initialProduct={initialProduct} categories={categories}>
      <ProductFormShell />
    </ProductFormProvider>
  );
}
