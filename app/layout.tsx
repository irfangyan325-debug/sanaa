import "./globals.css";
import type { Metadata } from "next";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: `${site.name} — Ladies Arabic Dress Boutique in Dubai`,
  description: "SANAA Dubai — Ready-to-wear Arabic dresses, custom stitching, and alterations.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
