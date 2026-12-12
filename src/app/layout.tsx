import type { Metadata } from "next";
import {
  Space_Grotesk,
  Instrument_Serif,
  Plus_Jakarta_Sans,
  IBM_Plex_Mono,
} from "next/font/google";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/motion/SmoothScrollProvider";
import { ScrollProgressBar } from "@/components/motion/ScrollProgressBar";
import { ScrollThread } from "@/components/motion/ScrollThread";
import { BriefMixProvider } from "@/components/context/BriefMixContext";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space-grotesk",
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
    default: "SALT Worldwide — India's Outcome Commerce Agency",
    template: "%s | SALT Worldwide",
  },
  description:
    "The right mix can change everything. SALT Worldwide unites Brand Strategy, PR, Social Media, Content, Influencer, Performance, OOH, and AI Videos across Mumbai, Bangalore & Dubai. #NOTWITHOUTUS",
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
      className={`${spaceGrotesk.variable} ${instrumentSerif.variable} ${plusJakartaSans.variable} ${ibmPlexMono.variable}`}
    >
      <body className="bg-[#f7f4ed] text-[#11100f] antialiased">
        <SmoothScrollProvider>
          <BriefMixProvider>
            <ScrollProgressBar />
            <ScrollThread />
            <Header />
            <main id="main-content" className="relative z-10 bg-[#f7f4ed]">
              {children}
            </main>
            <Footer />
          </BriefMixProvider>
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
