import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Your Brand",
  description: "A simple Next.js homepage.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
