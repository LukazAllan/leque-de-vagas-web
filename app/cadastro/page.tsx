import type { Metadata } from "next";
import Link from "next/link";
import Leque from "@/components/Leque";
import FormularioDeCadastro from "./formulario";

export const metadata: Metadata = { title: "Criar conta · Leque de Vagas" };

export default function Cadastro() {
  return (
    <main className="auth-layout">
      <div className="auth-form entrar">
        <p className="pagina-numero">Comece por aqui</p>
        <h1>Criar conta</h1>
        <p>
          A conta é de candidata: é com ela que você se candidata às vagas.
          Quem publica por uma empresa recebe a conta do time do Leque.
        </p>
        <FormularioDeCadastro />
        <p>
          Já tem conta? <Link href="/entrar">Entre</Link>.
        </p>
      </div>

      <aside className="auth-lado entrar" style={{ animationDelay: "120ms" }}>
        <Leque className="leque-decor" />
        <p className="eyebrow">SEM EXPERIÊNCIA? SEM PROBLEMA.</p>
        <blockquote>
          Aqui, aceitar quem está começando não é exceção no anúncio. É
          intenção do lugar inteiro.
        </blockquote>
        <cite>Vagas para diferentes momentos da carreira</cite>
      </aside>
    </main>
  );
}
