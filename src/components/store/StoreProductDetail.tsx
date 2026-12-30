"use client";

import React from "react";
import Link from "next/link";
import type { StoreProductCardItem } from "@/components/store/types";
import {
  ProductConfiguratorProvider,
  useProductConfigurator,
  type StoreProductDetailData,
} from "./product-detail/ProductConfiguratorProvider";
import { ProductGallery } from "./product-detail/ProductGallery";
import { ProductConfiguratorPanel } from "./product-detail/ProductConfiguratorPanel";
import {
  ProductDescriptionSection,
  ProductReviewsSection,
  RelatedProductsSection,
} from "./product-detail/ProductDetailsTabs";

export type { StoreProductDetailData };

interface StoreProductDetailProps {
  product: StoreProductDetailData;
  relatedProducts: StoreProductCardItem[];
}

function StoreProductDetailContent({ relatedProducts }: { relatedProducts: StoreProductCardItem[] }) {
  const { meta } = useProductConfigurator();
  const { product, avgRating } = meta;

  return (
    <div className="py-6 lg:py-8 space-y-12">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-text-muted">
        <Link href="/" className="hover:text-brand-300">
          Trang chủ
        </Link>
        <span>/</span>
        <Link href="/san-pham" transitionTypes={["nav-back"]} className="hover:text-brand-300">
          Sản phẩm
        </Link>
        {product.categoryName && product.categorySlug && (
          <>
            <span>/</span>
            <Link
              href={`/san-pham?category=${product.categorySlug}`}
              transitionTypes={["nav-back"]}
              className="hover:text-brand-300">
              {product.categoryName}
            </Link>
          </>
        )}
        <span>/</span>
        <span className="font-medium text-brand-400">{product.title}</span>
      </nav>

      {/* Main 2-column grid (Mobile: Gallery -> Configurator -> Description; Desktop: Gallery + Description | Sticky Configurator) */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-7">
          <ProductGallery title={product.title} slug={product.slug} images={product.images} />
        </div>

        <ProductConfiguratorPanel />

        <div className="lg:col-span-7">
          <ProductDescriptionSection shortDescription={product.shortDescription} description={product.description} />
        </div>
      </div>

      <ProductReviewsSection reviews={product.reviews} avgRating={avgRating} />
      <RelatedProductsSection categorySlug={product.categorySlug} relatedProducts={relatedProducts} />
    </div>
  );
}

export default function StoreProductDetail({ product, relatedProducts }: StoreProductDetailProps) {
  return (
    <ProductConfiguratorProvider product={product}>
      <StoreProductDetailContent relatedProducts={relatedProducts} />
    </ProductConfiguratorProvider>
  );
}
