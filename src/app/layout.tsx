import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import { CartProvider } from "@/context/CartContext";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-serif-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-sans-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "VELORA | Luxury Ladies Handbags",
  description:
    "Discover VELORA handcrafted Italian leather totes, quilted crossbodies, shoulder bags, clutches, and mini bags.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${jakarta.variable} antialiased`}
    >
      <body className="flex min-h-screen flex-col bg-[#FAF8F5] text-[#181615]">
        <CartProvider>
          <Header />
          <main className="flex-1 pt-[71px] sm:pt-[84px]">{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
