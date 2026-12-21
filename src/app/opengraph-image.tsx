import { ogCard, ogSize, ogContentType } from "@/lib/ogCard";

export const alt = "Margin: Your Apple Notes, now in Notion";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogCard({
    line1: "Your Apple Notes.",
    line2: "Now in Notion.",
    sub: "Synced from your Mac, automatically.",
    shot: "hero",
  });
}
