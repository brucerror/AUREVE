import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { CatalogService } from "@/services/catalog/catalog.service";

const QuerySchema = z.object({
  q: z.string().optional(),
  category: z
    .enum(["curated-boxes", "fragrance", "accessories", "flowers", "chocolates", "cards"])
    .optional(),
  recipient: z.enum(["her", "him", "friend", "parents", "colleague"]).optional(),
  occasion: z
    .enum(["birthday", "anniversary", "celebrations", "appreciation", "festive"])
    .optional(),
  minPriceSen: z.coerce.number().int().nonnegative().optional(),
  maxPriceSen: z.coerce.number().int().nonnegative().optional(),
  boxSize: z.enum(["petite", "signature", "grand"]).optional(),
  inStockOnly: z
    .enum(["true", "false"])
    .transform((v) => v === "true")
    .optional(),
  sort: z.enum(["featured", "price_asc", "price_desc", "newest"]).optional(),
});

export async function GET(request: NextRequest) {
  const raw = Object.fromEntries(request.nextUrl.searchParams.entries());
  const parsed = QuerySchema.safeParse(raw);

  if (!parsed.success) {
    return NextResponse.json(
      {
        data: null,
        error: {
          code: "INVALID_FILTER_PARAMS",
          message: "Invalid catalog filter parameters.",
          details: parsed.error.flatten(),
        },
      },
      { status: 400 }
    );
  }

  const products = CatalogService.listProducts(parsed.data);

  return NextResponse.json(
    {
      data: {
        products,
        total: products.length,
        source: "development_fixtures",
      },
      error: null,
    },
    { status: 200 }
  );
}
