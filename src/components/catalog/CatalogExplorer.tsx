"use client";

import React, { useMemo, useState } from "react";
import { RotateCcw, Search, SlidersHorizontal, X } from "lucide-react";
import { Container, Section } from "@/components/layout";
import { Badge, BodyText, Button, Eyebrow, Heading } from "@/components/ui";
import { CatalogService } from "@/services/catalog/catalog.service";
import { ProductCard } from "./ProductCard";
import type {
  BoxSizeCode,
  CatalogSortOption,
  OccasionSlug,
  ProductCategory,
  RecipientSlug,
} from "@/types/catalog";

interface CatalogExplorerProps {
  eyebrow: string;
  title: string;
  description: string;
  initialQuery?: string;
  lockedCategory?: ProductCategory;
  lockedRecipient?: RecipientSlug;
  lockedOccasion?: OccasionSlug;
}

const CATEGORY_OPTIONS: { value: ProductCategory; label: string }[] = [
  { value: "fragrance", label: "Fragrance" },
  { value: "accessories", label: "Watches & Jewellery" },
  { value: "curated-boxes", label: "Curated Boxes" },
  { value: "flowers", label: "Flowers" },
  { value: "chocolates", label: "Chocolates" },
  { value: "cards", label: "Personalised Cards" },
];

const RECIPIENT_OPTIONS: { value: RecipientSlug; label: string }[] = [
  { value: "her", label: "For Her" },
  { value: "him", label: "For Him" },
  { value: "friend", label: "Best Friend" },
  { value: "parents", label: "Parents" },
  { value: "colleague", label: "Colleague & Client" },
];

const OCCASION_OPTIONS: { value: OccasionSlug; label: string }[] = [
  { value: "birthday", label: "Birthdays" },
  { value: "anniversary", label: "Anniversaries" },
  { value: "celebrations", label: "Celebrations" },
  { value: "appreciation", label: "Appreciation" },
  { value: "festive", label: "Festive Editions" },
];

const BUDGET_OPTIONS: { id: string; label: string; minSen?: number; maxSen?: number }[] = [
  { id: "all", label: "All Prices" },
  { id: "under150", label: "Under RM 150", maxSen: 14999 },
  { id: "150to220", label: "RM 150 – RM 220", minSen: 15000, maxSen: 22000 },
  { id: "above220", label: "RM 220+", minSen: 22001 },
];

const BOX_OPTIONS: { value: BoxSizeCode; label: string }[] = [
  { value: "petite", label: "Petite Box (6 CU)" },
  { value: "signature", label: "Signature Box (12 CU)" },
  { value: "grand", label: "Grand Box (20 CU)" },
];

