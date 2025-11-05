import type { Metadata } from "next";
import {
  Geist,
  Geist_Mono,
  Noto_Sans_Devanagari,
} from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const notoMarathi = Noto_Sans_Devanagari({
  variable: "--font-marathi",
  subsets: ["devanagari"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "स्वामी विवेकानंद – मराठी डिजिटल ग्रंथ",
  description:
    "स्वामी विवेकानंदांच्या जीवन व कार्यावर आधारित ३०० पानांची मराठी डिजिटल अभ्यासयात्रा.",
  keywords: [
    "स्वामी विवेकानंद",
    "मराठी",
    "प्रेरणादायी साहित्य",
    "विवेकानंद विचार",
    "आध्यात्मिक ग्रंथ",
    "नेतृत्व विकास",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="mr">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${notoMarathi.variable} antialiased bg-orange-50 text-slate-900`}
      >
        {children}
      </body>
    </html>
  );
}
