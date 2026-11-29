"use client"; // useActionState é hook: exige cliente

import { useActionState } from "react"; // REACT (era react-dom antes do 19)
import { criarVaga } from "./acoes";
import BotaoDeEnviar from "@/components/BotaoDeEnviar";
import { ESTADO_INICIAL } from "@/lib/tipos";

export default function FormularioDeVaga() {

  const [estado, acaoDoForm] = useActionState(criarVaga, ESTADO_INICIAL);
  const { valores, erros } = estado;

  return (
    <form action={acaoDoForm} className="formulario" noValidate>
      <label>
        Título
        <input name="titulo" defaultValue={valores.titulo} />
      </label>
      {erros.titulo && <p className="erro">{erros.titulo}</p>}

      <label>
        Área
        <input name="area" defaultValue={valores.area} />
      </label>
      {erros.area && <p className="erro">{erros.area}</p>}

      <label>
        Senioridade
        <input name="senioridade" defaultValue={valores.senioridade} />
      </label>
      {erros.senioridade && <p className="erro">{erros.senioridade}</p>}

      <label>
        Local
        <input name="local" defaultValue={valores.local} />
      </label>
      {erros.local && <p className="erro">{erros.local}</p>}

      <label>
        Descrição
        <textarea name="descricao" rows={6} defaultValue={valores.descricao} />
      </label>
      {erros.descricao && <p className="erro">{erros.descricao}</p>}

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
