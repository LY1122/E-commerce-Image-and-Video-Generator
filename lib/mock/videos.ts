import type { Category, Subtype } from "../types";

/**
 * Resolve which demo video plays for a given session.
 * Falls back gracefully — the seed script guarantees at least nails/demo.mp4
 * and pod/videos/default.mp4 exist. Per-subtype overrides are optional.
 */
export function resolveDemoVideo(
  category: Category,
  subtype: Subtype | null,
): { src: string; filename: string } {
  if (category === "nails") {
    return { src: "/demo-assets/nails/videos/demo.mp4", filename: "nails-demo.mp4" };
  }
  const sub = subtype ?? "default";
  return {
    src: `/demo-assets/pod/videos/${sub}.mp4`,
    filename: `pod-${sub}.mp4`,
  };
}

/** Fallback chain used by the result player when a specific file 404s. */
export const FALLBACK_VIDEO = "/demo-assets/pod/videos/default.mp4";
