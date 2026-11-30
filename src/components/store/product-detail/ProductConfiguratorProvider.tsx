"use client";

import React, { createContext, use, useMemo, useState } from "react";
import { cmToMetersInput, formatDimensionsMeters } from "@/lib/dimensions";
import { formatColorLabel, getSwatchDedupeKey } from "@/lib/color-swatch";
import type { ProductColorOption, ProductMaterialOption } from "@/lib/workshop-types";

export interface StoreProductDetailData {
  id: number;
  workshopCode: string | null;
  title: string;
  slug: string;
  shortDescription: string | null;
  description: string | null;
  priceNote: string | null;
  defaultWidthCm: number | null;
  defaultDepthCm: number | null;
  defaultHeightCm: number | null;
  allowCustomSize: boolean;
  categoryName: string | null;
  categorySlug: string | null;
  minPrice: number | null;
  images: Array<{ id: number; url: string; alt: string | null; isPrimary: boolean }>;
  variants: Array<{
    id: number;
    name: string;
    price: number;
    compareAtPrice: number | null;
    material?: string | null;
    colorKey?: string | null;
  }>;
  materialOptions: ProductMaterialOption[];
  colorOptions: ProductColorOption[];
  reviews: Array<{
    id: number;
    rating: number;
    title: string | null;
    body: string | null;
    authorName: string;
    createdAt: string;
  }>;
}

function getWarrantyByMaterial(materialLabel?: string): {
  frame: string;
  surface: string;
  cushion: string;
} {
  const lower = (materialLabel ?? "").toLowerCase();
  if (lower.includes("da bò") || lower.includes("da that") || lower.includes("da thật")) {
    return { frame: "5 năm", surface: "5 năm (da bò thật)", cushion: "3 năm" };
  }
  if (lower.includes("microfiber") || lower.includes("da ý") || lower.includes("da y")) {
    return { frame: "5 năm", surface: "3 năm (da Microfiber)", cushion: "3 năm" };
  }
  if (lower.includes("vải") || lower.includes("vai") || lower.includes("nỉ") || lower.includes("bố")) {
    return { frame: "5 năm", surface: "2 năm (vải/nỉ chống bám)", cushion: "3 năm" };
  }
  return { frame: "5 năm", surface: "2 – 3 năm theo chất liệu", cushion: "3 năm" };
}

interface ProductConfiguratorContextValue {
  state: {
    sizeMode: "standard" | "custom";
    customWidth: string;
    customDepth: string;
    customHeight: string;
    selectedMaterialIdx: number;
    selectedColorKey: string;
  };
  actions: {
    setSizeMode: React.Dispatch<React.SetStateAction<"standard" | "custom">>;
    setCustomWidth: React.Dispatch<React.SetStateAction<string>>;
    setCustomDepth: React.Dispatch<React.SetStateAction<string>>;
    setCustomHeight: React.Dispatch<React.SetStateAction<string>>;
    setSelectedMaterialIdx: React.Dispatch<React.SetStateAction<number>>;
    setSelectedColorKey: React.Dispatch<React.SetStateAction<string>>;
  };
  meta: {
    product: StoreProductDetailData;
    selectedMaterial: ProductMaterialOption | null;
    availableColors: ProductColorOption[];
    activeColorKey: string;
    activeColorName: string;
    activeVariant: StoreProductDetailData["variants"][number] | null;
    estimatedPrice: number | null;
    warranty: { frame: string; surface: string; cushion: string };
    defaultDimensionLabel: string;
    avgRating: string | null;
    consultQueryNote: string;
  };
}

const ProductConfiguratorContext = createContext<ProductConfiguratorContextValue | null>(null);

export function useProductConfigurator() {
  const ctx = use(ProductConfiguratorContext);
  if (!ctx) {
    throw new Error("useProductConfigurator must be used within <ProductConfiguratorProvider>.");
  }
  return ctx;
}

