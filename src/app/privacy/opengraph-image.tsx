import { ogCard, ogSize, ogContentType } from "@/lib/ogCard";

export const alt = "Margin privacy";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogCard({ line1: "Privacy", line2: "policy.", sub: "What Margin reads, sends and stores.", shot: "notion" });
}
