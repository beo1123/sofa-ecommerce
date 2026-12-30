import React, { ViewTransition } from "react";
import Link from "next/link";
import { IconArmchair } from "@tabler/icons-react";
import Badge from "@/components/ui/Badge";
import { SafeImage } from "@/components/ui/SafeImage";
import { formatVnd } from "@/lib/format";
import { formatColorLabel, getSwatchDedupeKey, resolveColorSwatch } from "@/lib/color-swatch";
import type { StoreProductCardItem } from "@/components/store/types";

interface StoreProductCardProps {
  product: StoreProductCardItem;
  enableSharedTransition?: boolean;
}

export default function StoreProductCard({ product, enableSharedTransition = true }: StoreProductCardProps) {
  const imageNode = product.primaryImageUrl ? (
    <SafeImage
      src={product.primaryImageUrl}
      alt={product.primaryImageAlt || product.title}
      fill
      sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
      className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
    />
  ) : (
    <div className="flex h-full w-full flex-col items-center justify-center gap-1 text-brand-200">
      <IconArmchair size={28} stroke={1.5} aria-hidden="true" />
      <span className="text-[11px]">Sofa Phạm Gia</span>
    </div>
  );

  return (
    <Link
      href={`/san-pham/${product.slug}`}
      prefetch={true}
      transitionTypes={["nav-forward"]}
      className="group flex flex-col overflow-hidden rounded-xl border border-brand-100 bg-bg-page transition-colors duration-150 hover:border-brand-300 focus:outline-none focus-visible:ring-[3px] focus-visible:ring-brand-50">
      {/* Image: aspect 4/3 on bg-brand-50 */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-brand-50">
        {enableSharedTransition && product.primaryImageUrl ? (
          <ViewTransition name={`product-image-${product.slug}`} share="morph" default="none">
            {imageNode}
          </ViewTransition>
        ) : (
          imageNode
        )}

        {product.workshopCode && (
          <span className="absolute left-2 top-2 inline-flex items-center rounded-md bg-bg-page/90 px-2 py-0.5 text-[11px] font-medium text-brand-400 backdrop-blur-xs">
            {product.workshopCode}
          </span>
        )}
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-2.5 sm:p-3.5">
        <div className="flex items-center justify-between gap-1.5 text-[11px] text-text-muted">
          <span className="truncate">{product.categoryName ?? "Sofa xưởng"}</span>
          {product.allowCustomSize && <span className="hidden sm:inline shrink-0 text-brand-300">Đặt theo size</span>}
        </div>

        <h3 className="mt-1 line-clamp-2 text-[13px] sm:text-sm font-semibold leading-snug text-text-default transition-colors group-hover:text-brand-400">
          {product.title}
        </h3>

        <p className="mt-1.5 sm:mt-2 text-[13px] sm:text-sm font-bold tabular-nums text-brand-400">
          {product.minPrice !== null ? `Giá từ ${formatVnd(product.minPrice)}` : "Liên hệ báo giá"}
        </p>

        {/* Material chips + real color swatches */}
        {(product.materialOptions.length > 0 || product.colorOptions.length > 0) && (
          <div className="mt-auto space-y-2 pt-2.5 sm:pt-3">
            {product.materialOptions.length > 0 && (
              <div className="hidden sm:flex flex-wrap gap-1">
                {product.materialOptions.slice(0, 2).map((mat) => (
                  <Badge key={mat.label} variant="muted" className="text-[11px]">
                    {mat.label}
                  </Badge>
                ))}
                {product.materialOptions.length > 2 && (
                  <Badge variant="neutral" className="text-[11px]">
                    +{product.materialOptions.length - 2}
                  </Badge>
                )}
              </div>
            )}

            {product.colorOptions.length > 0 && (
              <div className="flex items-center gap-1.5" aria-label="Màu sắc có sẵn">
                {product.colorOptions.slice(0, 5).map((swatch) => (
                  <span
                    key={getSwatchDedupeKey(swatch)}
                    title={formatColorLabel(swatch.name)}
                    style={{ backgroundColor: resolveColorSwatch(swatch.hex) }}
                    className="h-3 w-3 sm:h-3.5 sm:w-3.5 shrink-0 rounded-full border border-brand-200"
                  />
                ))}
                {product.colorOptions.length > 5 && (
                  <span className="text-[11px] font-medium text-text-muted">+{product.colorOptions.length - 5}</span>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </Link>
  );
}
