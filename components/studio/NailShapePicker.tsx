"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { NAIL_SHAPES } from "@/lib/mock/nails";
import type { NailShape } from "@/lib/types";
import { cn } from "@/lib/utils";

interface NailShapePickerProps {
  value: NailShape | null;
  onChange: (shape: NailShape) => void;
}

export function NailShapePicker({ value, onChange }: NailShapePickerProps) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
      {NAIL_SHAPES.map((shape, i) => {
        const active = value === shape.key;
        return (
          <motion.button
            key={shape.key}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.035, type: "spring", stiffness: 160 }}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onChange(shape.key)}
            className={cn(
              "group relative flex flex-col gap-3 overflow-hidden rounded-2xl border p-3 text-left transition-all",
              active
                ? "border-brand-pink/60 bg-brand-pink/[0.08] neon-ring"
                : "border-white/10 bg-white/[0.03] hover:border-white/20 hover:bg-white/[0.06]",
            )}
          >
            <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-black/30">
              <Image
                src={shape.thumb}
                alt={shape.label}
                fill
                sizes="200px"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              {active && (
                <motion.div
                  layoutId="nailshape-selected"
                  className="absolute inset-0 ring-2 ring-brand-pink"
                  transition={{ type: "spring", stiffness: 300, damping: 28 }}
                />
              )}
              {active && (
                <div className="absolute right-2 top-2 flex h-6 w-6 items-center justify-center rounded-full bg-brand-pink text-white shadow-lg">
                  <Check className="h-3.5 w-3.5" />
                </div>
              )}
            </div>
            <div>
              <div className="font-display text-sm font-semibold text-white">
                {shape.label}
              </div>
              <div className="mt-0.5 text-xs leading-tight text-white/55">
                {shape.description}
              </div>
            </div>
          </motion.button>
        );
      })}
    </div>
  );
}
