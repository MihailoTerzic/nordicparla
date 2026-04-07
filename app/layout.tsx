import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Analytics } from "@vercel/analytics/next";
import { MessageCircle } from "lucide-react";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Nordic Pearl AB - Professionell Städning i Sverige",
  description:
    "Nordic Pearl AB erbjuder professionell städning för både hem och kontor i Sverige. Vi är dedikerade till att göra ditt utrymme skinande rent med omsorg och precision. Kontakta oss idag för en kostnadsfri offert!",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Navigation />

        {children}

        <Analytics />
        <Footer />

        {/* 💬 FLOATING WHATSAPP BUTTON */}
        <a
          href="https://wa.me/46737826923?text=Hej!%20Jag%20vill%20ha%20en%20offert%20för%20städning."
          target="_blank"
          aria-label="WhatsApp"
          className="
            fixed bottom-6 right-6 z-50
            bg-green-600 text-white
            w-14 h-14
            flex items-center justify-center
            rounded-full
            shadow-lg
            hover:bg-green-700
            hover:scale-110
            transition-all duration-300
          "
        >
          <MessageCircle size={22} />
        </a>
      </body>
    </html>
  );
}