import { ogCard, ogSize, ogContentType } from "@/lib/ogCard";

export const alt = "Margin features";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogCard({
    line1: "Everything",
    line2: "Margin does.",
    sub: "Folders, schedule, activity and 15 formats.",
    shot: "folders",
  });
}
