import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Perfumes Macedon | Perfumes Originales de Diseñador y Árabes",
  description:
    "23 años de experiencia en fragancias premium. Perfumes 100% originales al mayor y detal. Envíos a nivel nacional.",
  keywords: [
    "perfumes originales",
    "fragancias de diseñador",
    "perfumes árabes",
    "perfumes al mayor",
    "Carolina Herrera",
    "Versace",
    "Dior",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body
        className={`${playfair.variable} ${inter.variable} font-sans antialiased bg-cream text-dark`}
      >
        <CartProvider>
          <Header />
          <main>{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
