import type { Metadata } from "next";
import { DM_Sans, Space_Grotesk } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-body",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: "Husker AI — Turning Cocoa Waste Into Farmer Income",
  description: "Husker AI helps Ghanaian cocoa farmers scan, grade, value, and sell cocoa pod husks, transforming agricultural waste into a new income stream.",
  icons: { icon: "/assets/Brand/husker logo (1).png" },
  openGraph: { title: "Husker AI — Turning Cocoa Waste Into Farmer Income", description: "AI-powered value for Ghana's cocoa farmers.", images: ["/assets/Farm_photos/Farm_pic.jpeg"], type: "website" },
  twitter: { card: "summary_large_image", title: "Husker AI", description: "Turning cocoa waste into farmer income through AI.", images: ["/assets/Farm_photos/Farm_pic.jpeg"] },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${dmSans.variable} ${spaceGrotesk.variable}`}>
      <body>{children}</body>
    </html>
  );
}
