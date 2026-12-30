"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { IconSearch } from "@tabler/icons-react";
import { ViewTransition, useEffect, useRef } from "react";
import { useSearchInfinite } from "@/hooks/products/useSearchInfinite";
import StoreProductCard from "@/components/store/StoreProductCard";
import type { StoreProductCardItem } from "@/components/store/types";
import Heading from "@/components/ui/Heading";
import Spinner from "@/components/ui/Spinner";
import Button from "@/components/ui/Button";

function mapSearchItemToCard(product: any): StoreProductCardItem {
  return {
    id: Number(product.id) || 0,
    workshopCode: product.workshopCode ?? null,
    title: product.title ?? "",
    slug: product.slug ?? "",
    categorySlug: product.category?.slug ?? null,
    categoryName: product.category?.name ?? null,
    primaryImageUrl: product.primaryImage?.url ?? null,
    primaryImageAlt: product.primaryImage?.alt ?? product.title ?? "",
    minPrice: typeof product.priceMin === "number" ? product.priceMin : null,
    materialOptions: [],
    colorOptions: [],
    allowCustomSize: true,
    createdAt: "",
  };
}

export default function SearchPage() {
  const params = useSearchParams();
  const query = params.get("q") || "";

  const { data, isLoading, fetchNextPage, hasNextPage, isFetchingNextPage } = useSearchInfinite(query, { perPage: 12 });

  const loadMoreRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!loadMoreRef.current) return;

    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && hasNextPage) {
        fetchNextPage();
      }
    });

    observer.observe(loadMoreRef.current);
    return () => observer.disconnect();
  }, [hasNextPage, fetchNextPage]);

  const items = data?.pages.flatMap((p) => p.items) ?? [];
  const totalCount = data?.pages?.[0]?.meta?.total ?? items.length;

  return (
    <div className="py-6 lg:py-8 space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-brand-100 pb-5">
        <div>
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-text-muted">
            <Link href="/" className="hover:text-brand-300">
              Trang chủ
            </Link>
            <span>/</span>
            <span className="font-medium text-brand-400">Tìm kiếm</span>
          </nav>
          <Heading level={1} className="mt-2 text-text-default">
            {query ? `Kết quả cho “${query}”` : "Tìm kiếm mẫu sofa"}
          </Heading>
          {!isLoading && (
            <p className="mt-1 text-sm text-text-muted">
              Tìm thấy <span className="font-semibold tabular-nums text-brand-400">{totalCount}</span> mẫu phù hợp
            </p>
          )}
        </div>

        <Link
          href="/san-pham"
          className="inline-flex h-10 shrink-0 items-center rounded-[8px] border border-brand-200 bg-bg-page px-4 text-sm font-medium text-brand-400 transition-colors hover:bg-brand-50">
          Xem tất cả sản phẩm
        </Link>
      </div>

      {isLoading && (
        <div className="flex justify-center py-20">
          <Spinner />
        </div>
      )}

      {!isLoading && items.length === 0 && (
        <div className="rounded-xl border border-brand-100 bg-bg-muted px-6 py-14 text-center space-y-3">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-brand-100 bg-bg-page text-brand-300">
            <IconSearch size={22} stroke={1.75} />
          </div>
          <h2 className="text-lg font-semibold text-text-default">Không tìm thấy mẫu sofa khớp với “{query}”</h2>
          <p className="mx-auto max-w-md text-sm text-text-muted">
            Hãy thử từ khóa ngắn gọn hơn (ví dụ: sofa góc, sofa băng, PGG) hoặc xem toàn bộ bộ sưu tập tại xưởng.
          </p>
          <div className="pt-2">
            <Link href="/san-pham">
              <Button size="md">Xem tất cả sản phẩm</Button>
            </Link>
          </div>
        </div>
      )}

      {items.length > 0 && (
        <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
          {items.map((product: any, idx: number) => (
            <ViewTransition key={product.id ?? idx}>
              <div className="cv-auto">
                <StoreProductCard product={mapSearchItemToCard(product)} enableSharedTransition />
              </div>
            </ViewTransition>
          ))}
        </div>
      )}

      {/* Spinner load more */}
      <div ref={loadMoreRef} className="flex justify-center py-8">
        {isFetchingNextPage && <Spinner />}
      </div>
    </div>
  );
}
