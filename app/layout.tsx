import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "MiEN — Limited Pieces Inspired by True Stories",
  description: "MiEN is a Ghanaian luxury streetwear house creating limited garments inspired by true stories and cultural history.",
  openGraph: {
    title: "MiEN — Limited Pieces Inspired by True Stories",
    description: "MiEN is a Ghanaian luxury streetwear house creating limited garments inspired by true stories and cultural history.",
    url: "https://mienglobal.com",
    siteName: "MiEN",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-black text-[#F8F6F2]">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
