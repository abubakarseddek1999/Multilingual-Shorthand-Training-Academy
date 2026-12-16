import type { Metadata } from "next";
import { Geist, Geist_Mono, Noto_Sans_Bengali } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/Providers";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const notoBengali = Noto_Sans_Bengali({
  variable: "--font-bengali",
  subsets: ["bengali"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "মাল্টিলিঙ্গুয়াল শর্টহ্যান্ড ট্রেনিং একাডেমি | বাংলা ও ইংরেজি সাঁটলিপি",
  description:
    "শর্টহ্যান্ড/সাঁটলিপি শিখুন সরকারি চাকরি নিশ্চিত করুন। এইচ.এস.সি ও স্নাতক সম্পন্নকারীদের জন্য মন্ত্রণালয়, বিভাগ ও সুপ্রীম কোর্টের ব্যক্তিগত কর্মকর্তা ও সাঁটলিপিকার পদের পূর্ণাঙ্গ প্রশিক্ষণ।",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="bn"
      className={`${geistSans.variable} ${geistMono.variable} ${notoBengali.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col bg-slate-50 text-slate-900 font-sans">
        <Providers>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
