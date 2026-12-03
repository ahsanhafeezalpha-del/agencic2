import type { Metadata, Viewport } from "next";
import { Sora } from "next/font/google";
import "./globals.css";

const sora = Sora({
  subsets: ["latin"],
  weight: "variable",
  display: "block",
  variable: "--font-sora",
});

export const metadata: Metadata = {
  title: "Diggitale — Digital Agency for Growth",
  description:
    "Diggitale offers mobile, app, web, UI/UX, SEO, social media, Meta and Google Ads to help businesses grow.",
  icons: {
    icon: "/icon.svg",
  },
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
