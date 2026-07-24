import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { CartProvider } from "@/context/CartContext";
import CartDrawer from "@/components/cart/CartDrawer";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "wealth4life (W4L) | Official Store",
    template: "%s | wealth4life (W4L)",
  },
  description: "Official online store for wealth4life (W4L) — premium streetwear built different. Street culture, raw energy, and authentic style.",
  keywords: ["wealth4life", "W4L", "streetwear", "fashion", "urban clothing", "street culture"],
  openGraph: {
    title: "wealth4life (W4L) | Official Store",
    description: "Premium streetwear built different. Street culture, raw energy, and authentic style.",
    type: "website",
    locale: "en_US",
    siteName: "wealth4life (W4L)",
  },
  twitter: {
    card: "summary_large_image",
    title: "wealth4life (W4L) | Official Store",
    description: "Premium streetwear built different. Street culture, raw energy, and authentic style.",
  },
  icons: {
    icon: "/icon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <CartProvider>
          <Navbar />
          <CartDrawer />
          <main className="flex-grow">{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
