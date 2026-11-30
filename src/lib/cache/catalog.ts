import { cache } from "react";
import { unstable_cache } from "next/cache";
import { prisma } from "@/lib/prisma";
import { StorefrontService } from "@/services/storefront.service";

const storefrontService = new StorefrontService(prisma);

const getUncachedOrTimedCatalog = unstable_cache(
  async () => storefrontService.getPublishedCatalog(),
  ["storefront-published-catalog"],
  {
    revalidate: 300,
    tags: ["catalog", "products", "categories"],
  }
);

/**
 * Per-request + cross-request cached published catalog for `/san-pham`.
 */
export const getCachedPublishedCatalog = cache(async () => getUncachedOrTimedCatalog());
