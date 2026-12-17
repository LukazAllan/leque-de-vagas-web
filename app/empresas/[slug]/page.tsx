import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import AbasDaEmpresa from "@/components/AbasDaEmpresa";
import { buscarEmpresa, listarEmpresas, listarVagas } from "@/lib/api";

type Props = PageProps<"/empresas/[slug]">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const empresa = await buscarEmpresa(slug);
  if (!empresa) return { title: "Empresa não encontrada · Leque de Vagas" };

  return {
    title: `${empresa.nome} · Leque de Vagas`,
    description: empresa.sobre.slice(0, 150),
  };
}

export async function generateStaticParams() {
  const empresas = await listarEmpresas();
  return empresas.map((empresa) => ({ slug: empresa.slug }));
}

export default async function PaginaDaEmpresa({ params }: Props) {
  const { slug } = await params;

  /* As duas buscas não dependem uma da outra, então podem acontecer AO MESMO
     TEMPO. Dois `await` em linhas separadas seriam uma espera atrás da outra
     — o dobro do tempo, de graça. */
  const [empresa, vagas] = await Promise.all([
    buscarEmpresa(slug),
    listarVagas(),
  ]);

  if (!empresa) notFound();

  /* O filtro acontece no SERVIDOR. O componente de cliente recebe só o que
     vai mostrar — mandar as doze vagas para o navegador filtrar três é pagar
     banda por dado que ninguém vai ver. */
  const vagasDaEmpresa = vagas.filter(
    (vaga) => vaga.empresaSlug === empresa.slug,
  );

  return (
    <section className="entrar">
      <header className="empresa-cabecalho">
        <span className="marca-empresa" aria-hidden="true">
          {empresa.nome.charAt(0)}
        </span>
        <div>
          <p className="pagina-numero">Perfil da empresa</p>
          <h1>{empresa.nome}</h1>
          <a href={empresa.site} target="_blank" rel="noreferrer">
            {empresa.site.replace(/^https?:\/\//, "")} ↗
          </a>
        </div>
      </header>

      <div className="painel-branco">
        <AbasDaEmpresa sobre={empresa.sobre} vagas={vagasDaEmpresa} />
      </div>

      <p className="painel-linha" style={{ marginTop: 26 }}>
        <Link href="/empresas">← todas as empresas</Link>
        {" · "}
        <Link href="/vagas">ver vagas abertas</Link>
      </p>
    </section>
  );
}
