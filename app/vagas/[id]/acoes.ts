"use server"; // PRIMEIRA linha do arquivo. Antes de qualquer import.

import { revalidatePath } from "next/cache";
import { buscarVaga, guardarCandidatura } from "@/lib/api";
import { EsquemaDaCandidatura } from "@/lib/esquemas";
import { porCampo, valoresDe } from "@/lib/formulario";
import type { Estado } from "@/lib/tipos";
import { podeCandidatar } from "@/lib/permissoes";
import { usuarioAtual } from "@/lib/sessao";

export async function enviarCandidatura(
  estadoAnterior: Estado,
  dados: FormData,
): Promise<Estado> {
    
  const habilidades = dados.getAll("habilidades").map(String);
  const valores = { habilidades: habilidades.join(",") };
    /* 0. QUEM ESTÁ CHAMANDO? (aula 07) A página da vaga é estática (●): ela
        não sabe quem está olhando. Quem sabe é a AÇÃO, que roda com o
        cookie de quem mandou. */
  const quem = await usuarioAtual();
  if (!podeCandidatar(quem)) {
    return { ok: false, erros: {}, valores, mensagem: "Entre como candidata para se candidatar." };
  }

  const analise = EsquemaDaCandidatura.safeParse({ vagaId: dados.get("vagaId"), habilidades });

  if (!analise.success) {
    return { ok: false, erros: porCampo(analise.error), valores };
  }

  const vaga = await buscarVaga(analise.data.vagaId);
  if (!vaga) {
    return { ok: false, erros: {}, valores, mensagem: "Essa vaga não existe mais." };
  }

  await guardarCandidatura(
    {
      ...analise.data,
      nome: quem.nome,
      email: quem.email,
      id: crypto.randomUUID(),
      enviadaEm: new Date().toISOString(),
    },
    quem.id,
  );
    // 4. AVISE O CACHE: a página da vaga mostra quantas candidaturas ela tem.
  revalidatePath(`/vagas/${vaga.id}`);

  return { ok: true, erros: {}, valores: {}, mensagem: "Candidatura enviada!" };
}
