import type { Metadata } from "next";
import Link from "next/link";
import FormularioDeVaga from "./formulario";
import { buscarEmpresa } from "@/lib/api";
import { podePublicar } from "@/lib/permissoes";
import { usuarioAtual } from "@/lib/sessao";

export const metadata: Metadata = {
  title: "Publicar vaga · Leque de Vagas",
};

export default async function PublicarVaga() {
  const quem = await usuarioAtual();

  if (!podePublicar(quem)) {
    return (
      <section>
        <h1>Publicar uma vaga</h1>
        <p>Só quem publica por uma empresa pode abrir vaga aqui.</p>
        <p className="voltar">
          <Link href="/vagas">← todas as vagas</Link>
        </p>
      </section>
    );
  }

  const empresa = await buscarEmpresa(quem.empresaSlug);

  return (
    <section>
      <h1>Publicar uma vaga</h1>
      <p className="numeros">
        Publicando pela <strong>{empresa?.nome ?? quem.empresaSlug}</strong>.
      </p>
      <FormularioDeVaga />
    </section>
  );
}
