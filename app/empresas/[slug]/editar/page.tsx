import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { buscarEmpresa } from "@/lib/api";
import { podeEditarEmpresa } from "@/lib/permissoes";
import { usuarioAtual } from "@/lib/sessao";
import FormularioDaEmpresa from "./formulario";

type Props = { params: Promise<{ slug: string }> };

export const metadata: Metadata = { title: "Editar perfil · Leque de Vagas" };

/**
 * Hoje qualquer pessoa que chegar aqui edita qualquer empresa. Saber QUEM
 * está editando é a aula 07 — com sessão, conferida dentro da ação.
 */
export default async function EditarEmpresa({ params }: Props) {
  const { slug } = await params;
  const [empresa, quem] = await Promise.all([
    buscarEmpresa(slug), usuarioAtual()
  ]);

  if (!empresa) notFound();
  if (!podeEditarEmpresa(quem, empresa.slug)) {
    return (
      <section>
        <h1>Editar {empresa.nome}</h1>
        <p>Só quem fala pela {empresa.nome} edita este perfil.</p>
        <p className="voltar">
          <Link href={`/empresas/${empresa.slug}`}>← voltar para a empresa</Link>
        </p>
      </section>
    );
  }

  return (
    <section>
      <h1>Editar {empresa.nome}</h1>
      <FormularioDaEmpresa empresa={empresa} />
      <p>
        <Link href={`/empresas/${empresa.slug}`}>Ver o perfil público</Link>
        {" · "}
        <Link href="/painel">Voltar para a sua área</Link>
      </p>
    </section>
  );
}
