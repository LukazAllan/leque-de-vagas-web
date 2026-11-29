'use client';
import { useActionState } from "react";
import Link from "next/link";
import { criarVaga, type EstadoCriacaoVaga } from "./acoes";
import type { Metadata } from "next";
import { listarEmpresas } from "@/lib/api";
import FormularioDeVaga from "./formulario";
import { buscarEmpresa } from "@/lib/api";
import { podePublicar } from "@/lib/permissoes";
import { usuarioAtual } from "@/lib/sessao";

const INICIAL: EstadoCriacaoVaga = { ok: false, erros: [], mensagem: "" };
export const metadata: Metadata = { title: "Publicar vaga · Leque de Vagas" };


export async default function NovaVaga() {
  const [estado, acaoDoForm, pendente] = useActionState(criarVaga, INICIAL);
  const empresas = await listarEmpresas();
  return (
    <div className="form-vaga-page">
      <p className="form-vaga-eyebrow">Compartilhe uma oportunidade</p>
      <h1>Publique uma nova vaga</h1>
      <p className="form-vaga-intro">
        Conte os detalhes da oportunidade para ajudar as pessoas certas a
        encontrarem o próximo passo da carreira.
      </p>

      <section>
        <h1>Publicar uma vaga</h1>
        <FormularioDeVaga empresas={empresas} />
      </section>

      <form className="form-vaga" action={acaoDoForm}>
        <div className="form-vaga-grid">
          <label className="form-vaga-field form-vaga-field-wide" htmlFor="titulo">
            <span>Título da vaga</span>
            <input id="titulo" name="titulo" type="text" 
                    placeholder="Ex.: Pessoa desenvolvedora front-end" minLength={5} required />
          </label>


          <label className="form-vaga-field" htmlFor="empresa">
            <span>Empresa</span>
            <input id="empresa" name="empresa" type="text" 
                    placeholder="Nome da empresa" minLength={5} required />
          </label>

          <label className="form-vaga-field" htmlFor="empresaSlug">
            <span>Identificador da empresa</span>
            <input id="empresaSlug" name="empresaSlug" type="text" 
                    placeholder="ex: minha-empresa" required />
            <small>Use o identificador da página da empresa.</small>
          </label>

          <label className="form-vaga-field" htmlFor="area">
            <span>Área</span>
            <input id="area" name="area" type="text" placeholder="Ex.: Tecnologia" required />
          </label>

          <label className="form-vaga-field" htmlFor="senioridade">
            <span>Senioridade</span>
            <select id="senioridade" name="senioridade" defaultValue="" required>
              <option value="" disabled>
                Selecione uma senioridade
              </option>
              <option value="Estágio">Estágio</option>
              <option value="Júnior">Júnior</option>
              <option value="Pleno">Pleno</option>
              <option value="Sênior">Sênior</option>
            </select>
          </label>

          <label className="form-vaga-field form-vaga-field-wide" htmlFor="local">
            <span>Local de trabalho</span>
            <input id="local" name="local" type="text"
                    placeholder="Ex.: São Paulo, SP ou remoto" required />
          </label>

          <label className="form-vaga-field form-vaga-field-wide" htmlFor="descricao">
            <span>Descrição da vaga</span>
            <textarea id="descricao" name="descricao" 
                    placeholder="Descreva as responsabilidades, requisitos e benefícios da oportunidade."
                    minLength={5} rows={6} required />
          </label>
        </div>

        <label className="form-vaga-checkbox" htmlFor="aceitaIniciante">
          <input id="aceitaIniciante" name="aceitaIniciante" type="checkbox" value="on" />
          <span>Esta vaga também é adequada para quem está começando</span>
        </label>

        {estado.erros.length > 0 && (
          <ul className="form-vaga-feedback form-vaga-feedback-error" aria-live="polite">
            {estado.erros.map((erro, indice) => (
              <li key={`${indice}-${erro}`}>{erro}</li>
            ))}
          </ul>
        )}
        {estado.mensagem && (
          <p className="form-vaga-feedback" role="status">
            {estado.mensagem}
          </p>
        )}

        <div className="form-vaga-footer">
          <p>Revise as informações antes de publicar.</p>
          <button className="button button-primary" type="submit" disabled={pendente}>
            {pendente ? "Publicando..." : "Publicar vaga"} <span aria-hidden="true">→</span>
          </button>
        </div>
      </form>
    </div>
  );
}
export default async function PublicarVaga() {
  /* A TELA pergunta a regra para decidir o que desenhar. É CONVENIÊNCIA:
     poupa a candidata de preencher um formulário que vai ser recusado. A
     tranca é a mesma regra, dentro da ação (aula 07, LAB 4). */
  const quem = await usuarioAtual();

  if (!podePublicar(quem)) {
    return (
      <section>
        <h1>Publicar uma vaga</h1>
        <p>Só quem publica por uma empresa pode abrir vaga aqui.</p>
        <p>
          <Link href="/vagas">← todas as vagas</Link>
        </p>
      </section>
    );
  }

  // A empresa é a da sessão: a página só mostra por qual se publica.
  const empresa = await buscarEmpresa(quem.empresaSlug);

  return (
    <section>
      <h1>Publicar uma vaga</h1>
      <p className="numeros">
        Publicando pela <strong>{empresa?.nome ?? quem.empresaSlug}</strong>.
      </p>
      <FormularioDeVaga />
    </section>
  );
}
