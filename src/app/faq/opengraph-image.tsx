import { ogCard, ogSize, ogContentType } from "@/lib/ogCard";

export const alt = "Margin FAQ";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogCard({
    line1: "Questions",
    line2: "and answers.",
    sub: "What people ask before installing Margin.",
    shot: "hero",
  });
}
