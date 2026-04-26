"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Sparkles,
  Shirt,
  Armchair,
  BookOpen,
  Package,
  Gamepad2,
  Wand2,
  ArrowRight,
  Lock,
} from "lucide-react";
import { GlowCard } from "@/components/shared/GlowCard";
import { cn } from "@/lib/utils";

type CategoryCard = {
  key: string;
  label: string;
  tagline: string;
  Icon: typeof Sparkles;
  href?: string;
  active: boolean;
  accent: string;
};

const CATEGORIES: CategoryCard[] = [
  {
    key: "nails",
    label: "Nails",
    tagline: "Press-on sets · 10 nails, infinite vibes",
    Icon: Sparkles,
    href: "/studio?category=nails",
    active: true,
    accent: "from-brand-pink to-brand-glow",
  },
  {
    key: "pod",
    label: "POD",
    tagline: "Print-on-demand · tees, caps, hoodies",
    Icon: Shirt,
    href: "/studio?category=pod",
    active: true,
    accent: "from-brand-cyan to-[#9B4DFF]",
  },
  {
    key: "toys",
    label: "Toys",
    tagline: "Coming soon",
    Icon: Gamepad2,
    active: false,
    accent: "from-white/20 to-white/5",
  },
  {
    key: "furniture",
    label: "Furniture",
    tagline: "Coming soon",
    Icon: Armchair,
    active: false,
    accent: "from-white/20 to-white/5",
  },
  {
    key: "beauty",
    label: "Beauty",
    tagline: "Coming soon",
    Icon: Wand2,
    active: false,
    accent: "from-white/20 to-white/5",
  },
  {
    key: "books",
    label: "Books",
    tagline: "Coming soon",
    Icon: BookOpen,
    active: false,
    accent: "from-white/20 to-white/5",
  },
  {
    key: "storage",
    label: "Storage",
    tagline: "Coming soon",
    Icon: Package,
    active: false,
    accent: "from-white/20 to-white/5",
  },
];

export function CategoryPicker() {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4">
      {CATEGORIES.map((cat, idx) => {
        const Card = (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 * idx, type: "spring", stiffness: 120 }}
            className="h-full"
          >
            <GlowCard
              disabled={!cat.active}
              ariaLabel={cat.active ? `Start with ${cat.label}` : `${cat.label} coming soon`}
              className="h-full p-5 sm:p-6"
            >
              <div className="flex h-full flex-col gap-4">
                <div className="flex items-start justify-between">
                  <div
                    className={cn(
                      "inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br text-white",
                      cat.accent,
                    )}
                  >
                    <cat.Icon className="h-6 w-6" />
                  </div>
                  {!cat.active && (
                    <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-[10px] uppercase tracking-widest text-white/50">
                      <Lock className="h-3 w-3" />
                      Soon
                    </span>
                  )}
                </div>
                <div className="flex-1">
                  <div className="font-display text-2xl font-bold text-white">
                    {cat.label}
                  </div>
                  <p className="mt-1 text-sm text-white/60">{cat.tagline}</p>
                </div>
                {cat.active && (
                  <div className="flex items-center gap-1 text-sm font-semibold text-brand-pink transition-transform group-hover:translate-x-1">
                    Start <ArrowRight className="h-4 w-4" />
                  </div>
                )}
              </div>
            </GlowCard>
          </motion.div>
        );

        return cat.active && cat.href ? (
          <Link key={cat.key} href={cat.href} className="block h-full focus:outline-none">
            {Card}
          </Link>
        ) : (
          <div key={cat.key} className="h-full">
            {Card}
          </div>
        );
      })}
    </div>
  );
}
