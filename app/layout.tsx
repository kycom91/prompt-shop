import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI Car Reel Prompts — @davis_cho",
  description:
    "The exact AI prompts I use to create viral car reels. Get early access.",
  openGraph: {
    title: "AI Car Reel Prompts — @davis_cho",
    description: "The exact AI prompts I use to create viral car reels.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
