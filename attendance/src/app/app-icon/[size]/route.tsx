import { ImageResponse } from "next/og";
import { IconArt } from "@/components/IconArt";

const SIZES: Record<string, { px: number; maskable: boolean }> = {
  "192": { px: 192, maskable: false },
  "512": { px: 512, maskable: false },
  "512-maskable": { px: 512, maskable: true },
};

export const dynamic = "force-static";
export function generateStaticParams() {
  return Object.keys(SIZES).map((size) => ({ size }));
}

/** Home-screen icons for the installed app. */
export async function GET(_req: Request, { params }: { params: Promise<{ size: string }> }) {
  const s = SIZES[(await params).size];
  if (!s) return new Response("Not found", { status: 404 });
  return new ImageResponse(<IconArt px={s.px} maskable={s.maskable} />, { width: s.px, height: s.px });
}
