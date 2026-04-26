import type { PODSubtype, ResultImage } from "../types";

export const POD_SUBTYPES: {
  key: PODSubtype;
  label: string;
  description: string;
  emoji: string;
}[] = [
  {
    key: "tshirt",
    label: "T-Shirt",
    description: "Classic short sleeve, soft cotton",
    emoji: "👕",
  },
  {
    key: "sweatshirt",
    label: "Sweatshirt",
    description: "Crewneck comfort, everyday staple",
    emoji: "🧥",
  },
  {
    key: "tanktop",
    label: "Tank Top",
    description: "Sleeveless, summer ready",
    emoji: "🎽",
  },
  {
    key: "hoodie",
    label: "Hoodie",
    description: "Streetwear essential with a hood",
    emoji: "🧥",
  },
  {
    key: "baseball-hat",
    label: "Baseball Cap",
    description: "Curved brim, adjustable fit",
    emoji: "🧢",
  },
];

export function getPodResults(subtype: string): ResultImage[] {
  return [
    {
      id: "product",
      label: "Product Image",
      src: `/demo-assets/pod/${subtype}/product.png`,
    },
    {
      id: "cover",
      label: "Cover Image",
      src: `/demo-assets/pod/${subtype}/cover.png`,
    },
    {
      id: "model",
      label: "Model Shot",
      src: `/demo-assets/pod/${subtype}/model.png`,
    },
    {
      id: "digital_human",
      label: "Digital Human",
      src: `/demo-assets/pod/${subtype}/digital_human.png`,
    },
  ];
}

export function getPodSubtypeLabel(subtype: string): string {
  return POD_SUBTYPES.find((s) => s.key === subtype)?.label ?? subtype;
}
