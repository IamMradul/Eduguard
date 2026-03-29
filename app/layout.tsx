import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "EDUGUARD",
  description: "Emotion-aware educational loan decision support.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
