import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Repurpose.ai — Turn Long-Form Content Into Social Posts in One Click",
  description:
    "Paste any transcript, podcast episode, or blog post and instantly get a Twitter thread, LinkedIn post, and newsletter blurb — powered by AI. Built for podcasters, YouTubers, and course creators.",
  keywords: [
    "content repurposing",
    "AI content tool",
    "Twitter thread generator",
    "LinkedIn post generator",
    "podcast content",
    "YouTube transcript",
  ],
  openGraph: {
    title: "Repurpose.ai",
    description: "Turn long-form content into ready-to-post social content in one click.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} font-sans antialiased`}>{children}</body>
    </html>
  );
}
