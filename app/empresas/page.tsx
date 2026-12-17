import type { Metadata } from "next";
import Link from "next/link";
import Leque from "@/components/Leque";
import { listarEmpresas, listarVagas } from "@/lib/api";

export const metadata: Metadata = {
  title: "Empresas · Leque de Vagas",
  description:
    "As empresas que publicam vagas para quem está migrando para tecnologia.",
};

export default async function Empresas() {
  /* As duas buscas não dependem uma da outra: pedir em paralelo custa o tempo
     da mais lenta, e não a soma das duas. */
  const [empresas, vagas] = await Promise.all([listarEmpresas(), listarVagas()]);

  return (
    <section>
      <header className="cabecalho-pagina entrar">
        <Leque className="leque-decor" />
        <p className="pagina-numero">02 / Quem contrata</p>
        <h1>Empresas que abrem portas.</h1>
        <p className="descricao-pagina">
          Conheça as organizações que publicam aqui e veja quantas
          oportunidades cada uma mantém abertas neste momento.
        </p>
      </header>

      <div className="empresas-grid">
        {empresas.map((empresa) => {
          /* A contagem é conta, feita no servidor, e não um campo do JSON:
             número guardado desencontra do array na primeira vaga nova. */
          const quantas = vagas.filter(
            (vaga) => vaga.empresaSlug === empresa.slug,
          ).length;

          return (
            <Link
              key={empresa.slug}
              href={`/empresas/${empresa.slug}`}
              className="cartao-empresa"
            >
              <span className="marca-empresa" aria-hidden="true">
                {empresa.nome.charAt(0)}
              </span>
              <span>
                <h2>{empresa.nome}</h2>
                <p>
                  {quantas === 1 ? "1 vaga aberta" : `${quantas} vagas abertas`}
                </p>
              </span>
              <span className="seta" aria-hidden="true">
                ↗
              </span>
            </Link>
          );
        })}
      </div>

      <p className="painel-linha" style={{ marginTop: 28 }}>
        É empresa e quer publicar?{" "}
        <Link href="/vagas/nova">Abra uma vaga</Link> ou{" "}
        <Link href="/contato">fale com o time</Link>.
      </p>
    </section>
  );
}
