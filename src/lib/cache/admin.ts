import { cache } from "react";
import { prisma } from "@/lib/prisma";

/**
 * Request-scoped React cache for pending ("new") inquiry count in AdminLayout & Dashboard.
 */
export const getNewInquiriesCount = cache(async (): Promise<number> => {
  return prisma.inquiry.count({
    where: { status: "new" },
  });
});
