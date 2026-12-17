import type { Metadata } from "next";
import Link from "next/link";
import Leque from "@/components/Leque";

export const metadata: Metadata = { title: "Contato · Leque de Vagas" };

const caminhos = [
  { href: "/vagas", titulo: "Vagas", texto: "Encontre sua próxima oportunidade" },
  { href: "/empresas", titulo: "Empresas", texto: "Conheça quem está contratando" },
  { href: "/sobre", titulo: "Criadores", texto: "Quem construiu o Leque" },
];

export default function Contato() {
  return (
    <main className="pagina pagina-estreita">
      <header className="cabecalho-pagina entrar">
        <Leque className="leque-decor" />
        <p className="pagina-numero">04 / Contato</p>
        <h1>Vamos conversar?</h1>
        <p className="descricao-pagina">
          Uma dúvida sobre uma vaga, uma oportunidade para publicar ou um
          problema com a sua conta: a gente lê e responde assim que puder.
        </p>
      </header>

      <dl className="contato-cartao entrar">
        <div>
          <dt>Escreva para o time</dt>
          <dd>
            <a href="mailto:contato@lequedevagas.com.br">
              contato@lequedevagas.com.br
            </a>
          </dd>
        </div>
        <a
          className="botao botao-primario"
          href="mailto:contato@lequedevagas.com.br"
        >
          Enviar mensagem <span aria-hidden="true">↗</span>
        </a>
      </dl>

      <h2 className="entrar">Enquanto isso, explore</h2>
      <ul className="caminhos ao-rolar">
        {caminhos.map((caminho) => (
          <li key={caminho.href}>
            <Link href={caminho.href}>
              {caminho.titulo} <span aria-hidden="true">↗</span>
              <small>{caminho.texto}</small>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
