"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

/* ─────────────────────────── types ─────────────────────────── */

export type ImageVerdict = "up" | "down";

export interface ImageSignal {
  id: string;
  verdict: ImageVerdict;
  label: string;
  category: string | null;
  subtype: string | null;
  ts: number;
}

export interface VideoSignal {
  drop: string;
  rating: number;
  category: string | null;
  subtype: string | null;
  ts: number;
}

export interface DownloadSignal {
  key: string;
  kind: "image" | "video";
  ts: number;
}

interface FeedbackState {
  imageSignals: Record<string, ImageSignal>;
  videoSignals: VideoSignal[];
  downloadSignals: DownloadSignal[];

  recordImageVerdict: (args: {
    id: string;
    verdict: ImageVerdict;
    label: string;
    category: string | null;
    subtype: string | null;
  }) => void;
  recordVideoRating: (args: {
    drop: string;
    rating: number;
    category: string | null;
    subtype: string | null;
  }) => void;
  recordDownload: (args: { key: string; kind: "image" | "video" }) => void;

  totalSignals: () => number;
  getImageVerdict: (id: string) => ImageVerdict | undefined;
  getVideoRating: (drop: string) => number | undefined;
  clear: () => void;
}

/* ───────────────────────── store ───────────────────────── */

export const useFeedbackStore = create<FeedbackState>()(
  persist(
    (set, get) => ({
      imageSignals: {},
      videoSignals: [],
      downloadSignals: [],

      recordImageVerdict: ({ id, verdict, label, category, subtype }) =>
        set((state) => ({
          imageSignals: {
            ...state.imageSignals,
            [id]: { id, verdict, label, category, subtype, ts: Date.now() },
          },
        })),

      recordVideoRating: ({ drop, rating, category, subtype }) =>
        set((state) => ({
          videoSignals: [
            ...state.videoSignals.filter((s) => s.drop !== drop),
            { drop, rating, category, subtype, ts: Date.now() },
          ],
        })),

      recordDownload: ({ key, kind }) =>
        set((state) => ({
          downloadSignals: [
            ...state.downloadSignals.filter((d) => d.key !== key),
            { key, kind, ts: Date.now() },
          ],
        })),

      totalSignals: () => {
        const s = get();
        return (
          Object.keys(s.imageSignals).length +
          s.videoSignals.length +
          s.downloadSignals.length
        );
      },
      getImageVerdict: (id) => get().imageSignals[id]?.verdict,
      getVideoRating: (drop) =>
        get().videoSignals.find((s) => s.drop === drop)?.rating,

      clear: () =>
        set({ imageSignals: {}, videoSignals: [], downloadSignals: [] }),
    }),
    {
      name: "picflow-feedback-v1",
      storage: createJSONStorage(() => {
        if (typeof window === "undefined") {
          // SSR noop — persist middleware skips hydration server-side.
          return {
            getItem: () => null,
            setItem: () => {},
            removeItem: () => {},
          };
        }
        return window.localStorage;
      }),
      partialize: (s) => ({
        imageSignals: s.imageSignals,
        videoSignals: s.videoSignals,
        downloadSignals: s.downloadSignals,
      }),
      skipHydration: false,
    },
  ),
);
