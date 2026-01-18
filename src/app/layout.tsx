import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ESN Elétrica - Eletricista em Santa Cruz da Serra e Região",
  description: "Serviços elétricos profissionais, instalação de ar condicionado, ventiladores e Padrão Light. Atendimento rápido e seguro em Santa Cruz da Serra e Duque de Caxias.",
  keywords: ["eletricista", "santa cruz da serra", "instalação elétrica", "padrão light", "ar condicionado", "duque de caxias", "reparos elétricos"],
  authors: [{ name: "ESN Elétrica" }],
  openGraph: {
    title: "ESN Elétrica - Soluções Profissionais",
    description: "Sua referência em serviços elétricos e climatização em Duque de Caxias. Agende agora!",
    url: "https://esneletrica.com.br", // Placeholder URL, best practice to have one
    siteName: "ESN Elétrica",
    images: [
      {
        url: "/images/hero_electrician_professional_1768758982870.png",
        width: 1200,
        height: 630,
        alt: "ESN Elétrica - Eletricista Profissional",
      },
    ],
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ESN Elétrica",
    description: "Eletricista profissional em Santa Cruz da Serra e região.",
    images: ["/images/hero_electrician_professional_1768758982870.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
