"use client"; // useActionState é hook: exige cliente

import { useActionState } from "react";
import { criarVaga } from "./acoes";
import BotaoDeEnviar from "@/components/BotaoDeEnviar";
import Campo from "@/components/ui/Campo";
import AreaDeTexto from "@/components/ui/AreaDeTexto";
import { ESTADO_INICIAL } from "@/lib/tipos";

export default function FormularioDeVaga() {
  const [estado, acaoDoForm] = useActionState(criarVaga, ESTADO_INICIAL);
  const { valores, erros } = estado;

  return (
    <form action={acaoDoForm} className="formulario" noValidate>
      <Campo
        rotulo="Título"
        name="titulo"
        defaultValue={valores.titulo}
        erro={erros.titulo}
      />
      <Campo
        rotulo="Área"
        name="area"
        defaultValue={valores.area}
        erro={erros.area}
      />
      <Campo
        rotulo="Senioridade"
        name="senioridade"
        defaultValue={valores.senioridade}
        erro={erros.senioridade}
      />
      <Campo
        rotulo="Local"
        name="local"
        defaultValue={valores.local}
        erro={erros.local}
      />
      <AreaDeTexto
        rotulo="Descrição"
        name="descricao"
        rows={6}
        defaultValue={valores.descricao}
        erro={erros.descricao}
      />

      <label className="caixa">
        <input
          type="checkbox"
          name="aceitaIniciante"
          defaultChecked={valores.aceitaIniciante === "on"}
        />
        Aceita quem está começando
      </label>

      <BotaoDeEnviar>Publicar vaga</BotaoDeEnviar>

      {/* A recusa que não é de campo nenhum — "você não pode publicar". */}
      {estado.mensagem && (
        <p role="alert" className="erro">
          {estado.mensagem}
        </p>
      )}
    </form>
  );
}
