import Link from "next/link";
import type { Empresa } from "@/lib/tipos";

export default function CardDeEmpresa({ empresa }: { empresa: Empresa }) {
  return (
    <li className="cartao">
      <Link href={`/empresas/${empresa.slug}`} className="cartao-link">
        <span className="marca-empresa" aria-hidden="true">
          {empresa.nome.charAt(0)}
        </span>
        <span className="cartao-titulo">{empresa.nome}</span>
        <span className="cartao-descricao">{empresa.sobre}</span>
      </Link>
    </li>
  );
}
