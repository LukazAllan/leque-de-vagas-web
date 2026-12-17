import type { Metadata } from "next";
import Link from "next/link";
import Leque from "@/components/Leque";
import FormularioDeEntrada from "./formulario";

export const metadata: Metadata = { title: "Entrar · Leque de Vagas" };

/* Igual para todo mundo, então continua ○: quem lê o cookie é a ação. */
export default function Entrar() {
  return (
    <main className="auth-layout">
      <div className="auth-form entrar">
        <p className="pagina-numero">Bem-vinda de volta</p>
        <h1>Entrar</h1>
        <p>
          Sua conta guarda as candidaturas enviadas — ou as vagas que você
          publica pela sua empresa.
        </p>
        <FormularioDeEntrada />
        <p>
          Ainda não tem conta? <Link href="/cadastro">Crie a sua</Link>.
        </p>
      </div>

      <aside className="auth-lado entrar" style={{ animationDelay: "120ms" }}>
        <Leque className="leque-decor" />
        <p className="eyebrow">O LEQUE</p>
        <blockquote>
          Todo grande caminho começa com alguém dizendo: “eu posso tentar”.
        </blockquote>
        <cite>Um bom começo para o seu próximo passo</cite>
      </aside>
    </main>
  );
}
