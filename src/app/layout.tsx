import type { Metadata, Viewport } from "next";
import { Instrument_Sans, Noto_Sans_JP } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/components/auth/AuthProvider";

const instrumentSans = Instrument_Sans({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const notoSansJP = Noto_Sans_JP({
  variable: "--font-noto-jp",
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "Nihongo 100 - Master Japanese Phrases",
    template: "%s | Nihongo 100",
  },
  description:
    "Master 100 essential Japanese phrases using spaced repetition, active recall, and speech practice. A free, science-backed language learning tool.",
  keywords: [
    "Japanese",
    "learn Japanese",
    "Japanese phrases",
    "spaced repetition",
    "language learning",
    "Nihongo",
    "flashcards",
  ],
  authors: [{ name: "Nihongo 100" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Nihongo 100",
    title: "Nihongo 100 - Master Japanese Phrases",
    description:
      "Master 100 essential Japanese phrases using spaced repetition, active recall, and speech practice.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nihongo 100 - Master Japanese Phrases",
    description:
      "Master 100 essential Japanese phrases using spaced repetition, active recall, and speech practice.",
  },
  manifest: "/manifest.json",
  icons: {
    icon: [
      {
        url: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect fill='%23d32f2f' width='100' height='100' rx='20'/><text x='50' y='68' font-size='50' font-family='sans-serif' fill='white' text-anchor='middle'>日</text></svg>",
        type: "image/svg+xml",
      },
    ],
    apple: "/icons/icon-192x192.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#d32f2f",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${instrumentSans.variable} ${notoSansJP.variable} font-sans antialiased bg-gray-50 min-h-screen`}
      >
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