export function ProductConfiguratorProvider({
  product,
  children,
}: {
  product: StoreProductDetailData;
  children: React.ReactNode;
}) {
  const [sizeMode, setSizeMode] = useState<"standard" | "custom">("standard");
  const [customWidth, setCustomWidth] = useState(cmToMetersInput(product.defaultWidthCm));
  const [customDepth, setCustomDepth] = useState(cmToMetersInput(product.defaultDepthCm));
  const [customHeight, setCustomHeight] = useState(cmToMetersInput(product.defaultHeightCm));
  const [selectedMaterialIdx, setSelectedMaterialIdx] = useState(0);
  const [selectedColorKey, setSelectedColorKey] = useState<string>(() => {
    const firstMatColors = product.materialOptions[0]?.colors ?? [];
    if (firstMatColors.length > 0) return getSwatchDedupeKey(firstMatColors[0]);
    return product.colorOptions[0] ? getSwatchDedupeKey(product.colorOptions[0]) : "";
  });

  const selectedMaterial = product.materialOptions[selectedMaterialIdx] ?? null;

  const availableColors = useMemo<ProductColorOption[]>(() => {
    if (selectedMaterial && selectedMaterial.colors.length > 0) {
      return selectedMaterial.colors;
    }
    return product.colorOptions;
  }, [selectedMaterial, product.colorOptions]);

  const activeColor = useMemo(() => {
    return availableColors.find((c) => getSwatchDedupeKey(c) === selectedColorKey) ?? availableColors[0] ?? null;
  }, [availableColors, selectedColorKey]);

  const activeColorKey = activeColor ? getSwatchDedupeKey(activeColor) : "";
  const activeColorName = activeColor ? formatColorLabel(activeColor.name) : "";

  const activeVariant = useMemo(() => {
    if (product.variants.length === 0) return null;
    const matLabel = selectedMaterial?.label.trim().toLowerCase() ?? "";
    const colorKey = activeColorKey.trim().toLowerCase();

    const exact = product.variants.find((v) => {
      const vMat = (v.material ?? "").trim().toLowerCase();
      const vColor = (v.colorKey ?? "").trim().toLowerCase();
      return (!matLabel || vMat === matLabel) && (!colorKey || vColor === colorKey);
    });
    if (exact) return exact;

    if (matLabel) {
      const byMat = product.variants.find((v) => (v.material ?? "").trim().toLowerCase() === matLabel);
      if (byMat) return byMat;
    }

    if (colorKey) {
      const byColor = product.variants.find((v) => (v.colorKey ?? "").trim().toLowerCase() === colorKey);
      if (byColor) return byColor;
    }

    return product.variants[0] ?? null;
  }, [product.variants, selectedMaterial, activeColorKey]);

  const estimatedPrice = useMemo(() => {
    const base = activeVariant?.price ?? product.minPrice;
    if (base === null) return null;
    const delta = selectedMaterial?.priceDelta ?? 0;
    return Math.max(0, base + delta);
  }, [activeVariant, product.minPrice, selectedMaterial]);

  const warranty = useMemo(() => getWarrantyByMaterial(selectedMaterial?.label), [selectedMaterial]);

  const defaultDimensionLabel = useMemo(() => {
    return (
      formatDimensionsMeters(product.defaultWidthCm, product.defaultDepthCm, product.defaultHeightCm) ??
      "Kích thước tiêu chuẩn xưởng"
    );
  }, [product.defaultWidthCm, product.defaultDepthCm, product.defaultHeightCm]);

  const avgRating = useMemo(() => {
    if (product.reviews.length === 0) return null;
    const sum = product.reviews.reduce((acc, r) => acc + r.rating, 0);
    return (sum / product.reviews.length).toFixed(1);
  }, [product.reviews]);

  const consultQueryNote = useMemo(() => {
    const parts = [
      product.workshopCode ? `[${product.workshopCode}]` : "",
      product.title,
      sizeMode === "custom"
        ? `Kích thước riêng: ${customWidth || "?"}×${customDepth || "?"}×${customHeight || "?"} m`
        : `Kích thước: ${defaultDimensionLabel}`,
      selectedMaterial ? `Chất liệu: ${selectedMaterial.label}` : "",
      activeColorName ? `Màu: ${activeColorName}` : "",
    ].filter(Boolean);
    return parts.join(" · ");
  }, [
    product.workshopCode,
    product.title,
    sizeMode,
    customWidth,
    customDepth,
    customHeight,
    defaultDimensionLabel,
    selectedMaterial,
    activeColorName,
  ]);

  return (
    <ProductConfiguratorContext
      value={{
        state: {
          sizeMode,
          customWidth,
          customDepth,
          customHeight,
          selectedMaterialIdx,
          selectedColorKey,
        },
        actions: {
          setSizeMode,
          setCustomWidth,
          setCustomDepth,
          setCustomHeight,
          setSelectedMaterialIdx,
          setSelectedColorKey,
        },
        meta: {
          product,
          selectedMaterial,
          availableColors,
          activeColorKey,
          activeColorName,
          activeVariant,
          estimatedPrice,
          warranty,
          defaultDimensionLabel,
          avgRating,
          consultQueryNote,
        },
      }}>
      {children}
    </ProductConfiguratorContext>
  );
}
