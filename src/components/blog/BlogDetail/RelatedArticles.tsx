import Heading from "@/components/ui/Heading";
import BlogArticleCard from "../BlogList/BlogArticleCard";
import { BlogArticle } from "@/types/blog/blog";

export default function RelatedArticles({ related }: { related: BlogArticle[] }) {
  if (!related || related.length === 0) return null;

  return (
    <section className="space-y-4">
      <div className="flex items-center gap-2.5">
        <span className="h-5 w-1 rounded-full bg-[var(--color-brand-300)]" aria-hidden="true" />
        <Heading level={3} className="text-lg sm:text-xl font-bold text-[var(--color-brand-400)]">
          Bài viết liên quan
        </Heading>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {related.map((r) => (
          <BlogArticleCard key={r.id} item={r} enableSharedTransition={false} />
        ))}
      </div>
    </section>
  );
}
