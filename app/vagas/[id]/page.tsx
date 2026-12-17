import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import BotaoCopiarLink from "@/components/BotaoCopiarLink";
import DescricaoDaVaga from "@/components/DescricaoDaVaga";
import FormularioDeCandidatura from "@/components/FormularioDeCandidatura";
import Leque from "@/components/Leque";
import {
  buscarVaga,
  buscarVagaNoBanco,
  listarVagas,
} from "@/lib/api";

type Props = PageProps<"/vagas/[id]">;

export async function generateStaticParams() {
  const vagas = await listarVagas();
  return vagas.map((vaga) => ({ id: String(vaga.id) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const vaga = await buscarVaga(id);

  if (!vaga) return { title: "Vaga não encontrada · Leque de Vagas" };

  return {
    title: `${vaga.titulo} · ${vaga.empresa}`,
    description: vaga.descricao.slice(0, 150),
  };
}

export default async function PaginaDaVaga({ params }: Props) {
  const { id } = await params;
  const [vaga, noBanco] = await Promise.all([
    buscarVaga(id),
    buscarVagaNoBanco(id),
  ]);
  if (!vaga) notFound();

  const metadados = [
    vaga.empresa,
    vaga.area,
    vaga.senioridade,
    vaga.local,
  ];

  return (
    <article className="vaga-layout entrar">
      <div className="vaga">
        <nav className="migalhas" aria-label="Localização na página">
          <Link href="/vagas">Vagas</Link>
          <span aria-hidden="true">/</span>
          <Link href={`/empresas/${vaga.empresaSlug}`}>{vaga.empresa}</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{vaga.area}</span>
        </nav>

        <h1>{vaga.titulo}</h1>

        {vaga.aceitaIniciante && (
          <p className="selo">✳ Aceita quem está começando</p>
        )}

        <ul className="meta-lista" aria-label="Detalhes da vaga">
          {metadados.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <div className="vaga-corpo">
          <h2 className="sr-only">Descrição da vaga</h2>
          <div className="descricao">
            <DescricaoDaVaga texto={vaga.descricao} />
          </div>
        </div>

        <section className="vaga-secao">
          <h2>Candidatar-se</h2>
          {noBanco ? (
            <>
              <p className="numeros">
                {noBanco._count.candidaturas === 1
                  ? "1 candidatura pelo site até agora."
                  : `${noBanco._count.candidaturas} candidaturas pelo site até agora.`}{" "}
                Para se candidatar, <Link href="/entrar">entre</Link> com uma
                conta de candidata — ou <Link href="/cadastro">crie a sua</Link>.
              </p>
              <FormularioDeCandidatura vaga={vaga} />
            </>
          ) : (
            <p className="descricao-pagina">
              Esta vaga foi publicada pelo time do Leque de Vagas e ainda não
              recebe candidatura pelo site. Fale com a {vaga.empresa} pelo{" "}
              <Link href={`/empresas/${vaga.empresaSlug}`}>perfil da empresa</Link>.
            </p>
          )}
        </section>

        <p className="voltar">
          <Link href="/vagas">← todas as vagas</Link>
        </p>
      </div>

      <aside className="vaga-aside">
        <Leque className="leque-decor" />
        <p className="pagina-numero">Sobre a oportunidade</p>
        <h2>{vaga.empresa}</h2>
        <p>
          Publicada por uma empresa que busca pessoas para diferentes momentos
          da carreira.
        </p>
        <Link
          className="botao botao-secundario"
          href={`/empresas/${vaga.empresaSlug}`}
        >
          Ver perfil da empresa
        </Link>
        <BotaoCopiarLink titulo={vaga.titulo} />
      </aside>
    </article>
  );
}
