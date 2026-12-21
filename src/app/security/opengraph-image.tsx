import { ogCard, ogSize, ogContentType } from "@/lib/ogCard";

export const alt = "Margin privacy and security";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogCard({
    line1: "Privacy and",
    line2: "security.",
    sub: "Notes go from your Mac to your Notion only.",
    shot: "notion",
  });
}
