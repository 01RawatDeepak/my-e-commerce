import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/ui/Header";
import Footer from "@/components/ui/Footer";

export const metadata: Metadata = {
  title: "Elara | Premium Global E-commerce Platform",
  description: "Shop fashion, electronics, grocery, and home essentials on Elara - the world's most trusted marketplace.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full flex flex-col bg-background text-on-surface transition-colors duration-300">
        <Header />
        <div className="flex-1">
          {children}
        </div>
        <Footer />
      </body>
    </html>
  );
}