export function CatalogExplorer({
  eyebrow,
  title,
  description,
  initialQuery = "",
  lockedCategory,
  lockedRecipient,
  lockedOccasion,
}: CatalogExplorerProps) {
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [category, setCategory] = useState<ProductCategory | undefined>(lockedCategory);
  const [recipient, setRecipient] = useState<RecipientSlug | undefined>(lockedRecipient);
  const [occasion, setOccasion] = useState<OccasionSlug | undefined>(lockedOccasion);
  const [budgetId, setBudgetId] = useState("all");
  const [boxSize, setBoxSize] = useState<BoxSizeCode | undefined>(undefined);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [sort, setSort] = useState<CatalogSortOption>("featured");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const selectedBudget = BUDGET_OPTIONS.find((b) => b.id === budgetId) ?? BUDGET_OPTIONS[0];

  const products = useMemo(
    () =>
      CatalogService.listProducts({
        q: searchQuery,
        category: lockedCategory ?? category,
        recipient: lockedRecipient ?? recipient,
        occasion: lockedOccasion ?? occasion,
        minPriceSen: selectedBudget.minSen,
        maxPriceSen: selectedBudget.maxSen,
        boxSize,
        inStockOnly,
        sort,
      }),
    [
      searchQuery,
      lockedCategory,
      category,
      lockedRecipient,
      recipient,
      lockedOccasion,
      occasion,
      selectedBudget,
      boxSize,
      inStockOnly,
      sort,
    ]
  );

  const hasActiveFilters =
    Boolean(searchQuery.trim()) ||
    (!lockedCategory && Boolean(category)) ||
    (!lockedRecipient && Boolean(recipient)) ||
    (!lockedOccasion && Boolean(occasion)) ||
    budgetId !== "all" ||
    Boolean(boxSize) ||
    inStockOnly;

  const resetFilters = () => {
    setSearchQuery("");
    if (!lockedCategory) setCategory(undefined);
    if (!lockedRecipient) setRecipient(undefined);
    if (!lockedOccasion) setOccasion(undefined);
    setBudgetId("all");
    setBoxSize(undefined);
    setInStockOnly(false);
    setSort("featured");
  };

  const renderFilterControls = () => (
    <div className="space-y-6">
      {!lockedCategory && (
        <div className="space-y-2.5">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-gold-500">
            Category
          </p>
          <div className="flex flex-wrap gap-2 lg:flex-col lg:gap-1.5">
            {CATEGORY_OPTIONS.map((opt) => {
              const active = category === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setCategory(active ? undefined : opt.value)}
                  className={`rounded-[2px] border px-3 py-2 text-left text-xs font-medium transition-colors ${
                    active
                      ? "border-gold-500 bg-surface-hover text-ivory"
                      : "border-ivory/[0.08] bg-surface text-pearl hover:border-ivory/25 hover:text-ivory"
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {!lockedRecipient && (
        <div className="space-y-2.5">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-gold-500">
            Recipient
          </p>
          <div className="flex flex-wrap gap-2">
            {RECIPIENT_OPTIONS.map((opt) => {
              const active = recipient === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setRecipient(active ? undefined : opt.value)}
                  className={`rounded-full border px-3 py-1.5 text-xs transition-colors ${
                    active
                      ? "border-gold-500 bg-gold-500/15 text-gold-300"
                      : "border-ivory/15 bg-surface text-pearl hover:text-ivory"
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {!lockedOccasion && (
        <div className="space-y-2.5">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-gold-500">
            Occasion
          </p>
          <div className="flex flex-wrap gap-2">
            {OCCASION_OPTIONS.map((opt) => {
              const active = occasion === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setOccasion(active ? undefined : opt.value)}
                  className={`rounded-full border px-3 py-1.5 text-xs transition-colors ${
                    active
                      ? "border-gold-500 bg-gold-500/15 text-gold-300"
                      : "border-ivory/15 bg-surface text-pearl hover:text-ivory"
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>
      )}

      <div className="space-y-2.5">
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-gold-500">
          Budget (MYR)
        </p>
        <div className="flex flex-col gap-1.5">
          {BUDGET_OPTIONS.map((opt) => {
            const active = budgetId === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => setBudgetId(opt.id)}
                className={`rounded-[2px] border px-3 py-2 text-left text-xs transition-colors ${
                  active
                    ? "border-gold-500 bg-surface-hover text-ivory"
                    : "border-ivory/[0.08] bg-surface text-pearl hover:text-ivory"
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="space-y-2.5">
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-gold-500">
          Box Compatibility
        </p>
        <div className="flex flex-col gap-1.5">
          {BOX_OPTIONS.map((opt) => {
            const active = boxSize === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => setBoxSize(active ? undefined : opt.value)}
                className={`rounded-[2px] border px-3 py-2 text-left text-xs transition-colors ${
                  active
                    ? "border-gold-500 bg-surface-hover text-ivory"
                    : "border-ivory/[0.08] bg-surface text-pearl hover:text-ivory"
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      <label className="flex cursor-pointer items-center gap-3 rounded-[4px] border border-ivory/[0.08] bg-surface p-3 text-xs text-ivory-soft">
        <input
          type="checkbox"
          checked={inStockOnly}
          onChange={(e) => setInStockOnly(e.target.checked)}
          className="h-4 w-4 accent-[#D4AF72]"
        />
        <span>In Stock Only</span>
      </label>

      {hasActiveFilters && (
        <Button variant="ghost" size="sm" onClick={resetFilters} className="w-full">
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Reset All Filters</span>
        </Button>
      )}
    </div>
  );

  return (
    <Section surface="canvas" spacing="lg" className="pt-32 sm:pt-36">
      <Container size="wide">
        {/* Editorial Page Header */}
        <div className="mb-10 flex flex-col justify-between gap-6 border-b border-ivory/[0.08] pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl space-y-3">
            <Eyebrow>{eyebrow}</Eyebrow>
            <Heading as="h1">{title}</Heading>
            <BodyText size="lead" muted>
              {description}
            </BodyText>
          </div>
          <Badge variant="neutral" className="self-start lg:self-auto">
            Development Catalogue Fixtures
          </Badge>
        </div>

        {/* Search & Sort Bar */}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1 sm:max-w-md">
            <label htmlFor="catalog-search" className="sr-only">
              Search products
            </label>
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-mist"
              aria-hidden="true"
            />
            <input
              id="catalog-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search perfume, watch, cacao, SKU..."
              className="h-12 w-full rounded-[2px] border border-ivory/15 bg-surface pl-10 pr-10 text-sm text-ivory placeholder:text-mist focus:border-gold-500 focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
                className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-pearl hover:text-ivory"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="flex items-center justify-between gap-3 sm:justify-end">
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(true)}
              className="inline-flex h-11 items-center gap-2 rounded-[2px] border border-ivory/20 bg-surface px-4 text-xs font-semibold uppercase tracking-[0.1em] text-ivory lg:hidden"
            >
              <SlidersHorizontal className="h-4 w-4 text-gold-500" aria-hidden="true" />
              <span>Filters</span>
            </button>

            <div className="flex items-center gap-2">
              <label htmlFor="catalog-sort" className="text-xs uppercase tracking-[0.1em] text-pearl">
                Sort
              </label>
              <select
                id="catalog-sort"
                value={sort}
                onChange={(e) => setSort(e.target.value as CatalogSortOption)}
                className="h-11 rounded-[2px] border border-ivory/15 bg-surface px-3 text-xs font-medium text-ivory focus:border-gold-500 focus:outline-none"
              >
                <option value="featured">Featured</option>
                <option value="price_asc">Price: Low to High</option>
                <option value="price_desc">Price: High to Low</option>
                <option value="newest">Newest</option>
              </select>
            </div>
          </div>
        </div>

        {/* Main Sidebar + Grid */}
        <div className="grid gap-10 lg:grid-cols-12">
          <aside aria-label="Product filters" className="hidden lg:col-span-3 lg:block">
            <div className="sticky top-32 rounded-[4px] border border-ivory/[0.08] bg-elevated p-6">
              {renderFilterControls()}
            </div>
          </aside>

          <div className="lg:col-span-9">
            <div className="mb-5 flex items-center justify-between text-xs text-pearl">
              <span>
                Showing <strong className="text-ivory">{products.length}</strong>{" "}
                {products.length === 1 ? "piece" : "pieces"}
              </span>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="text-gold-500 underline underline-offset-4 hover:text-gold-300"
                >
                  Clear filters
                </button>
              )}
            </div>

            {products.length === 0 ? (
              <div className="rounded-[4px] border border-ivory/[0.08] bg-elevated p-12 text-center">
                <Heading as="h3" className="text-2xl">
                  No pieces match those filters.
                </Heading>
                <BodyText size="sm" muted className="mx-auto mt-2 max-w-md">
                  Try widening your RM budget or clearing active search terms.
                </BodyText>
                <div className="mt-6">
                  <Button variant="secondary" onClick={resetFilters}>
                    Reset Filters
                  </Button>
                </div>
              </div>
            ) : (
              <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {products.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </Container>

      {/* Mobile Filter Drawer */}
      {mobileFiltersOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Filter catalogue"
          className="fixed inset-0 z-50 flex justify-end bg-[#1C0B12]/80 backdrop-blur-sm lg:hidden"
          onClick={() => setMobileFiltersOpen(false)}
        >
          <div
            className="h-full w-full max-w-sm overflow-y-auto border-l border-ivory/[0.08] bg-elevated p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-6 flex items-center justify-between border-b border-ivory/[0.08] pb-4">
              <Heading as="h3" className="text-2xl">
                Filters
              </Heading>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                aria-label="Close filters"
                className="inline-flex h-11 w-11 items-center justify-center text-ivory hover:text-gold-500"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            {renderFilterControls()}
            <div className="mt-6">
              <Button
                variant="primary"
                className="w-full"
                onClick={() => setMobileFiltersOpen(false)}
              >
                Show {products.length} Results
              </Button>
            </div>
          </div>
        </div>
      )}
    </Section>
  );
}
