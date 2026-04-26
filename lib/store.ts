"use client";

import { create } from "zustand";
import type {
  Category,
  GeneratedName,
  ResultImage,
  Stage,
  Subtype,
  UploadedAsset,
  VideoChoice,
} from "./types";

interface StudioState {
  category: Category | null;
  subtype: Subtype | null;
  uploadedAsset: UploadedAsset | null;
  stage: Stage;
  videoChoice: VideoChoice | null;
  generatedName: GeneratedName | null;
  imageResults: ResultImage[];
  videoSrc: string | null;
  videoFilename: string | null;

  setCategory: (category: Category) => void;
  setSubtype: (subtype: Subtype) => void;
  setUploadedAsset: (asset: UploadedAsset | null) => void;
  setStage: (stage: Stage) => void;
  setVideoChoice: (choice: VideoChoice | null) => void;
  setGeneratedName: (name: GeneratedName | null) => void;
  setImageResults: (imgs: ResultImage[]) => void;
  setVideoSrc: (src: string | null, filename?: string | null) => void;
  reset: () => void;
}

const initialState = {
  category: null as Category | null,
  subtype: null as Subtype | null,
  uploadedAsset: null as UploadedAsset | null,
  stage: "pick-subtype" as Stage,
  videoChoice: null as VideoChoice | null,
  generatedName: null as GeneratedName | null,
  imageResults: [] as ResultImage[],
  videoSrc: null as string | null,
  videoFilename: null as string | null,
};

export const useStudioStore = create<StudioState>((set, get) => ({
  ...initialState,

  setCategory: (category) => set({ category }),
  setSubtype: (subtype) => set({ subtype }),
  setUploadedAsset: (uploadedAsset) => {
    const prev = get().uploadedAsset;
    if (prev && prev.objectUrl !== uploadedAsset?.objectUrl) {
      URL.revokeObjectURL(prev.objectUrl);
    }
    set({ uploadedAsset });
  },
  setStage: (stage) => set({ stage }),
  setVideoChoice: (videoChoice) => {
    const prev = get().videoChoice;
    if (prev && prev.kind === "file" && videoChoice?.kind !== "file") {
      URL.revokeObjectURL(prev.objectUrl);
    }
    set({ videoChoice });
  },
  setGeneratedName: (generatedName) => set({ generatedName }),
  setImageResults: (imageResults) => set({ imageResults }),
  setVideoSrc: (videoSrc, videoFilename = null) =>
    set({ videoSrc, videoFilename }),
  reset: () => {
    const { uploadedAsset, videoChoice } = get();
    if (uploadedAsset) URL.revokeObjectURL(uploadedAsset.objectUrl);
    if (videoChoice?.kind === "file") URL.revokeObjectURL(videoChoice.objectUrl);
    set({ ...initialState });
  },
}));
