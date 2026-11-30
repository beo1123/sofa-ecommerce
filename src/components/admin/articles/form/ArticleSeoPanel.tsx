"use client";

import React, { useState } from "react";
import { IconChevronDown, IconChevronUp } from "@tabler/icons-react";
import Input from "@/components/ui/Input";

interface ArticleSeoPanelProps {
  title: string;
  slug: string;
  excerpt: string;
  seoTitle: string;
  seoDescription: string;
  initiallyOpen: boolean;
  onSeoTitleChange: (val: string) => void;
  onSeoDescriptionChange: (val: string) => void;
}

export function ArticleSeoPanel({
  title,
  slug,
  excerpt,
  seoTitle,
  seoDescription,
  initiallyOpen,
  onSeoTitleChange,
  onSeoDescriptionChange,
}: ArticleSeoPanelProps) {
  const [seoOpen, setSeoOpen] = useState(initiallyOpen);

  return (
    <section className="rounded-[12px] border border-brand-100 bg-bg-page">
      <button
        type="button"
        onClick={() => setSeoOpen((prev) => !prev)}
        aria-expanded={seoOpen}
        className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left cursor-pointer">
        <div>
          <h3 className="text-sm font-semibold text-brand-400">Tối ưu SEO (seoTitle & seoDescription)</h3>
          <p className="text-xs text-text-muted">Tùy chỉnh tiêu đề và mô tả hiển thị trên Google Search</p>
        </div>
        {seoOpen ? (
          <IconChevronUp size={18} stroke={1.75} className="text-brand-300" />
        ) : (
          <IconChevronDown size={18} stroke={1.75} className="text-brand-300" />
        )}
      </button>

      {seoOpen && (
        <div className="space-y-4 border-t border-brand-100 px-5 py-4 animate-fadeIn">
          <Input
            label="SEO Title"
            value={seoTitle}
            onChange={(e) => onSeoTitleChange(e.target.value)}
            placeholder={title || "Tiêu đề SEO (khuyến nghị ≤ 60 ký tự)"}
            helperText={`${seoTitle.length} ký tự`}
            fullWidth
          />

          <div>
            <label htmlFor="article-seo-desc" className="block text-sm font-medium text-text-default mb-1.5">
              SEO Description
            </label>
            <textarea
              id="article-seo-desc"
              rows={3}
              maxLength={320}
              value={seoDescription}
              onChange={(e) => onSeoDescriptionChange(e.target.value)}
              placeholder={excerpt || "Mô tả SEO hiển thị dưới tiêu đề bài viết trên kết quả tìm kiếm..."}
              className="block w-full rounded-[8px] border border-brand-100 bg-bg-page px-3 py-2 text-sm text-text-default placeholder:text-text-muted/70 transition-colors hover:border-brand-200 focus:border-brand-300 focus:outline-none focus:ring-[3px] focus:ring-brand-50"
            />
            <p className="mt-1 text-xs text-text-muted">{seoDescription.length} / 160 ký tự khuyến nghị</p>
          </div>

          {/* SERP preview */}
          <div className="rounded-[8px] border border-brand-100 bg-bg-muted p-3.5 space-y-1">
            <p className="text-[11px] text-brand-300">
              https://sofaphamgia.com/bai-viet/{slug || "duong-dan-bai-viet"}
            </p>
            <p className="text-sm font-semibold text-brand-400">
              {seoTitle || title || "Tiêu đề bài viết — Sofa Phạm Gia"}
            </p>
            <p className="line-clamp-2 text-xs text-text-muted">
              {seoDescription || excerpt || "Kinh nghiệm chọn sofa xưởng đóng theo yêu cầu tại Sofa Phạm Gia TP.HCM."}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
