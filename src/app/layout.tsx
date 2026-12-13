import type { Metadata } from "next";
import {
  Bricolage_Grotesque,
  Instrument_Sans,
  IBM_Plex_Mono,
} from "next/font/google";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const instrument = Instrument_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const SITE_URL = "https://portal-ecossistema-rogerio-batista.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title:
    "Eng. Rogério Batista de Jesus | Engenharia Elétrica, Perícias e Mobilidade",
  description:
    "Engenharia elétrica, perícias técnicas, energia solar, automação e carregadores veiculares em Aracaju/SE, Nordeste e Brasil.",
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    shortcut: [{ url: "/icon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/icon.svg", type: "image/svg+xml" }],
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: SITE_URL,
    siteName: "Eng. Rogério Batista de Jesus",
    title:
      "Eng. Rogério Batista de Jesus | Engenharia Elétrica, Perícias e Mobilidade",
    description:
      "+15 anos em engenharia elétrica, perícias, energia solar e recarga veicular em Aracaju/SE e Nordeste. RJ Soluções, m&a solutions, TCharge e Eletroposto Padrão.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Eng. Rogério Batista de Jesus — Engenharia Elétrica, Perícias, Energia Solar e Mobilidade Elétrica",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Eng. Rogério Batista de Jesus | Engenharia Elétrica, Perícias e Mobilidade",
    description:
      "+15 anos em engenharia elétrica, perícias, energia solar e recarga veicular em Aracaju/SE e Nordeste.",
    images: ["/og-image.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${bricolage.variable} ${instrument.variable} ${ibmPlexMono.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen bg-fundo text-tinta font-sans">
        {children}
      </body>
    </html>
  );
}
