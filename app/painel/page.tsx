import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import BotaoDeEnviar from "@/components/BotaoDeEnviar";
import { arquivar } from "@/app/vagas/acoes";
import {
  buscarEmpresa,
  listarCandidaturasDe,
  listarVagasDoAutor,
} from "@/lib/api";
import { usuarioAtual, type Quem } from "@/lib/sessao";
import { sair } from "./acoes";

export const metadata: Metadata = { title: "Minha área · Leque de Vagas" };

/**
 * A página que é de uma pessoa só — a única do site que lê a sessão para
 * DESENHAR. Ela é ƒ, e isso não custa nada às outras.
 */
export default async function Painel() {
  const quem = await usuarioAtual();

  /* O proxy já mandou para /entrar quem não tem crachá. Isto cobre o outro
     caso: crachá válido de alguém que não existe mais no banco. */
  if (!quem) redirect("/entrar");

  const papel = quem.papel === "empresa" ? "Empresa" : "Candidata";

  return (
    <section className="painel">
      <header className="painel-cabecalho entrar">
        <div>
          <p className="pagina-numero">Sua área</p>
          <h1>Olá, {quem.nome.split(" ")[0]}.</h1>
          <p className="descricao-pagina">
            {quem.papel === "empresa"
              ? "Suas vagas publicadas e as candidaturas recebidas, num só lugar."
              : "Acompanhe as vagas que você escolheu e siga em frente."}
          </p>
        </div>
        <span className="painel-rotulo">✳ {papel}</span>
      </header>

      {quem.papel === "empresa" ? (
        <PainelDaEmpresa quem={quem} />
      ) : (
        <PainelDaCandidata quem={quem} />
      )}

      <form action={sair} className="sair-form">
        <BotaoDeEnviar enviando="Saindo…">Sair da conta</BotaoDeEnviar>
      </form>
    </section>
  );
}

/* Frente 2 · o painel de quem publica: as vagas DELA, e não o mural inteiro. */
async function PainelDaEmpresa({ quem }: { quem: Quem }) {
  const [empresa, vagas] = await Promise.all([
    quem.empresaSlug ? buscarEmpresa(quem.empresaSlug) : undefined,
    listarVagasDoAutor(quem.id),
  ]);

  return (
    <>
      <p className="painel-linha">
        Você publica pela {empresa?.nome ?? quem.empresaSlug} ·{" "}
        <Link href={`/empresas/${quem.empresaSlug}/editar`}>
          editar o perfil
        </Link>{" "}
        · <Link href="/vagas/nova">publicar uma vaga</Link>
      </p>

      <h2>Suas vagas</h2>
      {vagas.length === 0 ? (
        <div className="restrito">
          <p>
            Nenhuma vaga publicada por você ainda.{" "}
            <Link href="/vagas/nova">Publique a primeira</Link>.
          </p>
        </div>
      ) : (
        <ul className="lista">
          {vagas.map(
            (vaga: {
              id: string;
              titulo: string;
              _count: { candidaturas: number };
            }) => (
              <li key={vaga.id} className="cartao">
                <Link href={`/vagas/${vaga.id}`} className="cartao-link">
                  <span className="cartao-titulo">{vaga.titulo}</span>
                  <span className="cartao-descricao">
                    {vaga._count.candidaturas === 1
                      ? "1 candidatura"
                      : `${vaga._count.candidaturas} candidaturas`}
                  </span>
                </Link>

                {/* O botão mora AQUI, e não no mural: o mural é igual para
                    todo mundo, e arquivar é de uma pessoa só. */}
                <div className="cartao-acoes">
                  <form action={arquivar} className="painel-acoes">
                    <input type="hidden" name="id" value={vaga.id} />
                    <BotaoDeEnviar enviando="Arquivando…">
                      Arquivar
                    </BotaoDeEnviar>
                  </form>
                </div>
              </li>
            ),
          )}
        </ul>
      )}
    </>
  );
}

/* Frente 3 · o painel de quem se candidata: as candidaturas DELA. */
async function PainelDaCandidata({ quem }: { quem: Quem }) {
  const candidaturas = await listarCandidaturasDe(quem.id);

  return (
    <>
      <h2>Suas candidaturas</h2>
      {candidaturas.length === 0 ? (
        <div className="restrito">
          <p>
            Nenhuma ainda — e tudo bem. <Link href="/vagas">Ver as vagas</Link>{" "}
            e escolha a que faz sentido para você.
          </p>
        </div>
      ) : (
        <ul className="lista">
          {candidaturas.map(
            (c: {
              id: string;
              vaga: { id: string; titulo: string; empresa: string };
              criadaEm: Date;
            }) => (
              <li key={c.id} className="cartao">
                <Link href={`/vagas/${c.vaga.id}`} className="cartao-link">
                  <span className="cartao-titulo">{c.vaga.titulo}</span>
                  <span className="cartao-descricao">
                    {c.vaga.empresa} · enviada em{" "}
                    {c.criadaEm.toLocaleDateString("pt-BR")}
                  </span>
                </Link>
              </li>
            ),
          )}
        </ul>
      )}
    </>
  );
}
