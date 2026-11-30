"use client";

import React, { createContext, use, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import type { UploadedImageItem } from "@/components/admin/products/ImageUploader";
import { deleteReviewAction, moderateReviewAction, saveProductAction } from "@/app/(admin)/admin/products/actions";
import { extractWorkshopCodeFromTitle, resolveWorkshopCode, slugifyVi, suggestWorkshopPrefix } from "@/lib/slug";
import { DEFAULT_PRODUCT_VARIANTS, DEFAULT_SWATCH_HEX, DEFAULT_VARIANT_ATTRIBUTES_JSON } from "@/lib/sofa-presets";
import { normalizeHexColor } from "@/lib/color-swatch";
import { cmToMetersInput, metersInputToCm } from "@/lib/dimensions";
import type { ProductStatus } from "@/lib/prisma";
import type { ProductMaterialOption } from "@/lib/workshop-types";
import type {
  SerializedCategoryOption,
  SerializedProductDetail,
  SerializedProductReview,
} from "@/components/admin/products/types";

export type ProductTabId = "basic" | "pricing" | "dimensions" | "images" | "seo" | "reviews";

export interface VariantDraft {
  id?: number;
  name: string;
  price: string;
  compareAtPrice: string;
  skuPrefix: string;
  attributesText: string;
  image: string;
}

export interface MetadataRow {
  key: string;
  value: string;
}

interface ProductFormContextValue {
  state: {
    activeTab: ProductTabId;
    saving: boolean;
    errorMessage: string | null;
    successMessage: string | null;
    workshopCode: string;
    title: string;
    slug: string;
    categoryId: string;
    status: ProductStatus;
    shortDescription: string;
    description: string;
    priceNote: string;
    variants: VariantDraft[];
    materialOptions: ProductMaterialOption[];
    defaultWidthM: string;
    defaultDepthM: string;
    defaultHeightM: string;
    allowCustomSize: boolean;
    images: UploadedImageItem[];
    metadataRows: MetadataRow[];
    reviews: SerializedProductReview[];
    reviewFilter: "all" | "approved" | "pending";
    busyReviewId: number | null;
  };
  actions: {
    setActiveTab: React.Dispatch<React.SetStateAction<ProductTabId>>;
    setWorkshopCode: (val: string) => void;
    handleTitleChange: (val: string) => void;
    setSlug: (val: string) => void;
    handleCategoryChange: (nextCategoryId: string) => void;
    setStatus: React.Dispatch<React.SetStateAction<ProductStatus>>;
    setShortDescription: React.Dispatch<React.SetStateAction<string>>;
    setDescription: React.Dispatch<React.SetStateAction<string>>;
    setPriceNote: React.Dispatch<React.SetStateAction<string>>;
    addVariantRow: () => void;
    updateVariant: (idx: number, patch: Partial<VariantDraft>) => void;
    removeVariant: (idx: number) => void;
    addMaterialOption: () => void;
    updateMaterialOption: (idx: number, patch: Partial<ProductMaterialOption>) => void;
    removeMaterialOption: (idx: number) => void;
    addColorToMaterial: (matIdx: number) => void;
    updateMaterialColor: (matIdx: number, colorIdx: number, patch: { name?: string; hex?: string }) => void;
    removeMaterialColor: (matIdx: number, colorIdx: number) => void;
    setDefaultWidthM: React.Dispatch<React.SetStateAction<string>>;
    setDefaultDepthM: React.Dispatch<React.SetStateAction<string>>;
    setDefaultHeightM: React.Dispatch<React.SetStateAction<string>>;
    setAllowCustomSize: React.Dispatch<React.SetStateAction<boolean>>;
    setImages: React.Dispatch<React.SetStateAction<UploadedImageItem[]>>;
    setMetadataRows: React.Dispatch<React.SetStateAction<MetadataRow[]>>;
    setReviewFilter: React.Dispatch<React.SetStateAction<"all" | "approved" | "pending">>;
    handleModerateReview: (reviewId: number, approved: boolean) => Promise<void>;
    handleDeleteReview: (reviewId: number) => Promise<void>;
    handleSubmit: (e: React.FormEvent) => Promise<void>;
  };
  meta: {
    isEditing: boolean;
    initialProductId: number | undefined;
    categoryOptions: Array<{ label: string; value: string }>;
    pendingReviewsCount: number;
    filteredReviews: SerializedProductReview[];
    seoTitlePreview: string;
    seoDescPreview: string;
  };
}

const ProductFormContext = createContext<ProductFormContextValue | null>(null);

export function useProductForm() {
  const ctx = use(ProductFormContext);
  if (!ctx) {
    throw new Error("useProductForm must be used within <ProductFormProvider>.");
  }
  return ctx;
}

export function ProductFormProvider({
  initialProduct = null,
  categories,
  children,
}: {
  initialProduct?: SerializedProductDetail | null;
  categories: SerializedCategoryOption[];
  children: React.ReactNode;
}) {
  const router = useRouter();
  const isEditing = Boolean(initialProduct?.id);

  const [activeTab, setActiveTab] = useState<ProductTabId>("basic");
  const [saving, setSaving] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const [workshopCode, setWorkshopCodeState] = useState(initialProduct?.workshopCode ?? "");
  const [workshopCodeEdited, setWorkshopCodeEdited] = useState(Boolean(initialProduct?.workshopCode));
  const [title, setTitle] = useState(initialProduct?.title ?? "");
  const [slug, setSlugState] = useState(initialProduct?.slug ?? "");
  const [slugEdited, setSlugEdited] = useState(Boolean(initialProduct?.slug));
  const [categoryId, setCategoryId] = useState<string>(
    initialProduct?.categoryId ? String(initialProduct.categoryId) : ""
  );
  const [status, setStatus] = useState<ProductStatus>(initialProduct?.status ?? "PUBLISHED");
  const [shortDescription, setShortDescription] = useState(initialProduct?.shortDescription ?? "");
  const [description, setDescription] = useState(initialProduct?.description ?? "");

  const [priceNote, setPriceNote] = useState(initialProduct?.priceNote ?? "Giá cuối phụ thuộc kích thước và chất liệu");
  const [variants, setVariants] = useState<VariantDraft[]>(() => {
    if (initialProduct && initialProduct.variants.length > 0) {
      return initialProduct.variants.map((v) => ({
        id: v.id,
        name: v.name,
        price: String(v.price),
        compareAtPrice: v.compareAtPrice !== null ? String(v.compareAtPrice) : "",
        skuPrefix: v.skuPrefix ?? "",
        attributesText: v.attributes ? JSON.stringify(v.attributes) : "",
        image: v.image ?? "",
      }));
    }
    return DEFAULT_PRODUCT_VARIANTS.map((preset) => ({
      name: preset.name,
      price: "",
      compareAtPrice: "",
      skuPrefix: "",
      attributesText: JSON.stringify(preset.attributes),
      image: "",
    }));
  });
  const [materialOptions, setMaterialOptions] = useState<ProductMaterialOption[]>(
    initialProduct?.materialOptions ?? []
  );

  const [defaultWidthM, setDefaultWidthM] = useState(cmToMetersInput(initialProduct?.defaultWidthCm));
  const [defaultDepthM, setDefaultDepthM] = useState(cmToMetersInput(initialProduct?.defaultDepthCm));
  const [defaultHeightM, setDefaultHeightM] = useState(cmToMetersInput(initialProduct?.defaultHeightCm));
  const [allowCustomSize, setAllowCustomSize] = useState(initialProduct?.allowCustomSize ?? true);

  const [images, setImages] = useState<UploadedImageItem[]>(
    initialProduct?.images.map((img) => ({
      id: img.id,
      url: img.url,
      alt: img.alt ?? "",
      isPrimary: img.isPrimary,
    })) ?? []
  );

  const [metadataRows, setMetadataRows] = useState<MetadataRow[]>(() => {
    const entries = Object.entries(initialProduct?.metadata ?? {});
    if (entries.length > 0) {
      return entries.map(([key, value]) => ({ key, value }));
    }
    return [
      { key: "seoTitle", value: "" },
      { key: "seoDescription", value: "" },
    ];
  });

  const [reviews, setReviews] = useState<SerializedProductReview[]>(initialProduct?.reviews ?? []);
  const [reviewFilter, setReviewFilter] = useState<"all" | "approved" | "pending">("all");
  const [busyReviewId, setBusyReviewId] = useState<number | null>(null);

  const categoryOptions = useMemo(
    () => [
      { label: "Chọn danh mục sản phẩm", value: "" },
      ...categories.map((c) => ({ label: c.name, value: String(c.id) })),
    ],
    [categories]
  );

  const pendingReviewsCount = useMemo(() => reviews.filter((r) => !r.approved).length, [reviews]);

  const filteredReviews = useMemo(() => {
    if (reviewFilter === "approved") return reviews.filter((r) => r.approved);
    if (reviewFilter === "pending") return reviews.filter((r) => !r.approved);
    return reviews;
  }, [reviews, reviewFilter]);

  const setWorkshopCode = (val: string) => {
    setWorkshopCodeState(val.toUpperCase());
    setWorkshopCodeEdited(true);
  };

  const setSlug = (val: string) => {
    setSlugState(slugifyVi(val));
    setSlugEdited(true);
  };

  const handleTitleChange = (val: string) => {
    setTitle(val);
    if (!slugEdited) setSlugState(slugifyVi(val));
    if (!workshopCodeEdited) {
      const extracted = extractWorkshopCodeFromTitle(val);
      if (extracted) setWorkshopCodeState(extracted);
    }
  };

  const handleCategoryChange = (nextCategoryId: string) => {
    setCategoryId(nextCategoryId);
    if (!workshopCodeEdited && !extractWorkshopCodeFromTitle(title)) {
      const cat = categories.find((c) => String(c.id) === nextCategoryId);
      setWorkshopCodeState(suggestWorkshopPrefix(cat?.name));
    }
  };

  const addVariantRow = () => {
    setVariants((prev) => [
      ...prev,
      {
        name: "",
        price: "",
        compareAtPrice: "",
        skuPrefix: workshopCode || "",
        attributesText: DEFAULT_VARIANT_ATTRIBUTES_JSON,
        image: "",
      },
    ]);
  };

  const updateVariant = (idx: number, patch: Partial<VariantDraft>) => {
    setVariants((prev) => prev.map((row, i) => (i === idx ? { ...row, ...patch } : row)));
  };

  const removeVariant = (idx: number) => {
    setVariants((prev) => prev.filter((_, i) => i !== idx));
  };

  const addMaterialOption = () => {
    setMaterialOptions((prev) => [
      ...prev,
      {
        label: "",
        priceDelta: 0,
        colors: [{ name: "Nâu da bò", hex: DEFAULT_SWATCH_HEX }],
      },
    ]);
  };

  const updateMaterialOption = (idx: number, patch: Partial<ProductMaterialOption>) => {
    setMaterialOptions((prev) => prev.map((mat, i) => (i === idx ? { ...mat, ...patch } : mat)));
  };

  const removeMaterialOption = (idx: number) => {
    setMaterialOptions((prev) => prev.filter((_, i) => i !== idx));
  };

  const addColorToMaterial = (matIdx: number) => {
    setMaterialOptions((prev) =>
      prev.map((mat, i) =>
        i === matIdx ? { ...mat, colors: [...mat.colors, { name: "Màu mới", hex: DEFAULT_SWATCH_HEX }] } : mat
      )
    );
  };

  const updateMaterialColor = (matIdx: number, colorIdx: number, patch: { name?: string; hex?: string }) => {
    setMaterialOptions((prev) =>
      prev.map((mat, i) => {
        if (i !== matIdx) return mat;
        return {
          ...mat,
          colors: mat.colors.map((c, ci) => (ci === colorIdx ? { ...c, ...patch } : c)),
        };
      })
    );
  };

  const removeMaterialColor = (matIdx: number, colorIdx: number) => {
    setMaterialOptions((prev) =>
      prev.map((mat, i) => (i === matIdx ? { ...mat, colors: mat.colors.filter((_, ci) => ci !== colorIdx) } : mat))
    );
  };

  const handleModerateReview = async (reviewId: number, approved: boolean) => {
    setBusyReviewId(reviewId);
    const res = await moderateReviewAction(reviewId, approved);
    setBusyReviewId(null);
    if (res.ok) {
      setReviews((prev) => prev.map((r) => (r.id === reviewId ? { ...r, approved } : r)));
    }
  };

  const handleDeleteReview = async (reviewId: number) => {
    if (!window.confirm("Xóa đánh giá này?")) return;
    setBusyReviewId(reviewId);
    const res = await deleteReviewAction(reviewId);
    setBusyReviewId(null);
    if (res.ok) {
      setReviews((prev) => prev.filter((r) => r.id !== reviewId));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setSuccessMessage(null);

    const parsedVariants = [];
    for (let i = 0; i < variants.length; i += 1) {
      const row = variants[i];
      if (!row.name.trim() && !row.price.trim()) continue;
      if (!row.name.trim()) {
        setActiveTab("pricing");
        setErrorMessage(`Biến thể #${i + 1}: vui lòng nhập tên biến thể`);
        return;
      }
      const priceNum = Number(row.price);
      if (!Number.isFinite(priceNum) || priceNum < 0 || row.price.trim() === "") {
        setActiveTab("pricing");
        setErrorMessage(`Biến thể "${row.name}": giá bán không hợp lệ`);
        return;
      }

      let attributesObj: Record<string, unknown> | null = null;
      if (row.attributesText.trim()) {
        try {
          const parsed = JSON.parse(row.attributesText);
          if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
            throw new Error("NOT_OBJECT");
          }
          const attrRecord = { ...(parsed as Record<string, unknown>) };
          if (typeof attrRecord.color === "string") {
            const fixedHex = normalizeHexColor(attrRecord.color);
            if (fixedHex) attrRecord.color = fixedHex.toUpperCase();
          }
          attributesObj = attrRecord;
        } catch {
          setActiveTab("pricing");
          setErrorMessage(
            `Biến thể "${row.name}": thuộc tính attributes phải là JSON object hợp lệ (VD: {"size":"2m6"})`
          );
          return;
        }
      }

      parsedVariants.push({
        id: row.id,
        name: row.name.trim(),
        skuPrefix: row.skuPrefix.trim() || null,
        price: priceNum,
        compareAtPrice: row.compareAtPrice.trim() !== "" ? Number(row.compareAtPrice) : null,
        attributes: attributesObj,
        image: row.image.trim() || null,
      });
    }

    const cleanedMaterials = materialOptions
      .filter((m) => m.label.trim().length > 0)
      .map((m) => ({
        label: m.label.trim(),
        priceDelta: Number.isFinite(m.priceDelta) ? m.priceDelta : 0,
        colors: m.colors
          .filter((c) => c.name.trim().length > 0)
          .map((c) => ({
            name: c.name.trim(),
            hex: /^#[0-9a-fA-F]{6}$/.test(c.hex) ? c.hex : DEFAULT_SWATCH_HEX,
          })),
      }));

    const metadataObj: Record<string, string> = {};
    for (const row of metadataRows) {
      const k = row.key.trim();
      const v = row.value.trim();
      if (k && v) metadataObj[k] = v;
    }

    setSaving(true);
    const res = await saveProductAction({
      id: initialProduct?.id,
      workshopCode: resolveWorkshopCode(workshopCode, title),
      title: title.trim(),
      slug: (slug.trim() || slugifyVi(title)).toLowerCase(),
      categoryId: categoryId ? Number(categoryId) : null,
      status,
      shortDescription: shortDescription.trim() || null,
      description: description || null,
      priceNote: priceNote.trim() || null,
      defaultWidthCm: metersInputToCm(defaultWidthM),
      defaultDepthCm: metersInputToCm(defaultDepthM),
      defaultHeightCm: metersInputToCm(defaultHeightM),
      allowCustomSize,
      materialOptions: cleanedMaterials,
      colorOptions: cleanedMaterials.flatMap((m) => m.colors),
      metadata: Object.keys(metadataObj).length > 0 ? metadataObj : null,
      variants: parsedVariants,
      images: images.map((img) => ({
        id: img.id,
        url: img.url,
        alt: img.alt ?? null,
        isPrimary: Boolean(img.isPrimary),
      })),
    });
    setSaving(false);

    if (!res.ok || !res.data) {
      setErrorMessage(res.error ?? "Lưu sản phẩm thất bại");
      return;
    }

    setSuccessMessage(isEditing ? "Đã cập nhật sản phẩm thành công" : "Đã tạo sản phẩm mới");

    if (!isEditing) {
      router.push(`/admin/products/${res.data.id}`);
      router.refresh();
    } else {
      router.refresh();
    }
  };

  const seoTitlePreview =
    metadataRows.find((r) => r.key === "seoTitle")?.value || title || "Tên mẫu sofa — Sofa Phạm Gia";
  const seoDescPreview =
    metadataRows.find((r) => r.key === "seoDescription")?.value ||
    shortDescription ||
    "Sofa đóng theo yêu cầu tại xưởng Sofa Phạm Gia TP.HCM. Bảo hành khung gỗ, đệm mút và bề mặt.";

  return (
    <ProductFormContext
      value={{
        state: {
          activeTab,
          saving,
          errorMessage,
          successMessage,
          workshopCode,
          title,
          slug,
          categoryId,
          status,
          shortDescription,
          description,
          priceNote,
          variants,
          materialOptions,
          defaultWidthM,
          defaultDepthM,
          defaultHeightM,
          allowCustomSize,
          images,
          metadataRows,
          reviews,
          reviewFilter,
          busyReviewId,
        },
        actions: {
          setActiveTab,
          setWorkshopCode,
          handleTitleChange,
          setSlug,
          handleCategoryChange,
          setStatus,
          setShortDescription,
          setDescription,
          setPriceNote,
          addVariantRow,
          updateVariant,
          removeVariant,
          addMaterialOption,
          updateMaterialOption,
          removeMaterialOption,
          addColorToMaterial,
          updateMaterialColor,
          removeMaterialColor,
          setDefaultWidthM,
          setDefaultDepthM,
          setDefaultHeightM,
          setAllowCustomSize,
          setImages,
          setMetadataRows,
          setReviewFilter,
          handleModerateReview,
          handleDeleteReview,
          handleSubmit,
        },
        meta: {
          isEditing,
          initialProductId: initialProduct?.id,
          categoryOptions,
          pendingReviewsCount,
          filteredReviews,
          seoTitlePreview,
          seoDescPreview,
        },
      }}>
      {children}
    </ProductFormContext>
  );
}
