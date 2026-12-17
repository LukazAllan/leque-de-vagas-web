import { listarVagas } from "@/lib/api";
import Link from "next/link";

export default async function ListaDeVagas() {
  const vagas = await listarVagas();
  return (
    <ul className="lista">
      {vagas.map((vaga) => (
        <li key={vaga.id} className="cartao">
          <Link href={`/vagas/${vaga.id}`} className="cartao-link">
            <span className="cartao-titulo">{vaga.titulo}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
