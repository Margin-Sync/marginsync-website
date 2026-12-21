import { ogCard, ogSize, ogContentType } from "@/lib/ogCard";

export const alt = "Download Margin for Mac";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogCard({
    line1: "Download",
    line2: "Margin.",
    sub: "Free during the beta, for Apple silicon Macs.",
    shot: "hero",
  });
}
