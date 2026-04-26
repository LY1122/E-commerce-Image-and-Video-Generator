"use client";

import { AnimatePresence, motion } from "framer-motion";
import { create } from "zustand";
import { useEffect, type ReactElement } from "react";
import { Brain, Sparkles, ThumbsDown, ThumbsUp } from "lucide-react";
import { cn } from "@/lib/utils";

/* ─────────────────────── types & store ─────────────────────── */

type ToastTone = "up" | "down" | "info" | "rating";

export interface ToastItem {
  id: string;
  tone: ToastTone;
  title: string;
  body?: string;
  createdAt: number;
}

interface ToastState {
  toasts: ToastItem[];
  push: (t: Omit<ToastItem, "id" | "createdAt">) => string;
  dismiss: (id: string) => void;
}

const useToastStore = create<ToastState>((set) => ({
  toasts: [],
  push: (t) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    set((s) => ({
      toasts: [...s.toasts, { ...t, id, createdAt: Date.now() }],
    }));
    return id;
  },
  dismiss: (id) =>
    set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) })),
}));

/* Imperative helper — usable from event handlers without a hook */
export const pushToast = (t: Omit<ToastItem, "id" | "createdAt">) =>
  useToastStore.getState().push(t);

/* ─────────────────────── viewport ─────────────────────── */

const TONE_STYLES: Record<
  ToastTone,
  { ring: string; bg: string; iconWrap: string; icon: ReactElement }
> = {
  up: {
    ring: "border-brand-cyan/40",
    bg: "shadow-[0_16px_60px_-18px_rgba(37,244,238,0.55)]",
    iconWrap: "bg-brand-cyan/15 text-brand-cyan border-brand-cyan/30",
    icon: <ThumbsUp className="h-4 w-4" />,
  },
  down: {
    ring: "border-white/15",
    bg: "shadow-[0_16px_60px_-18px_rgba(255,255,255,0.18)]",
    iconWrap: "bg-white/10 text-white/70 border-white/15",
    icon: <ThumbsDown className="h-4 w-4" />,
  },
  rating: {
    ring: "border-brand-pink/40",
    bg: "shadow-[0_16px_60px_-18px_rgba(254,44,85,0.55)]",
    iconWrap: "bg-brand-pink/15 text-brand-pink border-brand-pink/30",
    icon: <Sparkles className="h-4 w-4" />,
  },
  info: {
    ring: "border-white/15",
    bg: "shadow-[0_16px_60px_-18px_rgba(155,77,255,0.35)]",
    iconWrap: "bg-[#9B4DFF]/15 text-[#C8A6FF] border-[#9B4DFF]/30",
    icon: <Brain className="h-4 w-4" />,
  },
};

export function ToastViewport() {
  const { toasts, dismiss } = useToastStore();

  useEffect(() => {
    if (toasts.length === 0) return;
    const timers = toasts.map((t) =>
      setTimeout(() => dismiss(t.id), 3200),
    );
    return () => timers.forEach(clearTimeout);
  }, [toasts, dismiss]);

  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed bottom-4 right-4 z-[60] flex w-[min(340px,calc(100vw-2rem))] flex-col gap-2 sm:bottom-6 sm:right-6"
    >
      <AnimatePresence initial={false}>
        {toasts.map((t) => {
          const tone = TONE_STYLES[t.tone];
          return (
            <motion.div
              key={t.id}
              layout
              initial={{ opacity: 0, y: 16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.98 }}
              transition={{ type: "spring", stiffness: 320, damping: 26 }}
              onClick={() => dismiss(t.id)}
              className={cn(
                "pointer-events-auto cursor-pointer rounded-2xl border bg-background/85 p-3 backdrop-blur-xl",
                tone.ring,
                tone.bg,
              )}
            >
              <div className="flex items-start gap-3">
                <div
                  className={cn(
                    "flex h-8 w-8 flex-none items-center justify-center rounded-xl border",
                    tone.iconWrap,
                  )}
                >
                  {tone.icon}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="font-display text-sm font-semibold text-white">
                    {t.title}
                  </div>
                  {t.body && (
                    <div className="mt-0.5 text-xs leading-snug text-white/65">
                      {t.body}
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
