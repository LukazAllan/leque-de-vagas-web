import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Sobre · Leque de Vagas" };

export default function Sobre() {
  return (
    <article className="texto-legal">
      <p className="secao">Sobre o projeto</p>
      <h1>Um bom começo para o seu próximo passo</h1>
      <p>
        O Leque de Vagas reúne oportunidades para diferentes momentos da
        carreira, com atenção especial a quem está começando na tecnologia.
        Aqui você encontra vagas, conhece as empresas que publicam e acompanha
        suas candidaturas em um só lugar.
      </p>
      <h2>Quem faz o Leque</h2>
      <ul id="integrantes">
        <li>Allan Lucas</li>
        <li>Arthur Lobo</li>
        <li>Felipe Duarte</li>
      </ul>
      <p>
        Quer publicar uma oportunidade?{" "}
        <Link href="/vagas/nova">Saiba como publicar uma vaga</Link>.
      </p>
    </article>
  );
}
