import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { buscarEmpresa } from "@/lib/api";
import { podeEditarEmpresa } from "@/lib/permissoes";
import { usuarioAtual } from "@/lib/sessao";
import FormularioDaEmpresa from "./formulario";

type Props = PageProps<"/empresas/[slug]/editar">;

export const metadata: Metadata = { title: "Editar perfil · Leque de Vagas" };

export default async function EditarEmpresa({ params }: Props) {
  const { slug } = await params;
  const [empresa, quem] = await Promise.all([
    buscarEmpresa(slug),
    usuarioAtual(),
  ]);

  if (!empresa) notFound();

  if (!podeEditarEmpresa(quem, empresa.slug)) {
    return (
      <section className="restrito entrar">
        <h1>Editar {empresa.nome}</h1>
        <p>
          Só quem fala pela {empresa.nome} edita este perfil. Entre com a conta
          da empresa para continuar.
        </p>
        <div className="botoes">
          <Link className="botao botao-primario" href="/entrar">
            Entrar
          </Link>
          <Link
            className="botao botao-secundario"
            href={`/empresas/${empresa.slug}`}
          >
            Voltar para a empresa
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="entrar">
      <header className="cabecalho-pagina">
        <p className="pagina-numero">Perfil da empresa</p>
        <h1>Editar {empresa.nome}</h1>
        <p className="descricao-pagina">
          O que você mudar aqui aparece no perfil público e nas vagas da
          empresa.
        </p>
      </header>

      <FormularioDaEmpresa empresa={empresa} />

      <p className="painel-linha" style={{ marginTop: 24 }}>
        <Link href={`/empresas/${empresa.slug}`}>Ver o perfil público</Link>
        {" · "}
        <Link href="/painel">Voltar para a sua área</Link>
      </p>
    </section>
  );
}
