import { ViewTransition } from "react";
import Link from "next/link";
import { SafeImage } from "@/components/ui/SafeImage";
import { formatVNDate } from "@/lib/helpers";
import { BlogArticle } from "@/types/blog/blog";

export default function BlogArticleCard({
  item,
  enableSharedTransition = true,
}: {
  item: BlogArticle;
  enableSharedTransition?: boolean;
}) {
  const imageNode = (
    <SafeImage
      src={item.thumbnail ?? "/images/404.jpg"}
      alt={item.title}
      fill
      sizes="(max-width: 768px) 100vw, 33vw"
      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
    />
  );

  return (
    <Link
      href={`/bai-viet/${item.slug}`}
      prefetch={true}
      transitionTypes={["nav-forward"]}
      className="group flex h-full flex-col overflow-hidden rounded-xl border border-brand-100 bg-bg-page transition-colors duration-150 hover:border-brand-300">
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-brand-50">
        {enableSharedTransition ? (
          <ViewTransition name={`article-cover-${item.slug}`} share="morph" default="none">
            {imageNode}
          </ViewTransition>
        ) : (
          imageNode
        )}
      </div>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <h3 className="line-clamp-2 text-base font-semibold leading-snug text-text-default transition-colors group-hover:text-brand-400">
          {item.title}
        </h3>

        {item.excerpt && <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-text-muted">{item.excerpt}</p>}

        <div className="mt-auto flex items-center justify-between border-t border-brand-100/80 pt-3 mt-4 text-xs text-text-muted">
          <span>{item.publishedAt ? formatVNDate(item.publishedAt) : "—"}</span>
          <span className="font-medium text-brand-400">Đọc tiếp →</span>
        </div>
      </div>
    </Link>
  );
}
