import type { Metadata } from "next";
import { IBM_Plex_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import "./globals.css";
import { MotionProvider, MOTION_INIT_SCRIPT } from "@/components/motion/MotionContext";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CommandPalette } from "@/components/search/CommandPalette";

const description =
  "Panduan praktis belajar AI dalam Bahasa Indonesia: Context Engineering, Always-On Agents, MCP, Agent Workflow, Vibe Coding, dan Eval. Ringkas, rapi, langsung dipakai kerja.";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://www.nurailabs.xyz"),
  title: {
    default: "NuraiLabs · Belajar AI Praktis",
    template: "%s · NuraiLabs",
  },
  applicationName: "NuraiLabs",
  description,
  icons: {
    icon: "/icon.png",
    apple: "/apple-icon.png",
  },
  openGraph: {
    title: "NuraiLabs · Belajar AI Praktis",
    description,
    siteName: "NuraiLabs",
    type: "website",
    locale: "id_ID",
    images: [{ url: "/opengraph-image.png", width: 1254, height: 1254, alt: "NuraiLabs" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "NuraiLabs · Belajar AI Praktis",
    description,
    images: ["/opengraph-image.png"],
  },
};

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="id"
      className={`${plusJakarta.variable} ${ibmPlexMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: MOTION_INIT_SCRIPT }} />
      </head>
      <body className="bg-paper text-ink antialiased">
        <MotionProvider>
          <Navbar />
          <main id="main-content" className="min-h-[calc(100vh-56px)]">
            {children}
          </main>
          <Footer />
          <CommandPalette />
        </MotionProvider>
        <Analytics />
      </body>
    </html>
  );
}
