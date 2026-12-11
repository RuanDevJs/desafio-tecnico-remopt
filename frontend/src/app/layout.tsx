import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";

import { AppProviders } from "@/app/providers";
import { SiteHeader } from "@/components/Header";

const fontDefault = Space_Grotesk({
  display: "swap",
  subsets: ["latin"],
  variable: "--font-default",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  // SEO básico
  title: {
    default: "Desafio Técnico Remopt",
    template: "%s | Remopt",
  },
  description:
    "Explore nosso catálogo de produtos, conheça nossas ofertas e acompanhe seus pedidos.",

  // Indexação
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },

  // URL canônica
  alternates: {
    canonical: "/",
  },

  // Open Graph (WhatsApp, Facebook, LinkedIn)
  openGraph: {
    title: "Desafio Técnico Remopt",
    description:
      "Explore nosso catálogo de produtos e conheça nossas ofertas.",
    siteName: "Remopt",
    locale: "pt_BR",
    type: "website",
  },

  // Twitter / X
  twitter: {
    card: "summary_large_image",
    title: "Desafio Técnico Remopt",
    description:
      "Explore nosso catálogo de produtos e conheça nossas ofertas.",
  },

  // Identidade visual
  applicationName: "Remopt",
  category: "shopping",

  // Idioma
  other: {
    "content-language": "pt-BR",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={fontDefault.variable}>
      <body>
        <AppProviders>
          <SiteHeader />
          {children}
        </AppProviders>
      </body>
    </html>
  );
}
