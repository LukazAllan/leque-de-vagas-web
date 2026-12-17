import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties } from "react";
import Leque from "@/components/Leque";

export const metadata: Metadata = {
  title: "Sobre os criadores · Leque de Vagas",
  description:
    "Conheça Allan Lucas, Felipe Duarte e Arthur Lobo, as pessoas que criaram o Leque de Vagas.",
};

const criadores = [
  {
    nome: "Allan Lucas",
    iniciais: "AL",
    papel: "A ideia",
    classe: "criador--alan",
    texto:
      "Deu o primeiro contorno ao Leque: a convicção de que um site de vagas pode ser acolhedor antes de ser eficiente. Cuidou para que cada anúncio deixe espaço para quem está chegando agora.",
    frase: "Toda vaga é alguém esperando uma chance de mostrar o que sabe.",
  },
  {
    nome: "Felipe Duarte",
    iniciais: "FD",
    papel: "O caminho",
    classe: "criador--felipe",
    texto:
      "Pensou a travessia — da busca ao clique final. Filtros simples, formulários que devolvem o que você digitou e uma estrutura que respeita o tempo de quem procura.",
    frase: "Menos fricção no meio do caminho, mais gente chegando onde quer.",
  },
  {
    nome: "Arthur Lobo",
    iniciais: "AR",
    papel: "O encontro",
    classe: "criador--arthur",
    texto:
      "Cuidou da ligação entre candidatas e empresas: o que aparece, o que fica guardado e como cada candidatura encontra o seu destino sem se perder pelo caminho.",
    frase: "Atrás de cada cadastro existe alguém torcendo por uma resposta.",
  },
];

export default function Sobre() {
  return (
    <main className="pagina">
      <section
        className="criadores-hero entrar"
        style={{ "--ordem": 0 } as CSSProperties}
      >
        <Leque className="leque-decor" />
        <p className="eyebrow">✳ As pessoas por trás do Leque</p>
        <h1>Quem abriu o Leque.</h1>
        <p>
          Três pessoas, uma ideia simples: organizar oportunidades para que
          ninguém precise pedir licença para começar. Allan Lucas, Felipe
          Duarte e Arthur Lobo construíram este lugar para quem está dando o
          primeiro passo — e para quem está recomeçando.
        </p>
      </section>

      <header className="cabecalho-pagina entrar ao-rolar">
        <p className="pagina-numero">03 / As criadoras</p>
        <h1>Um por um, sem assinatura em branco.</h1>
        <p className="descricao-pagina">
          Cada uma deixou uma marca diferente no projeto. Juntas, transformaram
          uma lista de vagas num lugar com intenção.
        </p>
      </header>

      <ul className="criadores-grid">
        {criadores.map((criador, i) => (
          <li
            key={criador.nome}
            className={`criador ${criador.classe} ao-rolar`}
            style={{ "--ordem": i } as CSSProperties}
          >
            <span className="criador-numero">0{i + 1} / 03</span>
            <span className="criador-monograma" aria-hidden="true">
              {criador.iniciais}
            </span>
            <h2>{criador.nome}</h2>
            <span className="criador-papel">{criador.papel}</span>
            <p>{criador.texto}</p>
            <blockquote>“{criador.frase}”</blockquote>
          </li>
        ))}
      </ul>

      <section className="manifesto ao-rolar">
        <div className="papel">
          <p className="pagina-numero">O projeto</p>
          <p>
            O Leque de Vagas reúne oportunidades para diferentes momentos da
            carreira, com atenção especial a quem está começando na tecnologia.
            Aqui você encontra vagas, conhece as empresas que publicam e
            acompanha suas candidaturas em um só lugar.
          </p>
          <p>
            Quer publicar uma oportunidade?{" "}
            <Link href="/vagas/nova">Saiba como publicar uma vaga</Link> ou{" "}
            <Link href="/contato">fale com a equipe</Link>.
          </p>
        </div>
        <blockquote>
          Um leque não aponta para um único caminho. Ele abre vários de uma vez.
        </blockquote>
      </section>

      <p className="painel-linha" style={{ marginTop: 34 }}>
        <Link href="/vagas">Explorar as vagas</Link> ·{" "}
        <Link href="/empresas">Conhecer as empresas</Link>
      </p>
    </main>
  );
}
