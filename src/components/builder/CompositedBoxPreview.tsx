"use client";

import React from "react";
import Image from "next/image";
import { Box, Layers } from "lucide-react";
import { LINER_OPTIONS, RIBBON_OPTIONS, WAX_SEAL_OPTIONS } from "@/services/builder/builder.service";
import type { BuilderEvaluationResult, GiftBuilderConfigInput } from "@/types/builder";

interface CompositedBoxPreviewProps {
  config: GiftBuilderConfigInput;
  evaluation: BuilderEvaluationResult;
}

/**
 * High-quality composited product preview using real product photography
 * arranged in predefined compartment grids (Petite 2x2, Signature 3x2, Grand 4x2).
 * Explicitly presented as an Atelier Composed Layout Preview (not real-time 3D).
 */
export function CompositedBoxPreview({ config, evaluation }: CompositedBoxPreviewProps) {
  const ribbon = RIBBON_OPTIONS[config.packaging.ribbonId];
  const liner = LINER_OPTIONS[config.packaging.linerId];
  const seal = WAX_SEAL_OPTIONS[config.packaging.waxSealId];

  const slots = Array.from({ length: evaluation.box.slotCount }, (_, idx) => {
    return evaluation.items[idx] ?? null;
  });

  const gridColsClass =
    evaluation.box.gridCols === 2
      ? "grid-cols-2"
      : evaluation.box.gridCols === 3
        ? "grid-cols-3"
        : "grid-cols-4";

  const isLightLiner = config.packaging.linerId !== "obsidian-velvet";

  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.12em] text-pearl">
        <span className="inline-flex items-center gap-1.5 text-gold-500">
          <Layers className="h-3.5 w-3.5" aria-hidden="true" />
          Atelier Composed Layout Preview
        </span>
        <span className="font-mono text-ivory-muted">{evaluation.box.dimensions}</span>
      </div>

      {/* Rigid Box Outer Frame */}
      <div
        className="relative overflow-hidden rounded-[6px] border-2 p-3 shadow-xl transition-colors"
        style={{
          borderColor: "#2C2735",
          backgroundColor: "#0D0C10",
        }}
      >
        {/* Ribbon Accent Band */}
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-1.5"
          style={{ backgroundColor: ribbon.swatchHex }}
        />

        {/* Interior Liner Compartment Tray */}
        <div
          className="relative rounded-[4px] border p-3 transition-colors"
          style={{
            backgroundColor: liner.swatchHex,
            borderColor: isLightLiner ? "rgba(22,20,26,0.18)" : "rgba(212,175,114,0.22)",
          }}
        >
          <div className={`grid gap-2 ${gridColsClass}`}>
            {slots.map((item, idx) => (
              <div
                key={idx}
                className={`relative aspect-square overflow-hidden rounded-[3px] border ${
                  item
                    ? "border-gold-500/45 bg-elevated shadow-sm"
                    : isLightLiner
                      ? "border-dashed border-[#16141A]/20 bg-black/[0.04]"
                      : "border-dashed border-ivory/15 bg-canvas/40"
                }`}
              >
                {item ? (
                  <>
                    <Image
                      src={item.imageUrl}
                      alt={item.imageAlt}
                      fill
                      sizes="96px"
                      className="object-cover"
                    />
                    {item.quantity > 1 && (
                      <span className="absolute right-1 top-1 rounded-full bg-canvas/90 px-1.5 py-0.5 font-mono text-[10px] font-bold text-gold-300">
                        ×{item.quantity}
                      </span>
                    )}
                  </>
                ) : (
                  <div className="flex h-full w-full items-center justify-center">
                    <Box
                      className={`h-3.5 w-3.5 ${
                        isLightLiner ? "text-[#16141A]/25" : "text-ivory/20"
                      }`}
                      aria-hidden="true"
                    />
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Miniature Ivory Message Card & Wax Seal Footer */}
          <div className="mt-2.5 flex items-center justify-between gap-2 rounded-[3px] border border-[#D4AF72]/35 bg-[#F5EFE6] px-2.5 py-1.5 text-[#16141A]">
            <p className="truncate font-serif text-xs italic">
              {config.messageCard.message.trim()
                ? `“${config.messageCard.message.trim()}”`
                : "Personalised ivory cotton card included"}
            </p>
            {config.packaging.waxSealId !== "none" && (
              <span
                className="h-3.5 w-3.5 shrink-0 rounded-full border border-black/15 shadow-inner"
                style={{ backgroundColor: seal.swatchHex }}
                title={seal.label}
              />
            )}
          </div>
        </div>

        <div className="mt-2 flex items-center justify-between text-[10px] text-pearl">
          <span>Ribbon: {ribbon.label}</span>
          <span>Liner: {liner.label}</span>
        </div>
      </div>
    </div>
  );
}
