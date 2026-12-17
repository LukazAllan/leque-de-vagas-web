import Link from "next/link";

export default function VagaIdNotFound() {
  return (
    <div className="aviso">
      <h2>Vaga não encontrada</h2>
      <p>Ela pode ter sido preenchida ou removida.</p>
      <Link className="botao botao-primario" href="/vagas">
        Ver todas as vagas
      </Link>
    </div>
  );
}
