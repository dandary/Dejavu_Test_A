import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ShopProvider } from "@/context/ShopContext";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ВиолСтиль — одежда, обувь и сумки",
  description: "Интернет-магазин одежды, обуви и сумок",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ru"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <ShopProvider>{children}</ShopProvider>
      </body>
    </html>
  );
}
