"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import clsx from "clsx";
import StoreProductCard from "@/components/store/StoreProductCard";
import { formatDateVi } from "@/lib/format";
import { formatDescriptionHtml } from "@/lib/html-content";
import type { StoreProductCardItem } from "@/components/store/types";
import type { StoreProductDetailData } from "./ProductConfiguratorProvider";

export function ProductDescriptionSection({
  shortDescription,
  description,
}: {
  shortDescription: string | null;
  description: string | null;
}) {
  const descriptionHtml = useMemo(() => formatDescriptionHtml(description), [description]);

  if (!shortDescription && !descriptionHtml) return null;

  return (
    <section className="rounded-[12px] border border-brand-100 bg-bg-page p-5 sm:p-6 space-y-4">
      <h2 className="text-base font-semibold text-brand-400">Thông tin chi tiết sản phẩm</h2>
      {shortDescription && <p className="text-sm font-medium leading-relaxed text-text-default">{shortDescription}</p>}
      {descriptionHtml && (
        <div
          className={clsx(
            "tiptap-editor-content max-w-none break-words text-sm leading-relaxed text-text-default",
            "[&_h1]:mb-3 [&_h1]:mt-1 [&_h1]:text-xl [&_h1]:font-bold [&_h1]:leading-snug [&_h1]:text-brand-400 sm:[&_h1]:text-2xl",
            "[&_h2]:mb-2.5 [&_h2]:mt-6 [&_h2]:text-lg [&_h2]:font-bold [&_h2]:leading-snug [&_h2]:text-brand-400",
            "[&_h3]:mb-2 [&_h3]:mt-5 [&_h3]:text-base [&_h3]:font-semibold [&_h3]:text-brand-400",
            "[&_p]:my-2.5 [&_p]:leading-relaxed [&_p]:text-text-default",
            "[&_strong]:font-semibold [&_strong]:text-brand-400",
            "[&_ul]:my-3 [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-5",
            "[&_ol]:my-3 [&_ol]:list-decimal [&_ol]:space-y-1 [&_ol]:pl-5",
            "[&_li>p]:my-0.5",
            "[&_blockquote]:my-4 [&_blockquote]:rounded-r-[8px] [&_blockquote]:border-l-4 [&_blockquote]:border-brand-300 [&_blockquote]:bg-bg-muted [&_blockquote]:px-4 [&_blockquote]:py-2.5 [&_blockquote]:italic [&_blockquote]:text-text-muted",
            "[&_hr]:my-5 [&_hr]:border-brand-100",
            "[&_a]:font-medium [&_a]:text-brand-300 [&_a]:underline hover:[&_a]:text-brand-400",
            "[&_img]:my-4 [&_img]:h-auto [&_img]:max-w-full [&_img]:rounded-[12px] [&_img]:border [&_img]:border-brand-100"
          )}
          dangerouslySetInnerHTML={{ __html: descriptionHtml }}
        />
      )}
    </section>
  );
}

export function ProductReviewsSection({
  reviews,
  avgRating,
}: {
  reviews: StoreProductDetailData["reviews"];
  avgRating: string | null;
}) {
  return (
    <section id="danh-gia" className="rounded-[12px] border border-brand-100 bg-bg-page p-5 sm:p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-brand-100 pb-4">
        <div>
          <h2 className="text-lg font-bold text-brand-400">Đánh giá từ khách hàng ({reviews.length})</h2>
          <p className="mt-0.5 text-xs text-text-muted">
            Trải nghiệm thực tế của khách hàng đã đặt đóng mẫu sofa này tại Sofa Phạm Gia.
          </p>
        </div>

        {avgRating && (
          <div className="flex items-center gap-2 rounded-[12px] border border-brand-100 bg-bg-muted px-4 py-2">
            <span className="text-xl font-bold text-brand-400">{avgRating}</span>
            <div className="text-xs text-text-muted">
              <p className="font-semibold text-amber-700">★★★★★</p>
              <p>{reviews.length} đánh giá</p>
            </div>
          </div>
        )}
      </div>

      {reviews.length === 0 ? (
        <p className="py-6 text-center text-sm text-text-muted">Chưa có đánh giá công khai cho sản phẩm này.</p>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {reviews.map((rev) => (
            <article key={rev.id} className="rounded-[12px] border border-brand-100 bg-bg-muted p-4 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-semibold text-brand-400">{rev.authorName}</span>
                <span className="text-xs text-text-muted">{formatDateVi(rev.createdAt)}</span>
              </div>
              <p className="text-xs font-semibold text-amber-700">
                {"★".repeat(Math.max(1, Math.min(5, rev.rating)))}
                {"☆".repeat(Math.max(0, 5 - rev.rating))} ({rev.rating}/5)
              </p>
              {rev.title && <p className="text-sm font-semibold text-text-default">{rev.title}</p>}
              {rev.body && <p className="text-xs leading-relaxed text-text-muted">{rev.body}</p>}
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export function RelatedProductsSection({
  categorySlug,
  relatedProducts,
}: {
  categorySlug: string | null;
  relatedProducts: StoreProductCardItem[];
}) {
  if (relatedProducts.length === 0) return null;

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-lg font-bold text-brand-400">Mẫu sofa tương tự tại xưởng</h2>
        <Link
          href={categorySlug ? `/san-pham?category=${categorySlug}` : "/san-pham"}
          className="text-xs font-medium text-brand-300 hover:text-brand-400 hover:underline">
          Xem thêm →
        </Link>
      </div>

      <div className="grid grid-cols-[repeat(auto-fill,minmax(220px,1fr))] gap-4">
        {relatedProducts.map((rel) => (
          <StoreProductCard key={rel.id} product={rel} enableSharedTransition={false} />
        ))}
      </div>
    </section>
  );
}
