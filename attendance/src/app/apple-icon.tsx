import { ImageResponse } from "next/og";
import { IconArt } from "@/components/IconArt";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** iPhone home-screen icon (iOS rounds the corners itself). */
export default function AppleIcon() {
  return new ImageResponse(<IconArt px={180} maskable />, size);
}
