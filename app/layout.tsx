import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kafix Digital | Performance Marketing for Shopify Brands",
  description:
    "We build high-converting Shopify stores and manage profitable Meta, Google, and TikTok advertising campaigns that increase revenue — not just traffic.",
  keywords: [
    "Shopify agency",
    "Meta Ads management",
    "Shopify development",
    "performance marketing",
    "e-commerce growth",
  ],
  openGraph: {
    title: "Kafix Digital | Performance Marketing for Shopify Brands",
    description:
      "We build high-converting Shopify stores and manage profitable Meta, Google, and TikTok advertising campaigns.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Inter:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
