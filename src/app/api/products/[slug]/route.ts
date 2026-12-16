import { NextResponse } from "next/server";
import { CatalogService } from "@/services/catalog/catalog.service";

export async function GET(
  _request: Request,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;
  const product = CatalogService.getProductBySlug(slug);

  if (!product) {
    return NextResponse.json(
      {
        data: null,
        error: {
          code: "PRODUCT_NOT_FOUND",
          message: `No active product found for slug "${slug}".`,
        },
      },
      { status: 404 }
    );
  }

  return NextResponse.json(
    {
      data: {
        product,
        related: CatalogService.getRelatedProducts(product, 3),
        source: "development_fixtures",
      },
      error: null,
    },
    { status: 200 }
  );
}
