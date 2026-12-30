"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { IconArrowLeft, IconExternalLink, IconSend } from "@tabler/icons-react";
import Button from "@/components/ui/Button";
import StatusBadge from "@/components/ui/StatusBadge";
import { saveArticleAction } from "@/app/(admin)/admin/articles/actions";
import { slugifyVi } from "@/lib/slug";
import { normalizeTiptapJson } from "@/lib/tiptap-extensions";
import type { ArticleStatus } from "@/lib/prisma";
import type {
  SerializedArticleCategory,
  SerializedArticleDetail,
  SerializedLinkedProductOption,
} from "@/components/admin/articles/types";
import { ArticleMainEditor } from "./form/ArticleMainEditor";
import { ArticleSeoPanel } from "./form/ArticleSeoPanel";
import { ArticleSidebarControls } from "./form/ArticleSidebarControls";

export interface ArticleFormData {
  title: string;
  slug: string;
  excerpt?: string;
  content: string;
  status: string;
  categoryId?: number;
}

interface ArticleFormProps {
  initialArticle?: SerializedArticleDetail | null;
  categories: SerializedArticleCategory[];
  products: SerializedLinkedProductOption[];
}

function toDatetimeLocalValue(iso: string | null | undefined): string {
  if (!iso) return "";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

export default function ArticleForm({
  initialArticle = null,
  categories: initialCategories,
  products,
}: ArticleFormProps) {
  const router = useRouter();
  const isEditing = Boolean(initialArticle?.id);

  const [categories, setCategories] = useState<SerializedArticleCategory[]>(initialCategories);
  const [title, setTitle] = useState(initialArticle?.title ?? "");
  const [slug, setSlug] = useState(initialArticle?.slug ?? "");
  const [slugEdited, setSlugEdited] = useState(Boolean(initialArticle?.slug));
  const [categoryId, setCategoryId] = useState<string>(
    initialArticle?.categoryId ? String(initialArticle.categoryId) : ""
  );
  const [coverImageUrl, setCoverImageUrl] = useState<string>(
    initialArticle?.coverImageUrl ?? initialArticle?.thumbnail ?? ""
  );
  const [excerpt, setExcerpt] = useState(initialArticle?.excerpt ?? "");
  const [bodyJson, setBodyJson] = useState<Record<string, unknown> | null>(initialArticle?.bodyJson ?? null);
  const [contentHtml, setContentHtml] = useState<string>(initialArticle?.content ?? "");
  const [linkedProductId, setLinkedProductId] = useState<number | null>(initialArticle?.linkedProductId ?? null);
  const [status, setStatus] = useState<ArticleStatus>(initialArticle?.status ?? "DRAFT");
  const [publishedAt, setPublishedAt] = useState<string>(toDatetimeLocalValue(initialArticle?.publishedAt));
  const [seoTitle, setSeoTitle] = useState(initialArticle?.seoTitle ?? "");
  const [seoDescription, setSeoDescription] = useState(initialArticle?.seoDescription ?? "");

  const [savingMode, setSavingMode] = useState<"draft" | "publish" | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const handleTitleChange = (val: string) => {
    setTitle(val);
    if (!slugEdited) setSlug(slugifyVi(val));
  };

  const submitWithStatus = async (targetStatus: ArticleStatus, mode: "draft" | "publish") => {
    setErrorMsg(null);
    setSuccessMsg(null);

    const finalSlug = (slug.trim() || slugifyVi(title)).toLowerCase();
    const cleanedHtml = contentHtml.trim();

    if (!title.trim()) {
      setErrorMsg("Vui lòng nhập tiêu đề bài đăng");
      return;
    }
    if (!cleanedHtml || cleanedHtml === "<p></p>") {
      setErrorMsg("Vui lòng nhập nội dung bài viết");
      return;
    }

    setSavingMode(mode);
    const res = await saveArticleAction({
      id: initialArticle?.id,
      title: title.trim(),
      slug: finalSlug,
      categoryId: categoryId ? Number(categoryId) : null,
      coverImageUrl: coverImageUrl.trim() || null,
      excerpt: excerpt.trim().slice(0, 160) || null,
      content: cleanedHtml,
      bodyJson: normalizeTiptapJson(bodyJson),
      linkedProductId,
      status: targetStatus,
      publishedAt: publishedAt ? new Date(publishedAt).toISOString() : null,
      seoTitle: seoTitle.trim() || null,
      seoDescription: seoDescription.trim() || null,
    });
    setSavingMode(null);

    if (!res.ok || !res.data) {
      setErrorMsg(res.error ?? "Lưu bài viết thất bại");
      return;
    }

    setStatus(targetStatus);
    if (res.data.publishedAt) {
      setPublishedAt(toDatetimeLocalValue(res.data.publishedAt));
    }

    setSuccessMsg(targetStatus === "PUBLISHED" ? "Đã xuất bản bài viết thành công" : "Đã lưu bản nháp bài viết");

    if (!isEditing) {
      router.push(`/admin/articles/${res.data.id}`);
      router.refresh();
    } else {
      router.refresh();
    }
  };

  const previewUrl = slug ? `/bai-viet/${slug}` : null;

  return (
    <div className="space-y-5">
      {/* Sticky header actions bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-[12px] border border-brand-100 bg-bg-muted px-4 py-3">
        <div className="flex items-center gap-3">
          <Link
            href="/admin/articles"
            className="inline-flex h-8 w-8 items-center justify-center rounded-[8px] border border-brand-100 bg-bg-page text-brand-400 transition-colors hover:border-brand-200 hover:bg-brand-50"
            aria-label="Quay lại danh sách bài đăng">
            <IconArrowLeft size={16} stroke={1.75} />
          </Link>
          <div>
            <h2 className="text-base font-bold text-brand-400">
              {isEditing ? "Chỉnh sửa bài đăng" : "Viết bài đăng mới"}
            </h2>
            <p className="text-xs text-text-muted">{slug ? `/bai-viet/${slug}` : "Tự tạo đường dẫn từ tiêu đề"}</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <StatusBadge domain="article" status={status} />

          <Button
            type="button"
            variant="ghost"
            size="sm"
            loading={savingMode === "draft"}
            disabled={savingMode !== null}
            onClick={() => submitWithStatus("DRAFT", "draft")}>
            Lưu nháp
          </Button>

          {previewUrl && isEditing ? (
            <a
              href={previewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-8 items-center gap-1.5 rounded-[8px] border border-brand-300 bg-bg-page px-3 text-sm font-medium text-brand-400 transition-colors hover:bg-brand-50">
              <IconExternalLink size={15} stroke={1.75} />
              <span>Xem trước</span>
            </a>
          ) : (
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled
              leftIcon={<IconExternalLink size={15} stroke={1.75} />}>
              Xem trước
            </Button>
          )}

          <Button
            type="button"
            variant="primary"
            size="sm"
            loading={savingMode === "publish"}
            disabled={savingMode !== null}
            leftIcon={<IconSend size={15} stroke={1.75} />}
            onClick={() => submitWithStatus(status === "ARCHIVED" ? "ARCHIVED" : "PUBLISHED", "publish")}>
            {status === "ARCHIVED" ? "Lưu trữ" : "Xuất bản"}
          </Button>
        </div>
      </div>

      {errorMsg && (
        <div role="alert" className="rounded-[8px] border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {errorMsg}
        </div>
      )}

      {successMsg && (
        <div
          role="status"
          className="rounded-[8px] border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
          {successMsg}
        </div>
      )}

      {/* Two-column layout */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
        <div className="space-y-5 xl:col-span-8">
          <ArticleMainEditor
            title={title}
            slug={slug}
            excerpt={excerpt}
            initialBodyJson={initialArticle?.bodyJson ?? null}
            initialContentHtml={initialArticle?.content ?? ""}
            onTitleChange={handleTitleChange}
            onSlugChange={(nextSlug) => {
              setSlug(nextSlug);
              setSlugEdited(true);
            }}
            onExcerptChange={setExcerpt}
            onEditorChange={({ bodyJson: nextJson, html }) => {
              setBodyJson(nextJson);
              setContentHtml(html);
            }}
          />

          <ArticleSeoPanel
            title={title}
            slug={slug}
            excerpt={excerpt}
            seoTitle={seoTitle}
            seoDescription={seoDescription}
            initiallyOpen={Boolean(initialArticle?.seoTitle || initialArticle?.seoDescription)}
            onSeoTitleChange={setSeoTitle}
            onSeoDescriptionChange={setSeoDescription}
          />
        </div>

        <ArticleSidebarControls
          title={title}
          slug={slug}
          status={status}
          publishedAt={publishedAt}
          categoryId={categoryId}
          categories={categories}
          coverImageUrl={coverImageUrl}
          linkedProductId={linkedProductId}
          products={products}
          onStatusChange={setStatus}
          onPublishedAtChange={setPublishedAt}
          onCategoryIdChange={setCategoryId}
          onCategoryCreated={(created) => {
            setCategories((prev) => [...prev, created]);
            setCategoryId(String(created.id));
          }}
          onCoverImageUrlChange={setCoverImageUrl}
          onLinkedProductIdChange={setLinkedProductId}
          onError={setErrorMsg}
        />
      </div>
    </div>
  );
}
