"use client";

import React, { useMemo, useRef, useState } from "react";
import clsx from "clsx";
import { IconCheck, IconLoader2, IconPhotoUp, IconPlus, IconSearch, IconTrash, IconX } from "@tabler/icons-react";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import Badge from "@/components/ui/Badge";
import { createArticleCategoryInlineAction } from "@/app/(admin)/admin/articles/actions";
import type { ArticleStatus } from "@/lib/prisma";
import type { SerializedArticleCategory, SerializedLinkedProductOption } from "@/components/admin/articles/types";

const ARTICLE_STATUS_OPTIONS: Array<{ value: ArticleStatus; label: string }> = [
  { value: "DRAFT", label: "Bản nháp" },
  { value: "PUBLISHED", label: "Xuất bản" },
  { value: "ARCHIVED", label: "Lưu trữ" },
];

interface ArticleSidebarControlsProps {
  title: string;
  slug: string;
  status: ArticleStatus;
  publishedAt: string;
  categoryId: string;
  categories: SerializedArticleCategory[];
  coverImageUrl: string;
  linkedProductId: number | null;
  products: SerializedLinkedProductOption[];
  onStatusChange: (status: ArticleStatus) => void;
  onPublishedAtChange: (val: string) => void;
  onCategoryIdChange: (val: string) => void;
  onCategoryCreated: (created: SerializedArticleCategory) => void;
  onCoverImageUrlChange: (url: string) => void;
  onLinkedProductIdChange: (id: number | null) => void;
  onError: (msg: string | null) => void;
}

