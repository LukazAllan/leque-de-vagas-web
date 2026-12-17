import Link from "next/link";

export default function EmpresaNotFound() {
  return (
    <div className="aviso">
      <h2>Empresa não encontrada</h2>
      <p>Não encontramos a empresa para o slug referido.</p>
      <Link href="/empresas" className="botao botao-secundario">
        Ver todas as empresas
      </Link>
    </div>
  );
}
