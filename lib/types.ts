export type Category = "nails" | "pod";

export type NailShape =
  | "almond"
  | "stiletto"
  | "coffin"
  | "oval"
  | "dragon_claw"
  | "duck"
  | "medium_square"
  | "arrow_head";

export type PODSubtype = "tshirt" | "sweatshirt" | "tanktop" | "hoodie" | "baseball-hat";

export type Subtype = NailShape | PODSubtype;

export type Stage =
  | "pick-subtype"
  | "upload"
  | "image-gen"
  | "image-result"
  | "video-analysis"
  | "video-gen"
  | "video-result";

export type VideoChoice =
  | { kind: "default" }
  | { kind: "link"; url: string }
  | { kind: "file"; name: string; objectUrl: string };

export interface UploadedAsset {
  name: string;
  size: number;
  type: string;
  objectUrl: string;
}

export interface GeneratedName {
  title: string;
  colorDesc: string;
}

export interface ResultImage {
  id: string;
  label: string;
  src: string;
}
