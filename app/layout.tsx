import type { Metadata, Viewport } from "next";
import { Sora } from "next/font/google";
import "./globals.css";

const sora = Sora({
  subsets: ["latin"],
  weight: "variable",
  display: "swap",
  variable: "--font-sora",
  axes: ["wght"],
});

export const metadata: Metadata = {
  title: "Diggitale — Digital Agency for Growth",
  description:
    "Diggitale helps businesses grow with web, mobile, app development, UI/UX, SEO, social media, Meta and Google Ads.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={sora.variable}>
      <body>{children}</body>
    </html>
  );
}
