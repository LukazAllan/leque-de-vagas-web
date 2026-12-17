import type { Metadata } from "next";
import Link from "next/link";
import Leque from "@/components/Leque";
import { buscarEmpresa } from "@/lib/api";
import { podePublicar } from "@/lib/permissoes";
import { usuarioAtual } from "@/lib/sessao";
import FormularioDeVaga from "./formulario";

export const metadata: Metadata = {
  title: "Publicar vaga · Leque de Vagas",
};

export default async function PublicarVaga() {
  const quem = await usuarioAtual();

  if (!podePublicar(quem)) {
    return (
      <section className="restrito entrar">
        <Leque />
        <p className="pagina-numero">Área de empresas</p>
        <h1>Publicar uma vaga</h1>
        <p>
          Só quem publica por uma empresa pode abrir vaga aqui. Entre com a
          conta da sua empresa — ou fale com o time do Leque para receber o
          acesso.
        </p>
        <div className="botoes">
          <Link className="botao botao-primario" href="/entrar">
            Entrar
          </Link>
          <Link className="botao botao-secundario" href="/vagas">
            Ver vagas abertas
          </Link>
        </div>
      </section>
    );
  }

  const empresa = await buscarEmpresa(quem.empresaSlug);

  return (
    <section>
      <header className="cabecalho-pagina entrar">
        <Leque className="leque-decor" />
        <p className="pagina-numero">Nova oportunidade</p>
        <h1>Publicar uma vaga</h1>
        <p className="descricao-pagina">
          Conte o que você procura com clareza. Descrições honestas ajudam
          quem está começando a saber que o lugar é seu também.
        </p>
      </header>

      <p className="painel-linha">
        Publicando pela{" "}
        <strong>{empresa?.nome ?? quem.empresaSlug}</strong> ·{" "}
        <Link href={`/empresas/${quem.empresaSlug}`}>ver perfil público</Link>
      </p>

      <div className="painel-branco">
        <FormularioDeVaga />
      </div>
    </section>
  );
}
