"use client";

import React, { createContext, use, useEffect, useMemo, useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { formatColorLabel, isSwatchMatch, resolveColorSwatch } from "@/lib/color-swatch";
import type { ProductColorOption } from "@/lib/workshop-types";
import type { StoreCategoryFilterItem, StoreProductCardItem } from "@/components/store/types";

export type StoreSortKey = "newest" | "price_asc" | "price_desc";

export interface CatalogFiltersState {
  category: string;
  material: string;
  color: string;
  priceMin: number;
  priceMax: number;
  sort: StoreSortKey;
}

interface CatalogFilterContextValue {
  state: CatalogFiltersState & {
    mobileFilterOpen: boolean;
    showAllColors: boolean;
  };
  actions: {
    applyFilter: (patch: Partial<CatalogFiltersState>, options?: { debounceUrl?: boolean }) => void;
    commitUrlSync: () => void;
    resetFilters: () => void;
    setMobileFilterOpen: React.Dispatch<React.SetStateAction<boolean>>;
    setShowAllColors: React.Dispatch<React.SetStateAction<boolean>>;
  };
  meta: {
    productsCount: number;
    categories: StoreCategoryFilterItem[];
    allMaterials: string[];
    allColors: ProductColorOption[];
    visibleColors: ProductColorOption[];
    hiddenColorCount: number;
    priceBounds: { min: number; max: number };
    stepSize: number;
    filteredProducts: StoreProductCardItem[];
    activeCategoryObj: StoreCategoryFilterItem | undefined;
    activeColorLabel: string;
    activeColorBg: string;
    hasActiveFilters: boolean;
    isPending: boolean;
  };
}

const CatalogFilterContext = createContext<CatalogFilterContextValue | null>(null);

export function useCatalogFilter() {
  const ctx = use(CatalogFilterContext);
  if (!ctx) {
    throw new Error("useCatalogFilter must be used within <CatalogFilterProvider>.");
  }
  return ctx;
}

interface CatalogFilterProviderProps {
  products: StoreProductCardItem[];
  categories: StoreCategoryFilterItem[];
  allMaterials: string[];
  allColors: ProductColorOption[];
  priceBounds: { min: number; max: number };
  initialFilters: CatalogFiltersState;
  children: React.ReactNode;
}

const INITIAL_VISIBLE_COLORS = 15;

export function CatalogFilterProvider({
  products,
  categories,
  allMaterials,
  allColors,
  priceBounds,
  initialFilters,
  children,
}: CatalogFilterProviderProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const [selectedCategory, setSelectedCategory] = useState(initialFilters.category);
  const [selectedMaterial, setSelectedMaterial] = useState(initialFilters.material);
  const [selectedColor, setSelectedColor] = useState(initialFilters.color);
  const [priceMin, setPriceMin] = useState(initialFilters.priceMin);
  const [priceMax, setPriceMax] = useState(initialFilters.priceMax);
  const [sort, setSort] = useState<StoreSortKey>(initialFilters.sort);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [showAllColors, setShowAllColors] = useState(false);

  const initialKey = `${initialFilters.category}|${initialFilters.material}|${initialFilters.color}|${initialFilters.priceMin}|${initialFilters.priceMax}|${initialFilters.sort}`;
  const [prevInitialKey, setPrevInitialKey] = useState(initialKey);

  if (prevInitialKey !== initialKey) {
    setPrevInitialKey(initialKey);
    setSelectedCategory(initialFilters.category);
    setSelectedMaterial(initialFilters.material);
    setSelectedColor(initialFilters.color);
    setPriceMin(initialFilters.priceMin);
    setPriceMax(initialFilters.priceMax);
    setSort(initialFilters.sort);
  }

  const latestFiltersRef = useRef<CatalogFiltersState>({
    category: initialFilters.category,
    material: initialFilters.material,
    color: initialFilters.color,
    priceMin: initialFilters.priceMin,
    priceMax: initialFilters.priceMax,
    sort: initialFilters.sort,
  });
  const debounceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
      debounceTimerRef.current = null;
    }
    latestFiltersRef.current = {
      category: initialFilters.category,
      material: initialFilters.material,
      color: initialFilters.color,
      priceMin: initialFilters.priceMin,
      priceMax: initialFilters.priceMax,
      sort: initialFilters.sort,
    };
  }, [
    initialKey,
    initialFilters.category,
    initialFilters.material,
    initialFilters.color,
    initialFilters.priceMin,
    initialFilters.priceMax,
    initialFilters.sort,
  ]);

  useEffect(() => {
    return () => {
      if (debounceTimerRef.current) clearTimeout(debounceTimerRef.current);
    };
  }, []);

  const stepSize = priceBounds.max - priceBounds.min > 20_000_000 ? 1_000_000 : 500_000;

  const syncUrl = (next: CatalogFiltersState) => {
    const params = new URLSearchParams();
    if (next.category) params.set("category", next.category);
    if (next.material) params.set("material", next.material);
    if (next.color) params.set("color", next.color);
    if (next.priceMin > priceBounds.min) params.set("priceMin", String(next.priceMin));
    if (next.priceMax < priceBounds.max) params.set("priceMax", String(next.priceMax));
    if (next.sort !== "newest") params.set("sort", next.sort);

    const qs = params.toString();
    startTransition(() => {
      router.replace(qs ? `/san-pham?${qs}` : "/san-pham", { scroll: false });
    });
  };

  const commitUrlSync = () => {
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
      debounceTimerRef.current = null;
    }
    syncUrl(latestFiltersRef.current);
  };

  const applyFilter = (patch: Partial<CatalogFiltersState>, options?: { debounceUrl?: boolean }) => {
    const next: CatalogFiltersState = {
      category: patch.category ?? selectedCategory,
      material: patch.material ?? selectedMaterial,
      color: patch.color ?? selectedColor,
      priceMin: patch.priceMin ?? priceMin,
      priceMax: patch.priceMax ?? priceMax,
      sort: patch.sort ?? sort,
    };

    latestFiltersRef.current = next;

    startTransition(() => {
      setSelectedCategory(next.category);
      setSelectedMaterial(next.material);
      setSelectedColor(next.color);
      setPriceMin(next.priceMin);
      setPriceMax(next.priceMax);
      setSort(next.sort);
    });

    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
      debounceTimerRef.current = null;
    }

    if (options?.debounceUrl) {
      debounceTimerRef.current = setTimeout(() => {
        syncUrl(latestFiltersRef.current);
      }, 280);
    } else {
      syncUrl(next);
    }
  };

  const resetFilters = () => {
    applyFilter({
      category: "",
      material: "",
      color: "",
      priceMin: priceBounds.min,
      priceMax: priceBounds.max,
      sort: "newest",
    });
  };

  const visibleColors = useMemo(() => {
    if (showAllColors || allColors.length <= INITIAL_VISIBLE_COLORS) {
      return allColors;
    }
    const sliced = allColors.slice(0, INITIAL_VISIBLE_COLORS);
    if (selectedColor && !sliced.some((c) => isSwatchMatch(c, selectedColor))) {
      const matched = allColors.find((c) => isSwatchMatch(c, selectedColor));
      if (matched) {
        return [matched, ...sliced.slice(0, INITIAL_VISIBLE_COLORS - 1)];
      }
    }
    return sliced;
  }, [allColors, showAllColors, selectedColor]);

  const hiddenColorCount = Math.max(0, allColors.length - INITIAL_VISIBLE_COLORS);

  const activeColorObj = useMemo(
    () => (selectedColor ? (allColors.find((c) => isSwatchMatch(c, selectedColor)) ?? null) : null),
    [allColors, selectedColor]
  );

  const activeColorLabel = activeColorObj ? formatColorLabel(activeColorObj.name) : formatColorLabel(selectedColor);
  const activeColorBg = activeColorObj ? resolveColorSwatch(activeColorObj.hex) : resolveColorSwatch(selectedColor);

  const filteredProducts = useMemo(() => {
    const matQuery = selectedMaterial.toLowerCase();
    const hasPriceFilter = priceMin > priceBounds.min || priceMax < priceBounds.max;

    const list = products.filter((p) => {
      if (selectedCategory && p.categorySlug !== selectedCategory) return false;
      if (matQuery && !p.materialOptions.some((m) => m.label.toLowerCase() === matQuery)) return false;
      if (selectedColor && !p.colorOptions.some((c) => isSwatchMatch(c, selectedColor))) return false;
      if (hasPriceFilter) {
        if (p.minPrice === null) return false;
        if (p.minPrice < priceMin || p.minPrice > priceMax) return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      if (sort === "price_asc") {
        return (a.minPrice ?? Number.MAX_SAFE_INTEGER) - (b.minPrice ?? Number.MAX_SAFE_INTEGER);
      }
      if (sort === "price_desc") {
        return (b.minPrice ?? -1) - (a.minPrice ?? -1);
      }
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });
  }, [products, selectedCategory, selectedMaterial, selectedColor, priceMin, priceMax, priceBounds, sort]);

  const activeCategoryObj = categories.find((c) => c.slug === selectedCategory);
  const hasActiveFilters = Boolean(
    selectedCategory || selectedMaterial || selectedColor || priceMin > priceBounds.min || priceMax < priceBounds.max
  );

  const value: CatalogFilterContextValue = {
    state: {
      category: selectedCategory,
      material: selectedMaterial,
      color: selectedColor,
      priceMin,
      priceMax,
      sort,
      mobileFilterOpen,
      showAllColors,
    },
    actions: {
      applyFilter,
      commitUrlSync,
      resetFilters,
      setMobileFilterOpen,
      setShowAllColors,
    },
    meta: {
      productsCount: products.length,
      categories,
      allMaterials,
      allColors,
      visibleColors,
      hiddenColorCount,
      priceBounds,
      stepSize,
      filteredProducts,
      activeCategoryObj,
      activeColorLabel,
      activeColorBg,
      hasActiveFilters,
      isPending,
    },
  };

  return <CatalogFilterContext value={value}>{children}</CatalogFilterContext>;
}
