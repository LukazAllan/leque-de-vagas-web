import Link from "next/link";
import type { Vaga } from "@/lib/tipos";

/**
 * Sem estado e SEM "use client": ele só desenha o que recebe.
 *
 * Aula 07, frente 4: o botão Arquivar SAIU daqui. Este cartão aparece no
 * mural, e o mural é igual para todo mundo — é por isso que ele pode ser
 * pré-gerado (○). Um botão que só o dono pode usar mora no /painel.
 */
export default function CardDeVaga({ vaga }: { vaga: Vaga }) {
  return (
    <li className="cartao">
      <Link href={`/vagas/${vaga.id}`} className="cartao-link">
        <span className="cartao-titulo">{vaga.titulo}</span>
        <span className="cartao-descricao">
          {vaga.empresa} · {vaga.area} · {vaga.senioridade} · {vaga.local}
        </span>
      </Link>
      {vaga.aceitaIniciante && <span className="selo">aceita iniciante</span>}
    </li>
  );
}
