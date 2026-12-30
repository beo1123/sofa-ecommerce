import Link from "next/link";
import Grid, { GridItem } from "@/components/ui/Grid";
import BlogArticleCard from "./BlogArticleCard";
import { BlogArticle } from "@/types/blog/blog";

export default function BlogGrid({ items }: { items: BlogArticle[] }) {
  if (!items || items.length === 0) {
    return (
      <div className="rounded-2xl border border-[var(--color-brand-100)] bg-[var(--color-bg-muted)] px-6 py-14 text-center">
        <p className="text-base font-semibold text-[var(--color-brand-400)]">
          Chưa có bài viết nào trong chuyên mục này
        </p>
        <p className="mt-1.5 text-sm text-[var(--color-text-muted)]">
          Nội dung đang được đội ngũ Sofa Phạm Gia cập nhật. Bạn có thể xem các bài viết khác nhé.
        </p>
        <Link
          href="/bai-viet"
          className="mt-4 inline-flex h-9 items-center rounded-full bg-[var(--color-brand-400)] px-4 text-xs font-semibold text-white transition-colors hover:bg-[var(--color-brand-300)]">
          Xem tất cả bài viết
        </Link>
      </div>
    );
  }

  return (
    <Grid className="pb-10" cols={1} responsive={{ sm: 2, lg: 3 }} gap="xl">
      {items.map((item) => (
        <GridItem key={item.id}>
          <BlogArticleCard item={item} />
        </GridItem>
      ))}
    </Grid>
  );
}
