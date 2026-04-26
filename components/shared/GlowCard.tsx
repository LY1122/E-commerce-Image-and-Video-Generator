"use client";

import { useRef, useState, type ReactNode, type CSSProperties } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface GlowCardProps {
  children: ReactNode;
  className?: string;
  disabled?: boolean;
  onClick?: () => void;
  /** Max rotation degrees on hover. Default 8. */
  tiltMax?: number;
  style?: CSSProperties;
  ariaLabel?: string;
}

export function GlowCard({
  children,
  className,
  disabled,
  onClick,
  tiltMax = 8,
  style,
  ariaLabel,
}: GlowCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [pos, setPos] = useState({ x: 50, y: 50 });
  const [hovering, setHovering] = useState(false);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (disabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      x: (0.5 - py) * tiltMax * 2,
      y: (px - 0.5) * tiltMax * 2,
    });
    setPos({ x: px * 100, y: py * 100 });
  };

  const onLeave = () => {
    setTilt({ x: 0, y: 0 });
    setHovering(false);
  };

  const Wrapper: any = onClick ? motion.button : motion.div;

  return (
    <Wrapper
      ref={ref as any}
      type={onClick ? "button" : undefined}
      aria-label={ariaLabel}
      aria-disabled={disabled || undefined}
      onMouseMove={onMove}
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={onLeave}
      onClick={disabled ? undefined : onClick}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        transformStyle: "preserve-3d",
        ...style,
      }}
      className={cn(
        "group relative overflow-hidden rounded-3xl glass transition-all duration-300 text-left",
        !disabled &&
          "hover:border-white/20 hover:bg-white/[0.07] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-pink/60",
        disabled && "opacity-60 cursor-not-allowed",
        className,
      )}
      whileTap={disabled ? undefined : { scale: 0.985 }}
      transition={{ type: "spring", stiffness: 200, damping: 20 }}
    >
      {/* Animated glow spot that follows the cursor */}
      {!disabled && (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background: `radial-gradient(520px circle at ${pos.x}% ${pos.y}%, rgba(254,44,85,0.18), transparent 40%)`,
          }}
        />
      )}
      {/* Subtle inner border gradient on hover */}
      {!disabled && hovering && (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-3xl"
          style={{
            background:
              "linear-gradient(135deg, rgba(254,44,85,0.12), rgba(37,244,238,0.1))",
            mixBlendMode: "overlay",
          }}
        />
      )}
      <div className="relative z-10">{children}</div>
    </Wrapper>
  );
}
