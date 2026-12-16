import React from "react";
import { notFound } from "next/navigation";
import { SiteShell } from "@/components/layout";
import { ProductDetailView } from "@/components/catalog/ProductDetailView";
import { CatalogService } from "@/services/catalog/catalog.service";

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = CatalogService.getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const related = CatalogService.getRelatedProducts(product, 3);

  return (
    <SiteShell>
      <ProductDetailView product={product} related={related} />
    </SiteShell>
  );
}
