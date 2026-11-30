"use client";

import React from "react";
import dynamic from "next/dynamic";
import clsx from "clsx";
import Input from "@/components/ui/Input";
import { slugifyVi } from "@/lib/slug";

const TiptapBodyEditor = dynamic(() => import("@/components/admin/articles/TiptapBodyEditor"), {
  ssr: false,
  loading: () => <div className="h-64 animate-pulse rounded-[8px] border border-brand-100 bg-bg-muted" />,
});

interface ArticleMainEditorProps {
  title: string;
  slug: string;
  excerpt: string;
  initialBodyJson: Record<string, unknown> | null;
  initialContentHtml: string;
  onTitleChange: (value: string) => void;
  onSlugChange: (slug: string) => void;
  onExcerptChange: (excerpt: string) => void;
  onEditorChange: (payload: { bodyJson: Record<string, unknown>; html: string }) => void;
}

export function ArticleMainEditor({
  title,
  slug,
  excerpt,
  initialBodyJson,
  initialContentHtml,
  onTitleChange,
  onSlugChange,
  onExcerptChange,
  onEditorChange,
}: ArticleMainEditorProps) {
  return (
    <section className="rounded-[12px] border border-brand-100 bg-bg-page p-5 space-y-4">
      <Input
        label="Tiêu đề bài viết"
        required
        value={title}
        onChange={(e) => onTitleChange(e.target.value)}
        placeholder="VD: Cách chọn kích thước sofa góc chữ L cho phòng khách chung cư 20m²"
        fullWidth
      />

      <Input
        label="Đường dẫn (Slug)"
        required
        value={slug}
        onChange={(e) => onSlugChange(slugifyVi(e.target.value))}
        placeholder="cach-chon-kich-thuoc-sofa-goc-chu-l"
        helperText="Tự sinh từ tiêu đề, có thể chỉnh sửa trực tiếp"
        fullWidth
      />

      <div>
        <div className="mb-1.5 flex items-center justify-between gap-2">
          <label htmlFor="article-excerpt" className="text-sm font-medium text-text-default">
            Đoạn trích dẫn (Excerpt)
          </label>
          <span className={clsx("text-xs", excerpt.length >= 160 ? "text-amber-700 font-medium" : "text-text-muted")}>
            {excerpt.length} / 160 ký tự
          </span>
        </div>
        <textarea
          id="article-excerpt"
          rows={3}
          maxLength={160}
          value={excerpt}
          onChange={(e) => onExcerptChange(e.target.value.slice(0, 160))}
          placeholder="Tóm tắt ngắn hiển thị ở danh sách bài viết và thẻ chia sẻ mạng xã hội (tối đa 160 ký tự)..."
          className="block w-full rounded-[8px] border border-brand-100 bg-bg-page px-3 py-2 text-sm text-text-default placeholder:text-text-muted/70 transition-colors hover:border-brand-200 focus:border-brand-300 focus:outline-none focus:ring-[3px] focus:ring-brand-50"
        />
      </div>

      <div>
        <span className="block text-sm font-medium text-text-default mb-1.5">
          Nội dung bài viết <span className="text-red-600">*</span>
        </span>
        <TiptapBodyEditor
          initialBodyJson={initialBodyJson}
          initialHtml={initialContentHtml}
          folder={`articles/${slug || "draft"}`}
          onChange={onEditorChange}
        />
      </div>
    </section>
  );
}
