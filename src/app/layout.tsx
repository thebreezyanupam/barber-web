import type { Metadata } from "next";
import "./globals.css";
import { Nav } from "@/components/common/Nav";
import { LineupProvider } from "@/context/lineup-context";

export const metadata: Metadata = {
  title: "XI War",
  description: "Lineup builder and 1v1 football squad game powered by API-Football",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-950 text-slate-100 antialiased">
        <LineupProvider>
          <Nav />
          <main className="mx-auto w-full max-w-6xl px-4 py-8">{children}</main>
        </LineupProvider>
      </body>
    </html>
  );
}
