import type { Metadata } from "next";
import { IBM_Plex_Sans_Arabic, Tajawal } from "next/font/google";
import "./globals.css";

const ibmPlex = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-ibm-plex",
});

const tajawal = Tajawal({
  subsets: ["arabic"],
  weight: ["300", "400", "500", "700"],
  variable: "--font-tajawal",
});

export const metadata: Metadata = {
  title: "وصلة إعمار | Waslet Emaar",
  description: "إعمار أسهل، بفضل التواصل الأقوى - منصة إيكوسيستم متكاملة لقطاع البناء والتشييد.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" className={`${ibmPlex.variable} ${tajawal.variable} scroll-smooth antialiased overflow-x-hidden w-full`}>
      <body className="min-h-screen bg-background text-foreground font-sans flex flex-col overflow-x-hidden w-full">
        {children}
      </body>
    </html>
  );
}
