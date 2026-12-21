import { ogCard, ogSize, ogContentType } from "@/lib/ogCard";

export const alt = "Margin terms";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogCard({ line1: "Terms", line2: "of use.", sub: "The terms for using Margin.", shot: "notion" });
}
