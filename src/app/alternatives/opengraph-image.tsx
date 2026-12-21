import { ogCard, ogSize, ogContentType } from "@/lib/ogCard";

export const alt = "Every way to get Apple Notes into Notion, compared";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogCard({
    line1: "Apple Notes to Notion:",
    line2: "every way, compared.",
    sub: "Zapier, Shortcuts, export and more.",
    shot: "activity",
  });
}
