import type { Metadata } from "next";
import { Suspense } from "react";
import Leque from "@/components/Leque";
import MuralDeEsqueleto from "@/components/MuralDeEsqueleto";
import MuralDeVagas from "@/components/MuralDeVagas";
import { listarVagas } from "@/lib/api";

export const metadata: Metadata = {
  title: "Vagas · Leque de Vagas",
  description:
    "Busque oportunidades por título, empresa ou área — incluindo vagas para quem está começando.",
};

export default async function Vagas() {
  const vagas = await listarVagas();

  return (
    <section>
      <header className="cabecalho-pagina entrar">
        <Leque className="leque-decor" />
        <p className="pagina-numero">01 / Oportunidades</p>
        <h1>Encontre sua próxima oportunidade.</h1>
        <p className="descricao-pagina">
          Todas as vagas abertas, num só lugar. Use a busca e os filtros para
          encontrar o que combina com o seu momento — sem exigir experiência
          que ninguém tem no primeiro emprego.
        </p>
      </header>

      <Suspense fallback={<MuralDeEsqueleto />}>
        <MuralDeVagas vagas={vagas} />
      </Suspense>
    </section>
  );
}
