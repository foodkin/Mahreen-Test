import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mahreen Indonesia — Code untuk Bangsa",
  description:
    "Platform web developer Indonesia untuk membangun solusi digital yang berdampak nyata bagi masyarakat. Bergabunglah, code untuk Indonesia.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body className="min-h-screen overflow-x-hidden">{children}</body>
    </html>
  );
}