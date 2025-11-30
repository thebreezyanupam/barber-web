import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Craft Barber - Booking",
  description: "Modern barber booking platform with fast Next.js performance.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="relative antialiased">
        <div className="glow-bar" />
        <div className="absolute inset-0 bg-mesh opacity-40 blur-3xl" aria-hidden />
        {children}
      </body>
    </html>
  );
}
