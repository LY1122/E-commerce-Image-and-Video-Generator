"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Brain } from "lucide-react";
import Link from "next/link";
import { useFeedbackStore } from "@/lib/feedback-store";
import { cn } from "@/lib/utils";

interface BrandSignalsBadgeProps {
  compact?: boolean;
  className?: string;
}

/**
 * Top-nav pill showing the running count of feedback signals collected in
 * this session. Clickable — routes to /architecture#flywheel so judges can
 * immediately see where those signals feed back into the pipeline.
 */
export function BrandSignalsBadge({ compact, className }: BrandSignalsBadgeProps) {
  const count = useFeedbackStore((s) =>
    Object.keys(s.imageSignals).length +
    s.videoSignals.length +
    s.downloadSignals.length,
  );

  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  // Avoid hydration mismatch: server renders 0, client hydrates with stored count.
  const shown = mounted ? count : 0;

  return (
    <Link
      href="/architecture#flywheel"
      className={cn(
        "group relative inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-white/75 transition-colors hover:border-brand-cyan/40 hover:bg-brand-cyan/[0.08] hover:text-white",
        className,
      )}
      aria-label={`Brand signals collected: ${shown}`}
    >
      <span className="relative flex h-5 w-5 items-center justify-center rounded-md bg-gradient-to-br from-brand-cyan/25 to-brand-pink/25 ring-1 ring-white/10">
        <Brain className="h-3 w-3 text-brand-cyan" />
        {shown > 0 && (
          <span
            aria-hidden
            className="absolute inset-0 animate-ping rounded-md bg-brand-cyan/20"
          />
        )}
      </span>
      {!compact && (
        <span className="uppercase tracking-widest text-[10px] text-white/55 group-hover:text-white/70">
          Brand signals
        </span>
      )}
      <span className="relative inline-flex h-5 min-w-[20px] items-center justify-center overflow-hidden rounded-full bg-black/40 px-1.5 font-mono text-[11px] font-semibold text-white">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={shown}
            initial={{ y: -12, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 12, opacity: 0 }}
            transition={{ type: "spring", stiffness: 320, damping: 26 }}
            className="block"
          >
            {shown}
          </motion.span>
        </AnimatePresence>
      </span>
    </Link>
  );
}
