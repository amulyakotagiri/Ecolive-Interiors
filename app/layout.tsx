import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ecolive interiors | Luxury Interior Design",
  description:
    "A cinematic ecolive interiors studio experience with AI visualization, AR preview, virtual tours, and premium consultation booking.",
  keywords: ["luxury interior design", "AI room visualizer", "AR interior preview", "bespoke interiors"],
  openGraph: {
    title: "ecolive interiors | Luxury Interior Design",
    description: "Ultra-premium interiors, AI visualization, AR preview, and cinematic design storytelling.",
    images: ["https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=80"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
