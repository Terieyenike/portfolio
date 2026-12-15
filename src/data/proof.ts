import type { ImageMetadata } from "astro";
import Appwrite from "../../public/images/collaborations/appwrite.png";
import Cloudinary from "../../public/images/collaborations/cloudinary.png";
import BrightData from "../../public/images/collaborations/bright-data.png";
import { publications } from "./publications";

type Proof =
  | { kind: "number"; value: string; label: string; source: string; todo?: never }
  | { kind: "publication"; label: string; title: string; href: string; todo?: never }
  | { kind: "logo"; label: string; image: string | ImageMetadata; darkImage?: string; width: number; height: number; todo?: never }
  | { kind: "testimonial"; quote: string; author: string; attribution: string; source: string; todo?: never }
  | { kind: "pending"; value: null; todo: string };

export const proof: Proof[] = [
  { kind: "logo", label: "Appwrite", image: Appwrite, width: 300, height: 300 },
  { kind: "logo", label: "Cloudinary", image: Cloudinary, width: 590, height: 520 },
  { kind: "logo", label: "Bright Data", image: BrightData, width: 1200, height: 269 },
  { kind: "logo", label: "SearchApi", image: "https://res.cloudinary.com/terieyenike/image/upload/v1796834433/SearchApi/searchapi_logo_black_h.png", darkImage: "https://res.cloudinary.com/terieyenike/image/upload/v1796895232/SearchApi/searchapi_logo_white_h.png", width: 720, height: 140 },
  ...publications.map((publication): Proof => ({ kind: "publication", label: publication.publication, title: publication.title, href: publication.url })),
  { kind: "pending", value: null, todo: "TODO: Supply verified numbers with labels and supporting source URLs." },
  { kind: "pending", value: null, todo: "TODO: Supply approved testimonials, names, attribution, and source URLs." },
];

export const publishedProof = proof.filter((entry) => entry.kind !== "pending");
