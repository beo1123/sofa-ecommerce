import { NextResponse } from "next/server";
import { ProductService } from "@/services/products.service";
import { PUBLIC_CACHE_HEADERS, fail, normalizeError, ok } from "@/server/utils/api";
import { prisma } from "@/lib/prisma";

export async function GET(_: Request, context: { params: Promise<{ slug: string }> }) {
  try {
    const { slug } = await context.params;
    const service = new ProductService(prisma);
    const product = await service.getProductBySlug(slug);

    if (!product)
      return NextResponse.json(fail("Product not found", "NOT_FOUND"), {
        status: 404,
      });

    return NextResponse.json(ok(product), { headers: PUBLIC_CACHE_HEADERS });
  } catch (err) {
    const { status, payload } = normalizeError(err);
    return NextResponse.json(payload, { status });
  }
}