export function ArticleSidebarControls({
  title,
  slug,
  status,
  publishedAt,
  categoryId,
  categories,
  coverImageUrl,
  linkedProductId,
  products,
  onStatusChange,
  onPublishedAtChange,
  onCategoryIdChange,
  onCategoryCreated,
  onCoverImageUrlChange,
  onLinkedProductIdChange,
  onError,
}: ArticleSidebarControlsProps) {
  const coverInputRef = useRef<HTMLInputElement | null>(null);
  const [addingCategory, setAddingCategory] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState("");
  const [creatingCategory, setCreatingCategory] = useState(false);
  const [uploadingCover, setUploadingCover] = useState(false);
  const [productQuery, setProductQuery] = useState("");
  const [productDropdownOpen, setProductDropdownOpen] = useState(false);

  const selectedProduct = useMemo(
    () => products.find((p) => p.id === linkedProductId) ?? null,
    [products, linkedProductId]
  );

  const filteredProducts = useMemo(() => {
    const q = productQuery.trim().toLowerCase();
    if (!q) return products.slice(0, 12);
    return products
      .filter((p) => `${p.workshopCode ?? ""} ${p.title} ${p.slug}`.toLowerCase().includes(q))
      .slice(0, 12);
  }, [products, productQuery]);

  const categoryOptions = useMemo(
    () => [
      { label: "Chọn danh mục bài viết", value: "" },
      ...categories.map((c) => ({ label: c.name, value: String(c.id) })),
    ],
    [categories]
  );

  const handleCreateCategoryInline = async () => {
    if (!newCategoryName.trim()) return;
    onError(null);
    setCreatingCategory(true);
    const res = await createArticleCategoryInlineAction(newCategoryName.trim());
    setCreatingCategory(false);

    if (!res.ok || !res.data) {
      onError(res.error ?? "Không thể tạo danh mục mới");
      return;
    }

    onCategoryCreated(res.data);
    setNewCategoryName("");
    setAddingCategory(false);
  };

  const handleCoverUpload = async (file: File) => {
    onError(null);
    setUploadingCover(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("folder", `articles/${slug || "draft"}`);

      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData,
      });
      const json = await res.json();
      if (!res.ok || !json?.data?.url) {
        throw new Error(json?.error?.message ?? "Upload ảnh bìa thất bại");
      }
      onCoverImageUrlChange(json.data.url as string);
    } catch (err) {
      onError(err instanceof Error ? err.message : "Upload ảnh bìa thất bại");
    } finally {
      setUploadingCover(false);
    }
  };

  return (
    <div className="space-y-5 xl:col-span-4">
      {/* Publishing status & publishedAt */}
      <section className="rounded-[12px] border border-brand-100 bg-bg-page p-5 space-y-4">
        <h3 className="text-sm font-semibold text-brand-400">Xuất bản & Trạng thái</h3>

        <div className="grid grid-cols-3 gap-1.5">
          {ARTICLE_STATUS_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => onStatusChange(opt.value)}
              className={clsx(
                "h-9 rounded-[8px] border text-xs font-medium transition-colors cursor-pointer",
                status === opt.value
                  ? "border-brand-400 bg-brand-50 text-brand-400"
                  : "border-brand-100 bg-bg-page text-text-muted hover:border-brand-200"
              )}>
              {opt.label}
            </button>
          ))}
        </div>

        <Input
          label="Thời gian xuất bản (publishedAt)"
          type="datetime-local"
          inputSize="sm"
          value={publishedAt}
          onChange={(e) => onPublishedAtChange(e.target.value)}
          helperText="Tự điền khi xuất bản lần đầu; có thể hẹn lịch hoặc sửa tay"
          fullWidth
        />
      </section>

      {/* Category select + inline create */}
      <section className="rounded-[12px] border border-brand-100 bg-bg-page p-5 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-sm font-semibold text-brand-400">Danh mục bài viết</h3>
          <button
            type="button"
            onClick={() => setAddingCategory((prev) => !prev)}
            className="inline-flex items-center gap-1 text-xs font-medium text-brand-300 hover:text-brand-400 cursor-pointer">
            <IconPlus size={14} stroke={1.75} />
            <span>Tạo nhanh</span>
          </button>
        </div>

        <Select
          value={categoryId}
          onChange={(e) => onCategoryIdChange(e.target.value)}
          options={categoryOptions}
          selectSize="sm"
          fullWidth
        />

        {addingCategory && (
          <div className="flex items-center gap-2 rounded-[8px] border border-brand-100 bg-bg-muted p-2 animate-fadeIn">
            <Input
              value={newCategoryName}
              onChange={(e) => setNewCategoryName(e.target.value)}
              placeholder="Tên danh mục mới..."
              inputSize="sm"
              fullWidth
            />
            <Button
              type="button"
              variant="primary"
              size="sm"
              loading={creatingCategory}
              onClick={handleCreateCategoryInline}>
              <IconCheck size={15} stroke={1.75} />
            </Button>
          </div>
        )}
      </section>

      {/* Cover image uploader */}
      <section className="rounded-[12px] border border-brand-100 bg-bg-page p-5 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-sm font-semibold text-brand-400">Ảnh bìa (coverImageUrl)</h3>
          {coverImageUrl && (
            <button
              type="button"
              onClick={() => onCoverImageUrlChange("")}
              className="inline-flex items-center gap-1 text-xs font-medium text-red-600 hover:underline cursor-pointer">
              <IconTrash size={13} stroke={1.75} />
              <span>Gỡ ảnh</span>
            </button>
          )}
        </div>

        {coverImageUrl ? (
          <div className="overflow-hidden rounded-[8px] border border-brand-100 bg-brand-50">
            <img src={coverImageUrl} alt={title || "Ảnh bìa bài viết"} className="aspect-[16/10] w-full object-cover" />
          </div>
        ) : (
          <div
            onClick={() => coverInputRef.current?.click()}
            className="flex flex-col items-center justify-center gap-2 rounded-[8px] border-2 border-dashed border-brand-200 bg-bg-muted p-6 text-center transition-colors hover:border-brand-300 hover:bg-brand-50/40 cursor-pointer">
            {uploadingCover ? (
              <>
                <span className="inline-flex animate-spin text-brand-300" aria-hidden="true">
                  <IconLoader2 size={22} stroke={1.75} />
                </span>
                <span className="text-xs text-brand-400">Đang tải ảnh bìa...</span>
              </>
            ) : (
              <>
                <IconPhotoUp size={22} stroke={1.75} className="text-brand-300" />
                <span className="text-xs font-medium text-brand-400">Nhấn để tải ảnh bìa lên Cloudinary</span>
                <span className="text-[11px] text-text-muted">Khuyến nghị tỷ lệ 16:9 hoặc 4:3</span>
              </>
            )}
          </div>
        )}

        <input
          ref={coverInputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp,image/avif"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) void handleCoverUpload(file);
            e.target.value = "";
          }}
          className="hidden"
        />

        {coverImageUrl && (
          <Button
            type="button"
            variant="secondary"
            size="xs"
            fullWidth
            loading={uploadingCover}
            onClick={() => coverInputRef.current?.click()}>
            Đổi ảnh bìa khác
          </Button>
        )}
      </section>

      {/* Searchable linkedProductId selector */}
      <section className="rounded-[12px] border border-brand-100 bg-bg-page p-5 space-y-3">
        <div>
          <h3 className="text-sm font-semibold text-brand-400">Sản phẩm liên kết (linkedProductId)</h3>
          <p className="mt-0.5 text-xs text-text-muted">Gắn mẫu sofa nổi bật liên quan đến bài viết này.</p>
        </div>

        {selectedProduct ? (
          <div className="flex items-start justify-between gap-2 rounded-[8px] border border-brand-200 bg-brand-50/60 p-3">
            <div className="min-w-0">
              {selectedProduct.workshopCode && (
                <Badge variant="brand" className="mb-1">
                  {selectedProduct.workshopCode}
                </Badge>
              )}
              <p className="text-xs font-semibold text-brand-400">{selectedProduct.title}</p>
            </div>
            <button
              type="button"
              onClick={() => onLinkedProductIdChange(null)}
              aria-label="Bỏ liên kết sản phẩm"
              className="text-text-muted hover:text-red-600 cursor-pointer">
              <IconX size={15} stroke={1.75} />
            </button>
          </div>
        ) : (
          <div className="relative">
            <Input
              value={productQuery}
              onFocus={() => setProductDropdownOpen(true)}
              onChange={(e) => {
                setProductQuery(e.target.value);
                setProductDropdownOpen(true);
              }}
              placeholder="Tìm theo mã PGG-... hoặc tên sofa"
              inputSize="sm"
              fullWidth
              leftIcon={<IconSearch size={15} stroke={1.75} />}
            />

            {productDropdownOpen && (
              <div className="mt-1.5 max-h-56 overflow-y-auto rounded-[8px] border border-brand-100 bg-bg-page p-1 animate-fadeIn">
                {filteredProducts.length === 0 ? (
                  <p className="px-2.5 py-3 text-center text-xs text-text-muted">Không tìm thấy sản phẩm</p>
                ) : (
                  filteredProducts.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => {
                        onLinkedProductIdChange(p.id);
                        setProductQuery("");
                        setProductDropdownOpen(false);
                      }}
                      className="flex w-full items-center justify-between gap-2 rounded-[8px] px-2.5 py-2 text-left text-xs hover:bg-brand-50 cursor-pointer">
                      <span className="truncate font-medium text-text-default">{p.title}</span>
                      {p.workshopCode && <Badge variant="brand">{p.workshopCode}</Badge>}
                    </button>
                  ))
                )}
              </div>
            )}
          </div>
        )}
      </section>
    </div>
  );
}
