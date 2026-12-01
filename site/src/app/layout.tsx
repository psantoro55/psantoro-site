import type { Metadata } from "next";
import { Cormorant_Garamond, Lato } from "next/font/google";
import "./globals.css";
import { VoltarTopo } from "@/components/VoltarTopo";

// Lato: fonte de apoio do manual da marca, indicada para uso web.
const lato = Lato({
  variable: "--font-lato",
  subsets: ["latin"],
  weight: ["100", "300", "400", "700"],
});

// Cormorant Garamond: serifa clássica e fina, só nos títulos e frases de destaque.
const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "PSantoro Joias",
  description: "Joias autorais de Paulo Santoro em ouro 18k, ouro 14k e prata 925.",
  // Protótipo: não deixar o Google indexar. Remover no lançamento (Fase 7).
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${lato.variable} ${cormorant.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        {children}
        <VoltarTopo />
      </body>
    </html>
  );
}
