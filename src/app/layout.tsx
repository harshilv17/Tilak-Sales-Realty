import type { Metadata } from "next";
import { Cormorant_Garamond, Playfair_Display, DM_Sans, Montserrat } from "next/font/google";
import { Navbar } from "@/components/ui/Navbar";
import { Footer } from "@/components/ui/Footer";
import { CustomCursor } from "@/components/ui/CustomCursor";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Tilak Sales | Premium Real Estate in Delhi NCR",
  description: "Premium property solutions consultancy operating in Delhi NCR.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${cormorant.variable} ${playfair.variable} ${dmSans.variable} ${montserrat.variable} antialiased selection:bg-brand-gold/30 selection:text-brand-midnight bg-brand-ivory text-brand-text-dark font-sans flex flex-col min-h-screen`}
      >
        <CustomCursor />
        <Navbar />
        <main className="flex-grow flex flex-col overflow-hidden">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
