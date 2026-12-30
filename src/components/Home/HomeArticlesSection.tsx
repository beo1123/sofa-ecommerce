import Link from "next/link";
import Container from "@/components/ui/Container";
import Heading from "@/components/ui/Heading";
import { SafeImage } from "@/components/ui/SafeImage";
import { ArticleService } from "@/services/article.service";
import { prisma } from "@/lib/prisma";

const articleService = new ArticleService(prisma);

export default async function HomeArticlesSection() {
  const {
    data: { articles },
  } = await articleService.getLatestArticle(3);

  if (!articles || articles.length === 0) return null;

  return (
    <section id="home-articles" className="bg-bg-muted py-10 sm:py-14 lg:py-16">
      <Container>
        <div className="mb-6 sm:mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-2 sm:gap-4">
          <Heading level={2} className="text-text-default">
            Kinh nghiệm chọn sofa
          </Heading>
          <Link href="/bai-viet" className="text-sm font-medium text-brand-400 hover:text-brand-300 transition-colors">
            Đọc thêm bài viết →
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map((article) => (
            <Link
              key={article.id}
              href={`/bai-viet/${article.slug}`}
              className="group flex flex-col overflow-hidden rounded-xl border border-brand-100 bg-bg-page transition-colors duration-150 hover:border-brand-300">
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-brand-50">
                <SafeImage
                  src={article.thumbnail || "/images/404.jpg"}
                  alt={article.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </div>
              <div className="flex flex-1 flex-col p-4 sm:p-5">
                <h3 className="line-clamp-2 text-base font-semibold leading-snug text-text-default group-hover:text-brand-400">
                  {article.title}
                </h3>
                {article.excerpt && (
                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-text-muted">{article.excerpt}</p>
                )}
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
