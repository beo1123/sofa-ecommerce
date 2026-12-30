import Link from "next/link";
import Heading from "@/components/ui/Heading";
import StoreProductCard from "@/components/store/StoreProductCard";
import { SafeImage } from "@/components/ui/SafeImage";
import { formatVnd } from "@/lib/format";
import type { StoreProductCardItem } from "@/components/store/types";
import { ProductService } from "@/services/products.service";
import { prisma } from "@/lib/prisma";

const productService = new ProductService(prisma);

export default async function Featured() {
  const products = await productService.getFeaturedProducts(5);

  const items: StoreProductCardItem[] = products.map((product) => ({
    id: product.id,
    workshopCode: null,
    title: product.title,
    slug: product.slug,
    categorySlug: null,
    categoryName: null,
    primaryImageUrl: product.primaryImage?.url ?? null,
    primaryImageAlt: product.primaryImage?.alt ?? product.title,
    minPrice: product.priceMin ?? null,
    materialOptions: [],
    colorOptions: [],
    allowCustomSize: true,
    createdAt: "",
  }));

  if (items.length === 0) return null;

  const [spotlight, ...rest] = items;

  return (
    <div>
      <div className="mb-6 sm:mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-2 sm:gap-4">
        <Heading level={2} className="text-text-default">
          Thiết kế nổi bật
        </Heading>
        <Link href="/san-pham" className="text-sm font-medium text-brand-400 hover:text-brand-300 transition-colors">
          Khám phá thêm →
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-5">
        {/* Left Spotlight (6 cols) */}
        <Link
          href={`/san-pham/${spotlight.slug}`}
          prefetch={true}
          className="group lg:col-span-6 flex flex-col overflow-hidden rounded-xl border border-brand-100 bg-bg-page transition-colors duration-150 hover:border-brand-300">
          <div className="relative aspect-[4/3] lg:aspect-auto lg:flex-1 lg:min-h-[320px] w-full overflow-hidden bg-brand-50">
            <SafeImage
              src={spotlight.primaryImageUrl || "/images/404.jpg"}
              alt={spotlight.primaryImageAlt || spotlight.title}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
            />
          </div>
          <div className="p-4 sm:p-5 border-t border-brand-100">
            <p className="text-xs text-text-muted">Mẫu tiêu biểu • Tùy chỉnh kích thước</p>
            <h3 className="mt-1 text-base sm:text-lg font-semibold text-text-default group-hover:text-brand-400">
              {spotlight.title}
            </h3>
            <p className="mt-1.5 text-sm sm:text-base font-bold tabular-nums text-brand-400">
              {spotlight.minPrice !== null ? `Giá từ ${formatVnd(spotlight.minPrice)}` : "Liên hệ báo giá"}
            </p>
          </div>
        </Link>

        {/* Right 2x2 Grid (6 cols) */}
        <div className="lg:col-span-6 grid grid-cols-2 gap-3 sm:gap-5">
          {rest.slice(0, 4).map((product) => (
            <StoreProductCard key={product.id} product={product} enableSharedTransition={false} />
          ))}
        </div>
      </div>
    </div>
  );
}
