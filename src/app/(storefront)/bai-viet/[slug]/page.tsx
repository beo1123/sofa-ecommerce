// FILE: src/app/(storefront)/bai-viet/[slug]/page.tsx
import { cache, Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { DirectionalTransition } from "@/components/ui/DirectionalTransition";
import ArticleHeader from "@/components/blog/BlogDetail/ArticleHeader";
import ArticleContent from "@/components/blog/BlogDetail/ArticleContent";
import RelatedArticles from "@/components/blog/BlogDetail/RelatedArticles";
import type { blogDetail } from "@/types/blog/blogDetail";
import { prisma } from "@/lib/prisma";
import { estimateReadingTimeMinutes } from "@/lib/tiptap-extensions";
import { renderArticleBodyHtml } from "@/lib/tiptap-server";
import { resolveWorkshopCode } from "@/lib/slug";
import { generateArticleMetadata } from "@/seo/generators/generateMetadata";

export const revalidate = 3600;

type Params = { slug: string };

interface PageProps {
  params: Promise<Params>;
}

const getCachedArticlePageData = cache(async (slug: string) => {
  const article = await prisma.article.findUnique({
    where: { slug },
    select: {
      id: true,
      title: true,
      slug: true,
      excerpt: true,
      content: true,
      thumbnail: true,
      coverImageUrl: true,
      bodyJson: true,
      seoTitle: true,
      seoDescription: true,
      publishedAt: true,
      status: true,
      categoryId: true,
      category: {
        select: {
          id: true,
          name: true,
          slug: true,
        },
      },
      author: {
        select: {
          id: true,
          displayName: true,
        },
      },
      linkedProduct: {
        select: {
          title: true,
          slug: true,
          workshopCode: true,
        },
      },
    },
  });

  if (!article || article.status !== "PUBLISHED") {
    return null;
  }

  return article;
});

async function RelatedArticlesSection({ articleId, categoryId }: { articleId: number; categoryId: number | null }) {
  if (!categoryId) return null;

  const rawRelated = await prisma.article.findMany({
    where: {
      categoryId,
      status: "PUBLISHED",
      id: { not: articleId },
    },
    select: {
      id: true,
      title: true,
      slug: true,
      excerpt: true,
      thumbnail: true,
      coverImageUrl: true,
      publishedAt: true,
    },
    orderBy: { publishedAt: "desc" },
    take: 3,
  });

  const related = rawRelated.map(({ coverImageUrl, thumbnail, ...rest }) => ({
    ...rest,
    thumbnail: coverImageUrl || thumbnail,
  }));

  return <RelatedArticles related={related} />;
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;

  try {
    const article = await getCachedArticlePageData(slug);
    if (!article) return {};

    return generateArticleMetadata({
      title: article.seoTitle || article.title,
      slug: article.slug,
      excerpt: article.seoDescription || article.excerpt,
      thumbnail: article.coverImageUrl || article.thumbnail,
      publishedAt: article.publishedAt,
    });
  } catch {
    return {};
  }
}

export default async function ArticlePage(props: PageProps) {
  const { slug } = await props.params;
  const articleRow = await getCachedArticlePageData(slug).catch(() => null);

  if (!articleRow) return notFound();

  const article: blogDetail = {
    id: articleRow.id,
    title: articleRow.title,
    slug: articleRow.slug,
    excerpt: articleRow.excerpt,
    content: articleRow.content,
    thumbnail: articleRow.coverImageUrl || articleRow.thumbnail,
    publishedAt: articleRow.publishedAt,
    status: articleRow.status,
    category: articleRow.category,
    author: articleRow.author,
  };

  const renderedHtml = renderArticleBodyHtml(articleRow.bodyJson, article.content);
  const readingTimeMinutes = estimateReadingTimeMinutes(renderedHtml);

  return (
    <DirectionalTransition>
      <div className="py-5 sm:py-10 lg:py-12 text-text-default">
        <div className="max-w-4xl mx-auto space-y-8 sm:space-y-10">
          <div className="rounded-[12px] border border-brand-100 bg-bg-page p-4 sm:p-8 lg:p-10 space-y-6 sm:space-y-8">
            <ArticleHeader article={article} readingTimeMinutes={readingTimeMinutes} />
            <div className="tiptap-editor-content">
              <ArticleContent content={renderedHtml} />
            </div>

            {articleRow.linkedProduct &&
              (() => {
                const linkedCode = resolveWorkshopCode(
                  articleRow.linkedProduct.workshopCode,
                  articleRow.linkedProduct.title
                );
                return (
                  <div className="flex flex-wrap items-center justify-between gap-3 rounded-[12px] border border-brand-100 bg-bg-muted p-4">
                    <div>
                      <p className="text-xs font-medium text-text-muted">Sản phẩm nhắc đến trong bài viết</p>
                      <p className="mt-0.5 text-sm font-semibold text-brand-400">
                        {linkedCode ? `[${linkedCode}] ` : ""}
                        {articleRow.linkedProduct.title}
                      </p>
                    </div>
                    <Link
                      href={`/san-pham/${articleRow.linkedProduct.slug}`}
                      transitionTypes={["nav-forward"]}
                      className="inline-flex h-9 items-center rounded-[8px] bg-brand-400 px-4 text-xs font-medium text-white transition-colors hover:bg-brand-300">
                      Xem chi tiết sản phẩm
                    </Link>
                  </div>
                );
              })()}
          </div>

          <Suspense fallback={<div className="h-44 animate-pulse rounded-[12px] bg-bg-muted" />}>
            <RelatedArticlesSection articleId={articleRow.id} categoryId={articleRow.categoryId} />
          </Suspense>
        </div>
      </div>
    </DirectionalTransition>
  );
}
