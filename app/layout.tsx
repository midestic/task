import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/static/navbar";
import Footer from "@/components/static/footer";

export const metadata: Metadata = {
  title: "SESMEIC CONSULTING GROUP",
  description: "Sesmeic Consulting group",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body suppressHydrationWarning className="max-w-[1920px] mx-auto">
        <Navbar />
        <div className="pt-[150px]">{children}</div>

        <Footer />
      </body>
    </html>
  );
}
