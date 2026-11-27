"use server"; // PRIMEIRA linha do arquivo. Antes de qualquer import.

import { buscarVaga, guardarCandidatura } from "@/lib/api";
import { EsquemaDaCandidatura } from "@/lib/esquemas";
import { porCampo, valoresDe } from "@/lib/formulario";
import type { Estado } from "@/lib/tipos";

export async function enviarCandidatura(
  estadoAnterior: Estado,
  dados: FormData,
): Promise<Estado> {
    
  const habilidades = dados.getAll("habilidades").map(String);
  const valores = { ...valoresDe(dados), habilidades: habilidades.join(",") };

  const analise = EsquemaDaCandidatura.safeParse({
    vagaId: dados.get("vagaId"),
    nome: dados.get("nome"),
    email: dados.get("email"),
    habilidades,
  });
  if (!analise.success) {
    return { ok: false, erros: porCampo(analise.error), valores };
  }

  const vaga = await buscarVaga(analise.data.vagaId);
  if (!vaga) {
    return { ok: false, erros: {}, valores, mensagem: "Essa vaga não existe mais." };
  }

  guardarCandidatura({
    ...analise.data,
    id: crypto.randomUUID(),
    enviadaEm: new Date().toISOString(),
  });

  return { ok: true, erros: {}, valores: {}, mensagem: "Candidatura enviada!" };
}
