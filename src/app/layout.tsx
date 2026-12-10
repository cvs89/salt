import type { Metadata } from "next";
import {
  Syne,
  Instrument_Serif,
  Plus_Jakarta_Sans,
  IBM_Plex_Mono,
} from "next/font/google";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/motion/SmoothScrollProvider";
import { ScrollProgressBar } from "@/components/motion/ScrollProgressBar";
import { BriefMixProvider } from "@/components/context/BriefMixContext";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

const syne = Syne({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-syne",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-ibm-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "SALT Worldwide — Creative, Strategy & Culture Agency",
    template: "%s | SALT Worldwide",
  },
  description:
    "The right mix can change everything. SALT Worldwide fuses Content, Strategy, Media, Design, and Influencer culture into unmistakable brand impact. #NOTWITHOUTUS",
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
      className={`${syne.variable} ${instrumentSerif.variable} ${plusJakartaSans.variable} ${ibmPlexMono.variable}`}
    >
      <body className="bg-[#0b0a0a] text-[#f7f4ee] antialiased">
        <SmoothScrollProvider>
          <BriefMixProvider>
            <ScrollProgressBar />
            <Header />
            <main id="main-content" className="relative z-10 bg-[#0b0a0a]">
              {children}
            </main>
            <Footer />
          </BriefMixProvider>
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
