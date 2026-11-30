import { ViewTransition } from "react";
import BlogCategoryFilter from "@/components/blog/BlogList/BlogCategoryFilter";
import BlogGrid from "@/components/blog/BlogList/BlogGrid";
import BlogHeader from "@/components/blog/BlogList/BlogHeader";
import { DirectionalTransition } from "@/components/ui/DirectionalTransition";
import { prisma } from "@/lib/prisma";
import { generateHomeMetadata } from "@/seo/generators/generateMetadata";
import { ArticleService } from "@/services/article.service";
import { ArticleCategory } from "@/services/articleCategory.service";
const articleService = new ArticleService(prisma);
const categoryService = new ArticleCategory(prisma);

export const metadata = {
  ...generateHomeMetadata(),
  title: "Bài viết nội thất Sofa Phạm Gia",
  description: "Tin tức, xu hướng nội thất, kinh nghiệm chọn sofa và kiến thức hữu ích từ Sofa Phạm Gia.",
};

export const revalidate = 3600;
export default async function BlogPage(props: { searchParams: Promise<{ page?: string; category?: string }> }) {
  const searchParams = await props.searchParams;

  const page = Number(searchParams.page) || 1;
  const perPage = 9;
  const skip = (page - 1) * perPage;
  const categorySlug = searchParams.category;

  const [categories, articleItems] = await Promise.all([
    categoryService.getAllArticleCategory(1, 100, 0),
    categorySlug
      ? articleService.getArticleByCategory(categorySlug).then((res) => res.data.articles)
      : articleService.getAllArticle(page, perPage, skip).then((res) => res.data),
  ]);

  return (
    <DirectionalTransition>
      <ViewTransition enter="slide-up" default="none">
        <div className="min-h-screen py-4 sm:py-8 lg:py-10 space-y-6 sm:space-y-8">
          <BlogHeader />
          <div>
            <BlogCategoryFilter categories={categories.data} selected={categorySlug} />
            <BlogGrid items={articleItems} />
          </div>
        </div>
      </ViewTransition>
    </DirectionalTransition>
  );
}
