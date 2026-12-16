import { describe, expect, it } from "vitest";
import {
  BuilderConfigInputSchema,
  BuilderService,
  MAX_BUDGET_SEN,
  MIN_BUDGET_SEN,
} from "@/services/builder/builder.service";

describe("BuilderService & Server-Side Pricing Validation", () => {
  it("computes authoritative server pricing and strips tampered client price fields", () => {
    const base = BuilderService.getDefaultConfig("him-perf-01");
    const tamperedPayload = {
      ...base,
      totalSen: 100, // Attempted price tampering
      boxFeeSen: 0,
      items: [{ productId: "him-perf-01", quantity: 1, unitPriceSen: 100 }],
      packaging: {
        ribbonId: "crimson-velvet", // +800 sen
        linerId: "warm-ivory-silk", // +1000 sen
        waxSealId: "gold-aureve", // +600 sen
        priceHiddenSlip: true,
      },
    };

    const parsed = BuilderConfigInputSchema.parse(tamperedPayload);
    const evaluation = BuilderService.evaluateConfiguration(parsed);

    // Signature Box (2800) + Obsidian Ember (17800) + Packaging (800 + 1000 + 600 = 2400) = 23000 sen
    expect(evaluation.pricing.boxFeeSen).toBe(2800);
    expect(evaluation.pricing.itemsSubtotalSen).toBe(17800);
    expect(evaluation.pricing.packagingFeeSen).toBe(2400);
    expect(evaluation.pricing.totalSen).toBe(23000);
    expect(evaluation.isValidForCart).toBe(true);
  });

  it("rejects pre-composed curated boxes (product eligibility rule)", () => {
    const config = BuilderService.getDefaultConfig();
    config.items = [{ productId: "him-box-01", quantity: 1 }];

    const evaluation = BuilderService.evaluateConfiguration(config);
    expect(evaluation.isValidForCart).toBe(false);
    expect(evaluation.issues.some((i) => i.code === "PRODUCT_INELIGIBLE")).toBe(true);
  });

  it("rejects Grand-only items in Petite box and rejects capacity overflow", () => {
    const config = BuilderService.getDefaultConfig();
    config.boxSize = "petite"; // 6 CU limit
    config.items = [{ productId: "flower-05", quantity: 1 }]; // Grand-only bouquet

    const incompat = BuilderService.evaluateConfiguration(config);
    expect(incompat.isValidForCart).toBe(false);
    expect(incompat.issues.some((i) => i.code === "INCOMPATIBLE_BOX_SIZE")).toBe(true);

    // Now test capacity overflow in Petite (6 CU limit) using two 4-CU perfumes = 8 CU
    config.items = [
      { productId: "him-perf-01", quantity: 1 },
      { productId: "him-perf-02", quantity: 1 },
    ];
    const overflow = BuilderService.evaluateConfiguration(config);
    expect(overflow.isValidForCart).toBe(false);
    expect(overflow.issues.some((i) => i.code === "CAPACITY_EXCEEDED")).toBe(true);
  });

  it("rejects quantities exceeding inventory and enforces min/max budget bounds", () => {
    const config = BuilderService.getDefaultConfig("him-perf-01");
    config.budgetSen = MIN_BUDGET_SEN - 100; // Below RM 100 minimum
    config.items = [{ productId: "her-watch-06", quantity: 9 }]; // Only 8 in stock (within schema max 10)

    const evaluation = BuilderService.evaluateConfiguration(config);
    expect(evaluation.isValidForCart).toBe(false);
    expect(evaluation.issues.some((i) => i.code === "BUDGET_OUT_OF_RANGE")).toBe(true);
    expect(evaluation.issues.some((i) => i.code === "INSUFFICIENT_INVENTORY")).toBe(true);

    // Above max budget
    config.budgetSen = MAX_BUDGET_SEN + 500;
    const overMax = BuilderService.evaluateConfiguration(config);
    expect(overMax.issues.some((i) => i.code === "BUDGET_OUT_OF_RANGE")).toBe(true);
  });
});
