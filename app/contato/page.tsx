import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Contato · Leque de Vagas" };

export default function Contato() {
  return (
    <section className="pagina pagina-estreita">
      <p className="secao">Contato</p>
      <h1>Vamos conversar?</h1>
      <div className="descricao">
        <p>
          Tem uma dúvida sobre uma vaga, quer publicar uma oportunidade ou
          precisa de ajuda com a sua conta? Fale com a equipe do Leque de
          Vagas — respondemos assim que pudermos.
        </p>
        <p>
          Email:{" "}
          <a href="mailto:contato@lequedevagas.com.br">contato@lequedevagas.com.br</a>
        </p>
      </div>
      <div className="botoes">
        <a className="botao botao-primario" href="mailto:contato@lequedevagas.com.br">
          Enviar mensagem <span aria-hidden="true">↗</span>
        </a>
        <Link className="botao botao-secundario" href="/vagas">
          Ver vagas abertas
        </Link>
      </div>
    </section>
  );
}
