import Link from "next/link";

export default function NotFound() {
  return (
    <section className="pagina pagina-estreita">
      <div className="aviso">
        <h2>Página não encontrada</h2>
        <p>O endereço que você abriu não existe ou foi movido.</p>
        <Link className="botao botao-primario" href="/">
          Voltar ao início
        </Link>
      </div>
    </section>
  );
}
