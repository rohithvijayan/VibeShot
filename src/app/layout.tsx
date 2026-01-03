import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "VibeShot - Turn Boring Screenshots into Viral Assets",
  description: "AI-powered screenshot editor that wraps your raw screenshots in stunning device frames with marketing-style backgrounds. Perfect for app developers and marketers.",
  keywords: ["screenshot editor", "device frames", "app store screenshots", "marketing assets", "iOS screenshots"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
