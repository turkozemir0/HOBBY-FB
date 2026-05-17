import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://fancall.io"),
  title: {
    default: "FanCall - Transfer demand, counted",
    template: "%s | FanCall"
  },
  description: "Vote on the football transfers fans want most and share the demand.",
  openGraph: {
    title: "FanCall",
    description: "Transfer demand, counted.",
    url: "https://fancall.io",
    siteName: "FanCall",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "FanCall",
    description: "Transfer demand, counted."
  }
};

export const viewport: Viewport = {
  themeColor: "#0A0E1A",
  width: "device-width",
  initialScale: 1
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
