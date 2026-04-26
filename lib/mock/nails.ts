import type { NailShape, ResultImage } from "../types";

export const NAIL_SHAPES: {
  key: NailShape;
  label: string;
  description: string;
  /** Thumbnail shown in the shape picker. */
  thumb: string;
  /** Flat lay / single-nail product shot in the result gallery. */
  flat: string;
  /** First hand render in the result gallery. */
  hand1: string;
  /** Second hand render in the result gallery. */
  hand2: string;
}[] = [
  {
    key: "almond",
    label: "Almond",
    description: "Tapered, soft rounded point",
    thumb: "/demo-assets/nails/shapes/almond/almond.jpg",
    flat: "/demo-assets/nails/shapes/almond/box_almond.png",
    hand1: "/demo-assets/nails/shapes/almond/hand_1.jpeg",
    hand2: "/demo-assets/nails/shapes/almond/hand_2.png",
  },
  {
    key: "oval",
    label: "Oval",
    description: "Rounded, smooth egg-shaped tip",
    thumb: "/demo-assets/nails/shapes/oval/oval.png",
    flat: "/demo-assets/nails/shapes/oval/flat_oval.JPG",
    hand1: "/demo-assets/nails/shapes/oval/hand_1.png",
    hand2: "/demo-assets/nails/shapes/oval/hand_2.png",
  },
  {
    key: "stiletto",
    label: "Stiletto",
    description: "Pointed, sharp tip",
    thumb: "/demo-assets/nails/shapes/stiletto/flat_stiletto.png",
    flat: "/demo-assets/nails/shapes/stiletto/box_stiletto.jpg",
    hand1: "/demo-assets/nails/shapes/stiletto/hand_1.png",
    hand2: "/demo-assets/nails/shapes/stiletto/hand_2.png",
  },
  {
    key: "coffin",
    label: "Coffin",
    description: "Tapered sides, flat square tip",
    thumb: "/demo-assets/nails/shapes/coffin/coffin.png",
    flat: "/demo-assets/nails/shapes/coffin/box_coffin.jpg",
    hand1: "/demo-assets/nails/shapes/coffin/hand_1.png",
    hand2: "/demo-assets/nails/shapes/coffin/hand_2.png",
  },
  {
    key: "dragon_claw",
    label: "Dragon Claw",
    description: "Long curved claw shape",
    thumb: "/demo-assets/nails/shapes/dragon_claw/flat.jpg",
    flat: "/demo-assets/nails/shapes/dragon_claw/flat.jpg",
    hand1: "/demo-assets/nails/shapes/dragon_claw/hand_1.png",
    hand2: "/demo-assets/nails/shapes/dragon_claw/hand_2.png",
  },
  {
    key: "duck",
    label: "Duck / Flare",
    description: "Widening flared tip",
    thumb: "/demo-assets/nails/shapes/duck/duck.jpeg",
    flat: "/demo-assets/nails/shapes/duck/duck_shape.jpg",
    hand1: "/demo-assets/nails/shapes/duck/hand_1.png",
    hand2: "/demo-assets/nails/shapes/duck/hand_2.png",
  },
  {
    key: "medium_square",
    label: "Medium Square",
    description: "Medium length, flat tip",
    thumb: "/demo-assets/nails/shapes/medium_square/square.png",
    flat: "/demo-assets/nails/shapes/medium_square/box_square.jpg",
    hand1: "/demo-assets/nails/shapes/medium_square/hand_1.png",
    hand2: "/demo-assets/nails/shapes/medium_square/hand_2.png",
  },
  {
    key: "arrow_head",
    label: "Arrow Head",
    description: "Sharp arrow-like angled tip",
    thumb: "/demo-assets/nails/shapes/arrow_head/arrowhead.jpg",
    flat: "/demo-assets/nails/shapes/arrow_head/arrowhead.jpg",
    hand1: "/demo-assets/nails/shapes/arrow_head/hand_1.png",
    hand2: "/demo-assets/nails/shapes/arrow_head/hand_2.png",
  },
];

export const NAIL_NAMES: { title: string; color: string }[] = [
  { title: "Blossom Dream", color: "warm pink glitter" },
  { title: "Strawberry Mochi", color: "milky coral jelly" },
  { title: "Aurora Veil", color: "iridescent pearl silk" },
  { title: "Velvet Rose", color: "deep burgundy plush" },
  { title: "Moonlit Opal", color: "cool lilac shimmer" },
  { title: "Sweetheart Bows", color: "sheer bubblegum pink" },
];

export function getNailResults(shape: string): ResultImage[] {
  const meta = NAIL_SHAPES.find((s) => s.key === shape);
  const base = `/demo-assets/nails/shapes/${shape}`;
  return [
    {
      id: "flat",
      label: "Flat Lay",
      src: meta?.flat ?? `${base}/flat.jpg`,
    },
    {
      id: "hand_1",
      label: "Hand Close-up 1",
      src: meta?.hand1 ?? `${base}/hand_1.png`,
    },
    {
      id: "hand_2",
      label: "Hand Close-up 2",
      src: meta?.hand2 ?? `${base}/hand_2.png`,
    },
  ];
}

export function pickRandomNailName() {
  return NAIL_NAMES[Math.floor(Math.random() * NAIL_NAMES.length)];
}
