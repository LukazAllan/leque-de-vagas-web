import Rodape from "@/components/Rodape";
import "./globals.css";
import "./estilo.css";
import Cabecalho from "@/components/Cabecalho";
import type { Metadata } from "next";
import { Fraunces, Instrument_Sans } from "next/font/google";

/* Duas vozes: uma serra de exibição com curvas "soft/wonk" para os títulos,
   e uma sans humanista, discreta, para a leitura longa. */
const fonteDisplay = Fraunces({
  subsets: ["latin"],
  axes: ["SOFT", "WONK"],
  variable: "--font-display",
  display: "swap",
});

const fonteCorpo = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-corpo",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Leque de Vagas | Um bom começo para o seu próximo passo",
  description:
    "Encontre oportunidades de trabalho para diferentes momentos da sua carreira, inclusive vagas para quem está começando.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${fonteDisplay.variable} ${fonteCorpo.variable}`}
    >
      <body className="app">
        <Cabecalho />
        {children}
        <Rodape />
      </body>
    </html>
  );
}
