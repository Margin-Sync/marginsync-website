import { ogCard, ogSize, ogContentType } from "@/lib/ogCard";

export const alt = "Margin roadmap";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogCard({
    line1: "Margin",
    line2: "roadmap.",
    sub: "What's done and what we're working on.",
    shot: "activity",
  });
}
