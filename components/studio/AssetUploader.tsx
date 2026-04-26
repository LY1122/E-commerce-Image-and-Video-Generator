"use client";

import { useCallback, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Upload, Image as ImageIcon, X, Sparkles } from "lucide-react";
import type { UploadedAsset } from "@/lib/types";
import { cn } from "@/lib/utils";

interface AssetUploaderProps {
  asset: UploadedAsset | null;
  onChange: (asset: UploadedAsset | null) => void;
  hint?: string;
  accept?: string;
}

export function AssetUploader({
  asset,
  onChange,
  hint = "Upload any reference image — we'll handle the rest.",
  accept = "image/*",
}: AssetUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFile = useCallback(
    (file: File) => {
      if (!file.type.startsWith("image/")) {
        setError("Please upload an image file (PNG, JPG, WEBP).");
        return;
      }
      if (file.size > 25 * 1024 * 1024) {
        setError("Max size is 25MB.");
        return;
      }
      setError(null);
      const objectUrl = URL.createObjectURL(file);
      onChange({
        name: file.name,
        size: file.size,
        type: file.type,
        objectUrl,
      });
    },
    [onChange],
  );

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) handleFile(file);
  };

  return (
    <div>
      <AnimatePresence mode="wait">
        {!asset ? (
          <motion.div
            key="dropzone"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            onDragOver={(e) => {
              e.preventDefault();
              setDragging(true);
            }}
            onDragLeave={() => setDragging(false)}
            onDrop={onDrop}
            onClick={() => inputRef.current?.click()}
            className={cn(
              "group relative flex cursor-pointer flex-col items-center justify-center gap-4 overflow-hidden rounded-3xl border-2 border-dashed p-10 text-center transition-all",
              dragging
                ? "border-brand-pink/70 bg-brand-pink/[0.08]"
                : "border-white/15 bg-white/[0.03] hover:border-white/25 hover:bg-white/[0.05]",
            )}
          >
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "radial-gradient(600px circle at 50% 0%, rgba(254,44,85,0.12), transparent 55%)",
              }}
            />
            <motion.div
              animate={{
                scale: dragging ? [1, 1.08, 1] : 1,
              }}
              transition={{ duration: 0.6, repeat: dragging ? Infinity : 0 }}
              className="relative flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-brand-pink/25 to-brand-cyan/25"
            >
              <div className="absolute inset-0 animate-pulse-glow rounded-full bg-gradient-to-br from-brand-pink/20 to-brand-cyan/20 blur-xl" />
              <Upload className="relative h-9 w-9 text-white" />
            </motion.div>
            <div>
              <div className="font-display text-xl font-semibold text-white">
                Drop your reference, or click to browse
              </div>
              <p className="mt-2 max-w-md text-sm text-white/60">{hint}</p>
              <p className="mt-3 text-xs text-white/35">
                PNG · JPG · WEBP · up to 25MB
              </p>
            </div>
            <input
              ref={inputRef}
              type="file"
              accept={accept}
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) handleFile(file);
                e.target.value = "";
              }}
            />
          </motion.div>
        ) : (
          <motion.div
            key="preview"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            className="glass-strong relative overflow-hidden rounded-3xl p-5"
          >
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
              <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-black/30 sm:w-48 sm:flex-none">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={asset.objectUrl}
                  alt={asset.name}
                  className="h-full w-full object-cover"
                />
                <div className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-black/60 px-2 py-1 text-[10px] font-semibold uppercase tracking-widest text-white/90 backdrop-blur-sm">
                  <ImageIcon className="h-3 w-3" />
                  Reference
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-brand-cyan">
                  <Sparkles className="h-3.5 w-3.5" />
                  Asset loaded
                </div>
                <div className="mt-1 truncate font-display text-lg font-semibold text-white">
                  {asset.name}
                </div>
                <div className="mt-1 text-xs text-white/50">
                  {(asset.size / 1024).toFixed(1)} KB · {asset.type}
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  <button
                    onClick={() => inputRef.current?.click()}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs text-white/80 transition-colors hover:bg-white/10"
                  >
                    <Upload className="h-3.5 w-3.5" />
                    Replace
                  </button>
                  <button
                    onClick={() => onChange(null)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs text-white/80 transition-colors hover:bg-white/10"
                  >
                    <X className="h-3.5 w-3.5" />
                    Remove
                  </button>
                </div>
                <input
                  ref={inputRef}
                  type="file"
                  accept={accept}
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) handleFile(file);
                    e.target.value = "";
                  }}
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      {error && (
        <p className="mt-3 text-xs text-brand-pink" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
