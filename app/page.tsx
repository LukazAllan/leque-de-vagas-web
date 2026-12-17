import Link from "next/link";
import type { CSSProperties } from "react";
import CardDeVaga from "@/components/CardDeVaga";
import Leque from "@/components/Leque";
import { listarVagas } from "@/lib/api";
import { metadata } from "./layout";

export async function generateMetadata() {
  return metadata;
}

const passos = [
  {
    titulo: "Encontre",
    texto:
      "Busque por título ou área e descubra oportunidades que falam a sua língua — sem exigir anos de estrada.",
  },
  {
    titulo: "Escolha",
    texto:
      "Leia o que cada empresa procura, veja se aceita quem está começando e guarde o link da vaga.",
  },
  {
    titulo: "Candidate-se",
    texto:
      "Com uma conta de candidata, envie suas habilidades. A empresa recebe o seu contato direto pelo Leque.",
  },
];

export default async function Home() {
  const vagas = await listarVagas();
  const iniciantes = vagas.filter((vaga) => vaga.aceitaIniciante).length;
  const areas = new Set(vagas.map((vaga) => vaga.area)).size;
  const destaque = vagas.slice(0, 3);

  return (
    <main className="home">
      <section className="hero">
        <div className="hero-copy entrar" style={{ "--ordem": 0 } as CSSProperties}>
          <p className="eyebrow">
            <span className="eyebrow-dot" />
            Um bom começo para o seu próximo passo
          </p>
          <h1>
            Trabalho bom
            <br />
            muda <span className="highlight">tudo.</span>
          </h1>
          <p className="hero-description">
            Um leque de oportunidades para diferentes momentos da carreira —
            com um lugar especial para quem está dando os primeiros passos.
          </p>
          <div className="hero-actions">
            <Link className="button button-primary" href="/vagas">
              Encontrar minha vaga <span aria-hidden="true">↗</span>
            </Link>
            <Link className="button button-text" href="/sobre">
              Conheça o Leque
            </Link>
          </div>
          <div className="hero-note">
            <span className="avatar-stack" aria-hidden="true">
              <span>A</span>
              <span>R</span>
              <span>M</span>
            </span>
            <span>Novas possibilidades, no seu tempo.</span>
          </div>
        </div>

        <div
          className="hero-art entrar"
          style={{ "--ordem": 2 } as CSSProperties}
          aria-label="Ilustração de oportunidades que se abrem como um leque"
        >
          <Leque className="leque-decor" />
          <div className="art-orbit orbit-one" />
          <div className="art-orbit orbit-two" />
          <div className="art-sun" />
          <div className="art-spark spark-one">✳</div>
          <div className="art-spark spark-two">✳</div>
          <div className="art-card">
            <span className="art-card-label">UM BOM COMEÇO</span>
            <div className="art-card-icon">↗</div>
            <p>Seu talento tem espaço para crescer.</p>
            <div className="art-card-line" />
            <div className="art-card-bottom">
              <span>novas oportunidades</span>
              <span className="art-card-arrow" aria-hidden="true">
                →
              </span>
            </div>
          </div>
          <div className="art-caption">
            <span className="caption-dot" />
            Seu próximo capítulo
          </div>
        </div>
      </section>

      <section
        className="stats-strip entrar"
        style={{ "--ordem": 4 } as CSSProperties}
        aria-label="Resumo das vagas"
      >
        <div className="stat">
          <strong>{vagas.length.toString().padStart(2, "0")}</strong>
          <span>oportunidades abertas</span>
        </div>
        <div className="stat-divider" />
        <div className="stat">
          <strong>{iniciantes.toString().padStart(2, "0")}</strong>
          <span>aceitam iniciantes</span>
        </div>
        <div className="stat-divider" />
        <div className="stat">
          <strong>{areas.toString().padStart(2, "0")}</strong>
          <span>áreas para explorar</span>
        </div>
        <p>Oportunidades reais para caminhos diferentes.</p>
      </section>

      <section className="jobs-section" id="como-funciona">
        <div className="section-heading">
          <div>
            <p className="pagina-numero">Como funciona</p>
            <h2>Três passos, sem mistério.</h2>
          </div>
          <p className="section-description">
            A busca de emprego já é difícil o bastante. Aqui, o caminho é curto
            e cada etapa foi pensada para quem está começando.
          </p>
        </div>
        <ul className="etapas ao-rolar">
          {passos.map((passo, i) => (
            <li
              key={passo.titulo}
              className="etapa"
              style={{ "--ordem": i } as CSSProperties}
            >
              <span className="etapa-numero">0{i + 1} / 03</span>
              <h3>{passo.titulo}</h3>
              <p>{passo.texto}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="jobs-section vitrine" id="destaques">
        <div className="section-heading">
          <div>
            <p className="pagina-numero">Abertas agora</p>
            <h2>Um leque de possibilidades.</h2>
          </div>
          <Link className="open-label" href="/vagas">
            ver todas as {vagas.length} vagas <span aria-hidden="true">↗</span>
          </Link>
        </div>
        {destaque.length > 0 && (
          <ul className="lista">
            {destaque.map((vaga) => (
              <CardDeVaga key={vaga.id} vaga={vaga} />
            ))}
          </ul>
        )}
        <p className="fechar-vitrine">
          <Link className="button button-text" href="/empresas">
            Conheça as empresas que publicam aqui <span aria-hidden="true">→</span>
          </Link>
        </p>
      </section>

      <section className="closing-banner ao-rolar">
        <Leque className="leque-decor" />
        <div className="closing-mark" aria-hidden="true">✳</div>
        <div>
          <p className="eyebrow">CADA CAMINHO É ÚNICO</p>
          <h2>Seu próximo passo pode ser hoje.</h2>
        </div>
        <Link className="button button-light" href="/vagas">
          Ver oportunidades <span aria-hidden="true">↗</span>
        </Link>
      </section>
    </main>
  );
}
