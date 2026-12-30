import Link from "next/link";
import Heading from "@/components/ui/Heading";
import { CategoryService } from "@/services/category.service";
import { prisma } from "@/lib/prisma";
import { SafeImage } from "@/components/ui/SafeImage";

const categoryService = new CategoryService(prisma);

export default async function BrowseByCategories() {
  const { data: categories } = await categoryService.getAll(1, 100, 0);

  return (
    <div>
      <div className="mb-6 sm:mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-2 sm:gap-4">
        <Heading level={2} className="text-text-default">
          Dáng sofa theo không gian
        </Heading>
        <Link href="/san-pham" className="text-sm font-medium text-brand-400 hover:text-brand-300 transition-colors">
          Xem tất cả mẫu →
        </Link>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-5">
        {categories.map((cat) => (
          <Link
            key={cat.slug}
            href={`/san-pham?category=${encodeURIComponent(cat.slug)}`}
            className="group relative aspect-[4/3] overflow-hidden rounded-xl border border-brand-100 bg-brand-50 transition-colors duration-150 hover:border-brand-300 flex flex-col justify-end">
            {cat.image ? (
              <SafeImage
                src={cat.image}
                alt={cat.name}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            ) : (
              <span className="absolute inset-0 bg-bg-subtle" />
            )}

            <span className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent transition-colors duration-300 group-hover:from-brand-400/80" />

            <div className="relative z-10 p-3 sm:p-4">
              <p className="truncate text-sm sm:text-base font-semibold text-white">{cat.name}</p>
              <p className="mt-0.5 text-xs text-white/80">Xem mẫu →</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
