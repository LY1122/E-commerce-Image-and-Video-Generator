"use client";

import { forwardRef, type ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost";
type Size = "sm" | "md" | "lg";

interface NeonButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  glow?: boolean;
}

export const NeonButton = forwardRef<HTMLButtonElement, NeonButtonProps>(
  (
    {
      className,
      variant = "primary",
      size = "md",
      glow = true,
      children,
      ...props
    },
    ref,
  ) => {
    const sizeCls =
      size === "sm"
        ? "h-9 px-4 text-sm"
        : size === "lg"
          ? "h-14 px-8 text-base"
          : "h-11 px-6 text-sm";

    const base =
      "relative inline-flex items-center justify-center gap-2 rounded-full font-display font-semibold tracking-tight outline-none transition-all duration-200 disabled:opacity-40 disabled:pointer-events-none focus-visible:ring-2 focus-visible:ring-brand-pink/70 focus-visible:ring-offset-2 focus-visible:ring-offset-background";

    const variantCls =
      variant === "primary"
        ? "text-white bg-gradient-to-br from-brand-pink via-brand-glow to-[#9B4DFF] hover:brightness-110 active:brightness-95"
        : variant === "secondary"
          ? "text-white glass-strong hover:bg-white/10"
          : "text-white hover:bg-white/5";

    const glowCls =
      glow && variant === "primary"
        ? "shadow-[0_10px_30px_-8px_rgba(254,44,85,0.55),0_20px_60px_-15px_rgba(155,77,255,0.45)] hover:shadow-[0_14px_38px_-8px_rgba(254,44,85,0.65),0_26px_70px_-15px_rgba(37,244,238,0.4)]"
        : "";

    return (
      <button
        ref={ref}
        className={cn(base, sizeCls, variantCls, glowCls, className)}
        {...props}
      >
        {children}
      </button>
    );
  },
);
NeonButton.displayName = "NeonButton";
