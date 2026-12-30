// FILE: src/app/(storefront)/bai-viet/[slug]/page.tsx
import { cache, Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { IconArrowLeft, IconChevronRight, IconMessageCircle, IconPhone } from "@tabler/icons-react";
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
      <div className="py-5 sm:py-8 lg:py-12 px-3 sm:px-6 text-text-default">
        <div className="max-w-3xl lg:max-w-4xl mx-auto space-y-6 sm:space-y-10">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-text-muted">
            <Link href="/" className="hover:text-brand-400 transition-colors">
              Trang chủ
            </Link>
            <IconChevronRight size={14} stroke={1.75} className="shrink-0 opacity-60" aria-hidden="true" />
            <Link href="/bai-viet" transitionTypes={["nav-back"]} className="hover:text-brand-400 transition-colors">
              Kinh nghiệm
            </Link>
            {article.category && (
              <>
                <IconChevronRight size={14} stroke={1.75} className="shrink-0 opacity-60" aria-hidden="true" />
                <Link
                  href={`/bai-viet?category=${article.category.slug}`}
                  transitionTypes={["nav-back"]}
                  className="hover:text-brand-400 transition-colors">
                  {article.category.name}
                </Link>
              </>
            )}
          </nav>

          {/* Main article card */}
          <div className="rounded-2xl sm:rounded-3xl border border-brand-100 bg-bg-page p-5 sm:p-8 lg:p-12 shadow-[0_14px_40px_-22px_color-mix(in_srgb,var(--color-brand-400)_16%,transparent)] space-y-7 sm:space-y-9">
            <ArticleHeader article={article} readingTimeMinutes={readingTimeMinutes} />

            <div className="border-t border-brand-100/80 pt-6 sm:pt-8">
              <ArticleContent content={renderedHtml} />
            </div>

            {articleRow.linkedProduct &&
              (() => {
                const linkedCode = resolveWorkshopCode(
                  articleRow.linkedProduct.workshopCode,
                  articleRow.linkedProduct.title
                );
                return (
                  <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-brand-200/80 bg-brand-50/50 p-4 sm:p-5">
                    <div>
                      <p className="text-xs font-medium uppercase tracking-wider text-brand-300">
                        Sản phẩm gợi ý trong bài
                      </p>
                      <p className="mt-1 text-sm sm:text-base font-bold text-brand-400">
                        {linkedCode ? `[${linkedCode}] ` : ""}
                        {articleRow.linkedProduct.title}
                      </p>
                    </div>
                    <Link
                      href={`/san-pham/${articleRow.linkedProduct.slug}`}
                      transitionTypes={["nav-forward"]}
                      className="inline-flex h-10 shrink-0 items-center rounded-full bg-brand-400 px-5 text-xs sm:text-sm font-semibold text-white transition-colors hover:bg-brand-300">
                      Xem chi tiết sản phẩm
                    </Link>
                  </div>
                );
              })()}

            {/* Workshop Consultation CTA */}
            <div className="rounded-2xl border border-brand-100 bg-bg-muted p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="space-y-1">
                <p className="text-sm sm:text-base font-bold text-brand-400">
                  Cần tư vấn đóng sofa chuẩn kích thước phòng khách?
                </p>
                <p className="text-xs sm:text-sm text-text-muted">
                  Xưởng Sofa Phạm Gia TP.HCM đo đạc tận nơi, mang mẫu da/vải trực tiếp và báo giá tại xưởng.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <a
                  href="tel:0932111620"
                  className="inline-flex h-10 items-center gap-1.5 whitespace-nowrap rounded-full bg-brand-400 px-4 text-xs sm:text-sm font-semibold text-white transition-colors hover:bg-brand-300">
                  <IconPhone size={15} stroke={1.75} aria-hidden="true" />
                  <span>0932 111 620</span>
                </a>
                <a
                  href="https://zalo.me/0932111620"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-1.5 whitespace-nowrap rounded-full border border-brand-300 bg-bg-page px-4 text-xs sm:text-sm font-semibold text-brand-400 transition-colors hover:bg-brand-50">
                  <IconMessageCircle size={15} stroke={1.75} aria-hidden="true" />
                  <span>Nhắn Zalo</span>
                </a>
              </div>
            </div>

            <div className="pt-2">
              <Link
                href="/bai-viet"
                transitionTypes={["nav-back"]}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-300 hover:text-brand-400 transition-colors">
                <IconArrowLeft size={16} stroke={1.75} aria-hidden="true" />
                <span>Quay lại tất cả bài viết</span>
              </Link>
            </div>
          </div>

          <Suspense fallback={<div className="h-44 animate-pulse rounded-2xl bg-bg-muted" />}>
            <RelatedArticlesSection articleId={articleRow.id} categoryId={articleRow.categoryId} />
          </Suspense>
        </div>
      </div>
    </DirectionalTransition>
  );
}
