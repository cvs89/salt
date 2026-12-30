import type { Metadata } from "next";
import { Barlow_Condensed, Inter } from "next/font/google";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/motion/SmoothScrollProvider";
import { ScrollProgressBar } from "@/components/motion/ScrollProgressBar";
import { BriefMixProvider } from "@/components/context/BriefMixContext";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-barlow-condensed",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "SALT Worldwide — India's Outcome-Based Marketing Agency",
    template: "%s | SALT Worldwide",
  },
  description:
    "Don't just make noise. Make your brand matter. SALT Worldwide unites Brand Strategy, Public Relations, Social Media, Content Production, Influencer Marketing, Performance Marketing, and Out-of-Home Advertising across Mumbai, Bangalore & Dubai. #NOTWITHOUTUS",
  icons: {
    icon: [
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/icon.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${barlowCondensed.variable} ${inter.variable}`}
    >
      <body className="bg-[#f8f7f4] text-[#11100f] antialiased">
        <SmoothScrollProvider>
          <BriefMixProvider>
            <ScrollProgressBar />
            <Header />
            <main id="main-content" className="relative z-10 bg-[#f8f7f4]">
              {children}
            </main>
            <Footer />
          </BriefMixProvider>
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
