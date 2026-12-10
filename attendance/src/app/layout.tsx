import type { Metadata, Viewport } from "next";
import { IBM_Plex_Sans } from "next/font/google";
import "./globals.css";

const plex = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-plex",
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: "Planorah Attendance", template: "%s · Planorah Attendance" },
  applicationName: "Planorah Attendance",
  robots: { index: false, follow: false },
  appleWebApp: { capable: true, title: "Attendance", statusBarStyle: "default" },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#f3f4f6",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={plex.variable}>
      <body className="min-h-dvh bg-frame font-sans text-[14px] leading-5 text-ink antialiased">{children}</body>
    </html>
  );
}
