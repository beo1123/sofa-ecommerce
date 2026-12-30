import Link from "next/link";
import Heading from "@/components/ui/Heading";
import StoreProductCard from "@/components/store/StoreProductCard";
import type { StoreProductCardItem } from "@/components/store/types";
import { ProductService } from "@/services/products.service";
import { prisma } from "@/lib/prisma";

const productService = new ProductService(prisma);

export default async function BestSellers() {
  const products = await productService.getBestSellingProducts(8);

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

  return (
    <div>
      <div className="mb-6 sm:mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-2 sm:gap-4">
        <Heading level={2} className="text-text-default">
          Mẫu đóng nhiều tại xưởng
        </Heading>
        <Link href="/san-pham" className="text-sm font-medium text-brand-400 hover:text-brand-300 transition-colors">
          Xem toàn bộ sản phẩm →
        </Link>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
        {items.map((product) => (
          <StoreProductCard key={product.id} product={product} enableSharedTransition />
        ))}
      </div>
    </div>
  );
}
