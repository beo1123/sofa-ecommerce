"use client";

import React, { ViewTransition, addTransitionType, startTransition, useState } from "react";
import clsx from "clsx";
import { IconArmchair, IconChevronLeft, IconChevronRight } from "@tabler/icons-react";
import { SafeImage } from "@/components/ui/SafeImage";
import type { StoreProductDetailData } from "./ProductConfiguratorProvider";

interface ProductGalleryProps {
  title: string;
  slug: string;
  images: StoreProductDetailData["images"];
}

export function ProductGallery({ title, slug, images }: ProductGalleryProps) {
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const activeImage = images[activeImageIdx] ?? images[0] ?? null;

  const navigateImage = (nextIdx: number, direction: "next" | "prev" | "jump") => {
    startTransition(() => {
      if (direction === "next") addTransitionType("gallery-next");
      else if (direction === "prev") addTransitionType("gallery-prev");
      setActiveImageIdx(nextIdx);
    });
  };

  return (
    <div className="space-y-3">
      {/* Main Image */}
      <ViewTransition name={`product-image-${slug}`} share="morph" default="none">
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[12px] border border-brand-100 bg-brand-50">
          {activeImage ? (
            <ViewTransition
              key={activeImage.id}
              enter={{
                "gallery-next": "slide-from-right",
                "gallery-prev": "slide-from-left",
                default: "fade-in",
              }}
              exit={{
                "gallery-next": "slide-to-left",
                "gallery-prev": "slide-to-right",
                default: "fade-out",
              }}
              default="none">
              <SafeImage
                src={activeImage.url}
                alt={activeImage.alt || title}
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover"
                priority
              />
            </ViewTransition>
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-brand-200">
              <IconArmchair size={42} stroke={1.5} />
              <span className="text-xs">Chưa có hình ảnh sản phẩm</span>
            </div>
          )}

          {images.length > 1 && (
            <>
              <button
                type="button"
                aria-label="Ảnh trước"
                onClick={() => navigateImage((activeImageIdx - 1 + images.length) % images.length, "prev")}
                className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-9 w-9 items-center justify-center rounded-full border border-brand-100 bg-bg-page/90 text-brand-400 transition-colors hover:bg-bg-page cursor-pointer">
                <IconChevronLeft size={18} stroke={1.75} />
              </button>
              <button
                type="button"
                aria-label="Ảnh tiếp theo"
                onClick={() => navigateImage((activeImageIdx + 1) % images.length, "next")}
                className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-9 w-9 items-center justify-center rounded-full border border-brand-100 bg-bg-page/90 text-brand-400 transition-colors hover:bg-bg-page cursor-pointer">
                <IconChevronRight size={18} stroke={1.75} />
              </button>
              <span className="absolute bottom-3 right-3 rounded-[20px] bg-bg-page/90 px-2.5 py-1 text-xs font-medium text-brand-400">
                {activeImageIdx + 1} / {images.length}
              </span>
            </>
          )}
        </div>
      </ViewTransition>

      {/* Thumbnail Strip */}
      {images.length > 1 && (
        <div className="grid grid-cols-4 gap-2.5 sm:grid-cols-5">
          {images.map((img, idx) => (
            <button
              key={img.id}
              type="button"
              onClick={() => navigateImage(idx, idx > activeImageIdx ? "next" : idx < activeImageIdx ? "prev" : "jump")}
              aria-label={`Xem ảnh ${idx + 1}`}
              className={clsx(
                "relative aspect-[4/3] overflow-hidden rounded-[8px] border bg-brand-50 transition-all cursor-pointer",
                idx === activeImageIdx
                  ? "border-brand-400 ring-2 ring-brand-50"
                  : "border-brand-100 hover:border-brand-200 opacity-80 hover:opacity-100"
              )}>
              <SafeImage
                src={img.url}
                alt={img.alt || `${title} ${idx + 1}`}
                fill
                sizes="120px"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
