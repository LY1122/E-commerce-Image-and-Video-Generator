import type { Category } from "../types";

export interface PipelineStep {
  id: string;
  title: string;
  detail: string;
  /** How many seconds this step takes to appear as "complete" (mock timing). */
  duration: number;
}

export const NAILS_IMAGE_STEPS: PipelineStep[] = [
  {
    id: "naming",
    title: "Naming your drop",
    detail: "Searching TikTok nail trends for a trendy 1–2 word product name",
    duration: 1.6,
  },
  {
    id: "color",
    title: "Color analysis",
    detail: "Extracting 3–5 word color palette (warm/cool, hue, opacity)",
    duration: 1.4,
  },
  {
    id: "flat",
    title: "Flat lay render",
    detail: "Rendering the single-nail product shot with true-to-design artwork",
    duration: 1.8,
  },
  {
    id: "hand_1",
    title: "Hand render · 1",
    detail: "Compositing the design onto a natural hand pose with studio lighting",
    duration: 2.2,
  },
  {
    id: "hand_2",
    title: "Hand render · 2",
    detail: "Compositing onto a second hand pose with the same finger mapping",
    duration: 2.0,
  },
];

export const POD_IMAGE_STEPS: PipelineStep[] = [
  {
    id: "prep",
    title: "Preparing asset",
    detail: "Normalizing your artwork and detecting cutout vs rectangular",
    duration: 1.3,
  },
  {
    id: "product",
    title: "Product image",
    detail: "Placing your design on the garment with few-shot placement reference",
    duration: 2.2,
  },
  {
    id: "cover",
    title: "Cover image",
    detail: "Applying the design onto the promotional cover template",
    duration: 1.9,
  },
  {
    id: "model",
    title: "Model shot",
    detail: "Generating an on-body studio photo following the model reference",
    duration: 2.0,
  },
  {
    id: "digital_human",
    title: "Digital human",
    detail: "Face-identity preserved; 9:16 lifestyle render for video",
    duration: 2.1,
  },
];

export const VIDEO_ANALYSIS_STEPS: PipelineStep[] = [
  {
    id: "ingest",
    title: "Ingesting Reference",
    detail: "Extracting keyframes and motion vectors",
    duration: 1.0,
  },
  {
    id: "style",
    title: "Analyzing Style",
    detail: "Detecting camera movement, lighting, pacing",
    duration: 1.1,
  },
  {
    id: "prompt",
    title: "Composing Prompt",
    detail: "Translating style signals into a Seedance-ready script",
    duration: 0.9,
  },
];

export const VIDEO_GEN_STEPS: PipelineStep[] = [
  {
    id: "queue",
    title: "Queueing Seedance Job",
    detail: "Submitting prompt, first frame and aspect ratio 9:16",
    duration: 0.9,
  },
  {
    id: "frames",
    title: "Synthesizing Frames",
    detail: "Generating 8s @ 24fps — polling every 10s",
    duration: 3.4,
  },
  {
    id: "motion",
    title: "Motion Pass",
    detail: "Smoothing hand/camera interpolation",
    duration: 2.0,
  },
  {
    id: "mux",
    title: "Muxing & Encoding",
    detail: "Packaging H.264 9:16 720p with ambient audio",
    duration: 1.4,
  },
  {
    id: "caption",
    title: "TikTok Caption",
    detail: "Generating poetic caption + 10–15 hashtags",
    duration: 1.0,
  },
];

export function getImageSteps(category: Category): PipelineStep[] {
  return category === "nails" ? NAILS_IMAGE_STEPS : POD_IMAGE_STEPS;
}

export const SAMPLE_VIDEO_SCRIPT = `Cinematic product video of a woman's hand with {color} press-on nails in {shape} shape.
The nails must exactly replicate the reference image — each finger has a unique design.
Hand enters from bottom of frame, fingers spread in display pose.
Camera slowly pushes in from hand to nail close-up.
Warm top and side lighting, soft highlights on skin.
Background: cozy European aesthetic with woven basket, fruit, flowers — softly blurred.
Ends on nail detail close-up with subtle breathing movement.
Photorealistic, natural skin texture, real human hand, professional TikTok product video.`;
