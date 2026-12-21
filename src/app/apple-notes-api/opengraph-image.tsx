import { ogCard, ogSize, ogContentType } from "@/lib/ogCard";

export const alt = "Is there an Apple Notes API?";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogCard({
    line1: "Is there an",
    line2: "Apple Notes API?",
    sub: "No. Here's what that means for you.",
    shot: "hero",
  });
}
