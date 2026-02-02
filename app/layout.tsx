import type { Metadata } from "next";
import "./globals.css";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Revive Massage - Therapeutic Massage in Mio, MI",
  description: "Professional therapeutic and relaxation massage services by Maggie Winans. 12 years of PTA experience. Serving Mio, Michigan and surrounding areas.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="flex flex-col min-h-screen">
        <Navigation />
        {children}
        <Footer />
      </body>
    </html>
  );
}
