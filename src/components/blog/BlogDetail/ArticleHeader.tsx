// FILE: components/blog/BlogDetail/ArticleHeader.tsx

import { ViewTransition } from "react";
import Link from "next/link";
import { IconCalendar, IconClock, IconUser } from "@tabler/icons-react";
import Heading from "@/components/ui/Heading";
import { formatVNDate } from "@/lib/helpers";
import { SafeImage } from "@/components/ui/SafeImage";
import { blogDetail } from "@/types/blog/blogDetail";

export default function ArticleHeader({
  article,
  readingTimeMinutes,
}: {
  article: blogDetail;
  readingTimeMinutes?: number;
}) {
  return (
    <header className="space-y-5 sm:space-y-6">
      {/* Category & Meta row */}
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs sm:text-sm text-[var(--color-text-muted)]">
        {article.category ? (
          <Link
            href={`/bai-viet?category=${article.category.slug}`}
            transitionTypes={["nav-back"]}
            className="inline-flex items-center rounded-full bg-[var(--color-brand-50)] px-3 py-1 text-xs font-semibold text-[var(--color-brand-400)] ring-1 ring-[var(--color-brand-100)] hover:bg-[var(--color-brand-100)] transition-colors">
            {article.category.name}
          </Link>
        ) : (
          <span className="inline-flex items-center rounded-full bg-[var(--color-bg-muted)] px-3 py-1 text-xs font-medium text-[var(--color-text-muted)]">
            Cẩm nang nội thất
          </span>
        )}

        <span className="inline-flex items-center gap-1.5">
          <IconCalendar size={14} stroke={1.75} className="text-[var(--color-brand-300)]" aria-hidden="true" />
          <span>{article.publishedAt ? formatVNDate(article.publishedAt) : "—"}</span>
        </span>

        {readingTimeMinutes ? (
          <span className="inline-flex items-center gap-1.5">
            <IconClock size={14} stroke={1.75} className="text-[var(--color-brand-300)]" aria-hidden="true" />
            <span>{readingTimeMinutes} phút đọc</span>
          </span>
        ) : null}

        {article.author?.displayName && (
          <span className="inline-flex items-center gap-1.5">
            <IconUser size={14} stroke={1.75} className="text-[var(--color-brand-300)]" aria-hidden="true" />
            <span>{article.author.displayName}</span>
          </span>
        )}
      </div>

      {/* Title */}
      <Heading
        level={1}
        className="text-2xl sm:text-3xl lg:text-[2.15rem] font-bold leading-[1.25] tracking-tight text-[var(--color-brand-400)]">
        {article.title}
      </Heading>

      {/* Standfirst / Excerpt */}
      {article.excerpt && (
        <p className="text-base sm:text-lg leading-relaxed text-[var(--color-text-muted)] border-l-[3px] border-[var(--color-brand-200)] pl-4">
          {article.excerpt}
        </p>
      )}

      {/* Cover Image */}
      {article.thumbnail && (
        <div className="overflow-hidden rounded-2xl border border-[var(--color-brand-100)] bg-[var(--color-bg-muted)] shadow-[0_14px_36px_-18px_color-mix(in_srgb,var(--color-brand-400)_22%,transparent)]">
          <ViewTransition name={`article-cover-${article.slug}`} share="morph" default="none">
            <SafeImage
              src={article.thumbnail}
              alt={article.title}
              width={1200}
              height={675}
              priority
              className="aspect-[16/9] w-full object-cover"
            />
          </ViewTransition>
        </div>
      )}
    </header>
  );
}
