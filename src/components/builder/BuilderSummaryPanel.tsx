"use client";

import React, { useState } from "react";
import {
  AlertTriangle,
  Bookmark,
  ChevronUp,
  Loader2,
  Minus,
  Plus,
  ShoppingBag,
  ShieldCheck,
  Trash2,
  X,
} from "lucide-react";
import { Badge, Button, Heading, PriceText } from "@/components/ui";
import { CompositedBoxPreview } from "./CompositedBoxPreview";
import type { BuilderEvaluationResult, GiftBuilderConfigInput } from "@/types/builder";

interface BuilderSummaryPanelProps {
  config: GiftBuilderConfigInput;
  evaluation: BuilderEvaluationResult;
  isSyncingPrice: boolean;
  isSavingDraft: boolean;
  isAddingToCart: boolean;
  actionFeedback: { type: "success" | "error"; text: string } | null;
  onUpdateQty: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onSaveDraft: () => void;
  onAddToCart: () => void;
}

export function BuilderSummaryPanel({
  config,
  evaluation,
  isSyncingPrice,
  isSavingDraft,
  isAddingToCart,
  actionFeedback,
  onUpdateQty,
  onRemoveItem,
  onSaveDraft,
  onAddToCart,
}: BuilderSummaryPanelProps) {
  const [mobileExpanded, setMobileExpanded] = useState(false);

  const capacityPercent = Math.min(
    100,
    Math.round((evaluation.totalCapacityUnits / evaluation.maxCapacityUnits) * 100)
  );
  const budgetPercent = Math.min(
    100,
    Math.round((evaluation.pricing.totalSen / Math.max(1, evaluation.pricing.budgetSen)) * 100)
  );

  const blockingErrors = evaluation.issues.filter((i) => i.severity === "error");
  const warnings = evaluation.issues.filter((i) => i.severity === "warning");

  const renderSummaryBody = () => (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between gap-2 border-b border-ivory/[0.08] pb-3">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-gold-500">
            Live Gift Summary
          </p>
          <p className="font-serif text-xl text-ivory">{evaluation.box.name}</p>
        </div>
        <Badge variant={isSyncingPrice ? "neutral" : "gold"}>
          {isSyncingPrice ? "Syncing…" : "Server Priced"}
        </Badge>
      </div>

      {/* Composited Box Preview */}
      <CompositedBoxPreview config={config} evaluation={evaluation} />

      {/* Capacity & Budget Bars */}
      <div className="space-y-3 rounded-[4px] border border-ivory/[0.08] bg-surface p-3.5 text-xs">
        <div className="space-y-1">
          <div className="flex justify-between text-pearl">
            <span>Box Capacity</span>
            <span
              className={`font-mono ${
                evaluation.totalCapacityUnits > evaluation.maxCapacityUnits
                  ? "text-error"
                  : "text-ivory"
              }`}
            >
              {evaluation.totalCapacityUnits} / {evaluation.maxCapacityUnits} CU
            </span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-canvas">
            <div
              className={`h-full rounded-full transition-all ${
                evaluation.totalCapacityUnits > evaluation.maxCapacityUnits
                  ? "bg-error"
                  : "bg-gold-500"
              }`}
              style={{ width: `${capacityPercent}%` }}
            />
          </div>
        </div>

        <div className="space-y-1">
          <div className="flex justify-between text-pearl">
            <span>Weight Limit</span>
            <span className="font-mono text-ivory">
              {(evaluation.totalWeightGrams / 1000).toFixed(2)} /{" "}
              {(evaluation.maxWeightGrams / 1000).toFixed(1)} kg
            </span>
          </div>
        </div>

        <div className="space-y-1">
          <div className="flex justify-between text-pearl">
            <span>Target Budget</span>
            <span
              className={`font-mono ${
                evaluation.pricing.withinBudget ? "text-success" : "text-warning"
              }`}
            >
              RM {(evaluation.pricing.totalSen / 100).toFixed(2)} / RM{" "}
              {(evaluation.pricing.budgetSen / 100).toFixed(0)}
            </span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-canvas">
            <div
              className={`h-full rounded-full transition-all ${
                evaluation.pricing.withinBudget ? "bg-success" : "bg-warning"
              }`}
              style={{ width: `${budgetPercent}%` }}
            />
          </div>
        </div>
      </div>

      {/* Selected Items List */}
      <div className="space-y-2">
        <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-pearl">
          Inside Your Box ({evaluation.items.length}{" "}
          {evaluation.items.length === 1 ? "line" : "lines"})
        </p>

        {evaluation.items.length === 0 ? (
          <p className="rounded-[4px] border border-dashed border-ivory/15 p-3 text-xs text-mist">
            No items selected yet. Choose eligible items in Steps 3 and 4.
          </p>
        ) : (
          <ul className="max-h-48 space-y-2 overflow-y-auto pr-1">
            {evaluation.items.map((item) => (
              <li
                key={item.productId}
                className="flex items-center justify-between gap-2 rounded-[4px] border border-ivory/[0.08] bg-surface px-3 py-2 text-xs"
              >
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium text-ivory">{item.name}</p>
                  <p className="text-[11px] text-pearl">
                    {item.lineCapacityUnits} CU · <PriceText sen={item.lineTotalSen} className="text-[11px]" />
                  </p>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    aria-label={`Decrease quantity of ${item.name}`}
                    onClick={() => onUpdateQty(item.productId, -1)}
                    className="inline-flex h-6 w-6 items-center justify-center rounded-[2px] border border-ivory/15 text-ivory hover:border-gold-500"
                  >
                    <Minus className="h-3 w-3" />
                  </button>
                  <span className="w-5 text-center font-mono text-ivory">{item.quantity}</span>
                  <button
                    type="button"
                    aria-label={`Increase quantity of ${item.name}`}
                    disabled={item.quantity >= item.inventoryAvailable}
                    onClick={() => onUpdateQty(item.productId, 1)}
                    className="inline-flex h-6 w-6 items-center justify-center rounded-[2px] border border-ivory/15 text-ivory hover:border-gold-500 disabled:opacity-35"
                  >
                    <Plus className="h-3 w-3" />
                  </button>
                  <button
                    type="button"
                    aria-label={`Remove ${item.name}`}
                    onClick={() => onRemoveItem(item.productId)}
                    className="ml-1 p-1 text-mist hover:text-error"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Server-Authoritative Pricing Breakdown */}
      <div className="space-y-1.5 border-t border-ivory/[0.08] pt-3 text-xs">
        <div className="flex justify-between text-pearl">
          <span>{evaluation.box.name}</span>
          <PriceText sen={evaluation.pricing.boxFeeSen} className="text-xs text-ivory-muted" />
        </div>
        <div className="flex justify-between text-pearl">
          <span>Main Products</span>
          <PriceText sen={evaluation.pricing.itemsSubtotalSen} className="text-xs text-ivory-muted" />
        </div>
        <div className="flex justify-between text-pearl">
          <span>Flowers, Chocolates &amp; Cards</span>
          <PriceText sen={evaluation.pricing.extrasSubtotalSen} className="text-xs text-ivory-muted" />
        </div>
        <div className="flex justify-between text-pearl">
          <span>Packaging Upgrades</span>
          <PriceText sen={evaluation.pricing.packagingFeeSen} className="text-xs text-ivory-muted" />
        </div>
        <div className="flex items-baseline justify-between border-t border-ivory/[0.08] pt-2.5">
          <span className="text-xs font-semibold uppercase tracking-[0.12em] text-ivory">
            Total (MYR)
          </span>
          <PriceText sen={evaluation.pricing.totalSen} className="text-xl" />
        </div>
      </div>

      {/* Validation Callouts */}
      {(blockingErrors.length > 0 || warnings.length > 0) && (
        <div className="space-y-2">
          {blockingErrors.map((err, i) => (
            <div
              key={`${err.code}-${i}`}
              role="alert"
              className="flex items-start gap-2 rounded-[4px] border border-error/40 bg-error/10 p-2.5 text-xs text-ivory"
            >
              <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-error" />
              <span>{err.message}</span>
            </div>
          ))}
          {warnings.map((warn, i) => (
            <div
              key={`${warn.code}-${i}`}
              className="flex items-start gap-2 rounded-[4px] border border-warning/40 bg-warning/10 p-2.5 text-xs text-ivory"
            >
              <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-warning" />
              <span>{warn.message}</span>
            </div>
          ))}
        </div>
      )}

      {actionFeedback && (
        <div
          role="status"
          className={`rounded-[4px] border p-2.5 text-xs ${
            actionFeedback.type === "success"
              ? "border-success/40 bg-success/10 text-ivory"
              : "border-error/40 bg-error/10 text-ivory"
          }`}
        >
          {actionFeedback.text}
        </div>
      )}

      {/* Actions */}
      <div className="space-y-2.5">
        <Button
          variant="primary"
          size="lg"
          className="w-full"
          disabled={!evaluation.isValidForCart || isAddingToCart || isSyncingPrice}
          onClick={onAddToCart}
        >
          {isAddingToCart ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <ShoppingBag className="h-4 w-4" aria-hidden="true" />
          )}
          <span>Add Custom Gift to Bag</span>
        </Button>

        <Button
          variant="secondary"
          size="sm"
          className="w-full"
          disabled={isSavingDraft}
          onClick={onSaveDraft}
        >
          {isSavingDraft ? (
            <Loader2 className="h-3.5 w-3.5 animate-spin" />
          ) : (
            <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
          )}
          <span>Save Gift Draft</span>
        </Button>

        <p className="flex items-center justify-center gap-1.5 text-[11px] text-mist">
          <ShieldCheck className="h-3.5 w-3.5 text-gold-500" aria-hidden="true" />
          Pricing &amp; stock verified server-side
        </p>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Persistent Sticky Order Summary */}
      <aside aria-label="Order summary" className="hidden lg:block">
        <div className="sticky top-28 rounded-[6px] border border-ivory/[0.08] bg-elevated p-5 shadow-xl">
          {renderSummaryBody()}
        </div>
      </aside>

      {/* Mobile Compact Bottom Bar */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-gold-500/30 bg-elevated/95 px-4 py-3 backdrop-blur-md lg:hidden">
        <div className="mx-auto flex max-w-xl items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setMobileExpanded(true)}
            className="flex flex-1 items-center gap-2 text-left"
          >
            <div>
              <p className="text-[11px] uppercase tracking-[0.1em] text-pearl">
                {evaluation.box.name} · {evaluation.items.length} item(s)
              </p>
              <PriceText sen={evaluation.pricing.totalSen} className="text-lg" />
            </div>
            <ChevronUp className="h-4 w-4 text-gold-500" aria-hidden="true" />
          </button>

          <Button
            variant="primary"
            size="sm"
            disabled={!evaluation.isValidForCart || isAddingToCart || isSyncingPrice}
            onClick={onAddToCart}
          >
            <ShoppingBag className="h-4 w-4" aria-hidden="true" />
            <span>Add to Bag</span>
          </Button>
        </div>
      </div>

      {/* Mobile Expandable Summary Sheet */}
      {mobileExpanded && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Expandable Gift Summary"
          className="fixed inset-0 z-50 flex items-end bg-[#1C0B12]/80 backdrop-blur-sm lg:hidden"
          onClick={() => setMobileExpanded(false)}
        >
          <div
            className="max-h-[88vh] w-full overflow-y-auto rounded-t-[10px] border-t border-gold-500/30 bg-elevated p-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between">
              <Heading as="h3" className="text-2xl">
                Gift Box Summary
              </Heading>
              <button
                type="button"
                aria-label="Close summary"
                onClick={() => setMobileExpanded(false)}
                className="inline-flex h-10 w-10 items-center justify-center text-ivory hover:text-gold-500"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            {renderSummaryBody()}
          </div>
        </div>
      )}
    </>
  );
}
