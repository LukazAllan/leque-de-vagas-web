"use server"; // PRIMEIRA linha do arquivo. Antes de qualquer import.

import { revalidatePath } from "next/cache";
import { buscarEmpresa, guardarEmpresa } from "@/lib/api";
import { EsquemaDaEmpresa } from "@/lib/esquemas";
import { porCampo, valoresDe } from "@/lib/formulario";
import { podeEditarEmpresa } from "@/lib/permissoes";
import { usuarioAtual } from "@/lib/sessao";
import type { Estado } from "@/lib/tipos";


export async function salvarEmpresa(
  slug: string,
  estadoAnterior: Estado,
  dados: FormData,
): Promise<Estado> {
  const valores = valoresDe(dados);

  const quem = await usuarioAtual();
  if (!podeEditarEmpresa(quem, slug)) {
    return {
      ok: false,
      erros: {},
      valores,
      mensagem: "Só quem fala por esta empresa pode editar o perfil.",
    };
  }

  const analise = EsquemaDaEmpresa.safeParse(Object.fromEntries(dados));
  if (!analise.success) {
    return { ok: false, erros: porCampo(analise.error), valores };
  }

  const atual = await buscarEmpresa(slug);
  if (!atual) {
    // Falha que não é de campo nenhum: vai na `mensagem`, não em `erros`.
    return { ok: false, erros: {}, valores, mensagem: "Empresa não encontrada." };
  }

  // O slug é o de sempre; o resto, o que passou pelo esquema.
  guardarEmpresa({ ...atual, ...analise.data, slug });

  /* DUAS rotas mostram este dado. Revalidar só a página da empresa deixaria
     a listagem /empresas com o nome velho — o tipo de bug que ninguém vê
     testando só a tela em que estava trabalhando. */
  revalidatePath(`/empresas/${slug}`);
  revalidatePath("/empresas");
  // E esta tela também: quem voltar a ela depois tem de ver o que salvou.
  revalidatePath(`/empresas/${slug}/editar`);

  /* SEM redirect: a pessoa continua editando. redirect é para quando ela
     terminou; estado de sucesso é para quando ela continua onde está. */
  return { ok: true, erros: {}, valores, mensagem: "Perfil atualizado." };
}
