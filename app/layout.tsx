import type { Metadata } from "next";
import { Fraunces, Inter_Tight, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  axes: ["SOFT"],
  style: ["normal", "italic"],
});

const interTight = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-inter-tight",
  display: "swap",
  weight: ["300", "400", "500", "600"],
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://design-studio.entrepreneuria.io"),
  title: {
    default: "Entrepreneuria Design Studio — Websites for salons that have outgrown their template",
    template: "%s · Entrepreneuria Design Studio",
  },
  description:
    "A boutique studio for owner-led salon and beauty businesses. The website, the booking experience, and the marketing system underneath — built like one piece.",
  openGraph: {
    title: "Entrepreneuria Design Studio",
    description:
      "A boutique studio for owner-led salon and beauty businesses. The website, the booking experience, and the marketing system underneath.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${interTight.variable} ${jetbrains.variable}`}
    >
      <body className="grain">
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
