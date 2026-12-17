import type { Metadata, Viewport } from "next";
import { Anek_Gurmukhi, Geist_Mono } from "next/font/google";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { MOTION, MotionAsk, PhoneBar } from "@/components/Effects";
import { MotionProvider } from "@/components/ui/Motion";
import { site } from "@/lib/site";
import "./globals.css";

const anek = Anek_Gurmukhi({ variable: "--font-anek", subsets: ["latin"], axes: ["wdth"], display: "swap" });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"], display: "swap", preload: false });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Planorah Security — Security and privacy for software companies",
    template: "%s · Planorah Security",
  },
  description: site.description,
  alternates: { canonical: "./" }, // each page names its own address
  openGraph: {
    type: "website",
    siteName: site.name,
    title: "Planorah Security — Move fast. Stay protected.",
    description: site.description,
    locale: "en_IN",
    images: [{ url: `${site.url}/img/og.jpg`, width: 1200, height: 630, alt: "Planorah Security: a locked fort gate with a Security sign" }],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#07312e",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${anek.variable} ${geistMono.variable} antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: MOTION }} />
      </head>
      <body className="flex min-h-dvh flex-col">
        <a
          href="#main"
          className="sr-only z-[60] rounded-full bg-ink px-4 py-2 text-bg focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <MotionProvider>
          <Navbar />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
          <MotionAsk />
          <PhoneBar />
        </MotionProvider>
      </body>
    </html>
  );
}
