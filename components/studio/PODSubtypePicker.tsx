"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { POD_SUBTYPES } from "@/lib/mock/pod";
import type { PODSubtype } from "@/lib/types";
import { cn } from "@/lib/utils";

interface PODSubtypePickerProps {
  value: PODSubtype | null;
  onChange: (sub: PODSubtype) => void;
}

export function PODSubtypePicker({ value, onChange }: PODSubtypePickerProps) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
      {POD_SUBTYPES.map((sub, i) => {
        const active = value === sub.key;
        return (
          <motion.button
            key={sub.key}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05, type: "spring", stiffness: 150 }}
            whileHover={{ y: -4 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onChange(sub.key)}
            className={cn(
              "group relative flex flex-col gap-3 overflow-hidden rounded-2xl border p-5 text-left transition-all",
              active
                ? "border-brand-cyan/60 bg-brand-cyan/[0.07] neon-ring"
                : "border-white/10 bg-white/[0.03] hover:border-white/20 hover:bg-white/[0.06]",
            )}
          >
            <div className="text-5xl leading-none">{sub.emoji}</div>
            <div>
              <div className="font-display text-base font-semibold text-white">
                {sub.label}
              </div>
              <p className="mt-1 text-xs text-white/55">{sub.description}</p>
            </div>
            {active && (
              <div className="absolute right-3 top-3 flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-brand-cyan to-[#9B4DFF] text-white shadow-lg">
                <Check className="h-3.5 w-3.5" />
              </div>
            )}
            <div
              aria-hidden
              className={cn(
                "pointer-events-none absolute -bottom-10 -right-10 h-40 w-40 rounded-full blur-3xl transition-opacity",
                active
                  ? "bg-brand-cyan/25 opacity-100"
                  : "bg-brand-pink/10 opacity-0 group-hover:opacity-60",
              )}
            />
          </motion.button>
        );
      })}
    </div>
  );
}
