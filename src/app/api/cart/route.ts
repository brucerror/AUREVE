import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { BuilderConfigInputSchema, BuilderService } from "@/services/builder/builder.service";
import { BuilderStorageService } from "@/services/builder/storage.service";
import { CatalogService } from "@/services/catalog/catalog.service";
import type { CartItem } from "@/types/builder";

const AddCustomGiftSchema = z.object({
  type: z.literal("custom_gift_box"),
  config: BuilderConfigInputSchema,
});

const AddStandardProductSchema = z.object({
  type: z.literal("standard_product"),
  productId: z.string().min(1),
  quantity: z.number().int().min(1).max(10).default(1),
});

const AddCartSchema = z.discriminatedUnion("type", [
  AddCustomGiftSchema,
  AddStandardProductSchema,
]);

function summarizeCart(items: CartItem[]) {
  const subtotalSen = items.reduce(
    (sum, item) =>
      sum + (item.type === "custom_gift_box" ? item.evaluation.pricing.totalSen : item.lineTotalSen),
    0
  );
  return { items, itemCount: items.length, subtotalSen };
}

export async function GET() {
  const items = BuilderStorageService.listCart();
  return NextResponse.json({ data: summarizeCart(items), error: null }, { status: 200 });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = AddCartSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          data: null,
          error: {
            code: "INVALID_CART_PAYLOAD",
            message: "Invalid cart request payload.",
            details: parsed.error.flatten(),
          },
        },
        { status: 400 }
      );
    }

    if (parsed.data.type === "custom_gift_box") {
      const evaluation = BuilderService.evaluateConfiguration(parsed.data.config);
      if (!evaluation.isValidForCart) {
        const blocking = evaluation.issues.filter((i) => i.severity === "error");
        return NextResponse.json(
          {
            data: { evaluation },
            error: {
              code: "CUSTOM_GIFT_VALIDATION_FAILED",
              message:
                blocking[0]?.message ??
                "Gift configuration failed server validation and cannot be added to bag.",
              details: blocking,
            },
          },
          { status: 422 }
        );
      }

      const item: CartItem = {
        id: `cart-box-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        type: "custom_gift_box",
        createdAt: new Date().toISOString(),
        config: parsed.data.config,
        evaluation,
      };
      const items = BuilderStorageService.addCartItem(item);
      return NextResponse.json({ data: { added: item, ...summarizeCart(items) }, error: null }, { status: 201 });
    }

    // Standard catalogue product
    const { productId, quantity } = parsed.data;
    const product = CatalogService.listProducts().find((p) => p.id === productId);
    if (!product || !product.isActive) {
      return NextResponse.json(
        {
          data: null,
          error: { code: "PRODUCT_NOT_FOUND", message: "Product not found in active catalogue." },
        },
        { status: 404 }
      );
    }

    if (product.availability === "out_of_stock" || quantity > product.inventory) {
      return NextResponse.json(
        {
          data: null,
          error: {
            code: "INSUFFICIENT_INVENTORY",
            message: `Only ${product.inventory} unit(s) of "${product.name}" available.`,
          },
        },
        { status: 422 }
      );
    }

    const item: CartItem = {
      id: `cart-item-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      type: "standard_product",
      createdAt: new Date().toISOString(),
      productId: product.id,
      slug: product.slug,
      name: product.name,
      imageUrl: product.images[0]?.url ?? "/images/catalog/him-box-1.jpg",
      unitPriceSen: product.priceSen,
      quantity,
      lineTotalSen: product.priceSen * quantity,
    };

    const items = BuilderStorageService.addCartItem(item);
    return NextResponse.json({ data: { added: item, ...summarizeCart(items) }, error: null }, { status: 201 });
  } catch {
    return NextResponse.json(
      {
        data: null,
        error: { code: "INVALID_JSON", message: "Malformed JSON request body." },
      },
      { status: 400 }
    );
  }
}
