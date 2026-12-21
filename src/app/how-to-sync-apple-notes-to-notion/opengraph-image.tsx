import { ogCard, ogSize, ogContentType } from "@/lib/ogCard";

export const alt = "How to sync Apple Notes to Notion";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogCard({
    line1: "How to sync",
    line2: "Apple Notes to Notion.",
    sub: "Every option, and one that stays in sync.",
    shot: "folders",
  });
}
