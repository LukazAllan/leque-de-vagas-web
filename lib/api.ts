import type { Papel } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import type { Candidatura, Empresa, Vaga } from "@/lib/tipos";

const URL = "https://raw.githubusercontent.com/Um-Leque-de-Tecnologia/lequedevagas-web/refs/heads/main/dados";
//const URL:String = "http://localhost:8000";
// URL:String -> Contém a URL para o respctivo json no projeto principal da prof.
const API = "https://aulas.umlequedetecnologia.com.br/api/leque-de-vagas/equipe/Desperado";


const FONTE =
  "https://raw.githubusercontent.com/Um-Leque-de-Tecnologia/lequedevagas-web/main/dados";

/* Sessenta segundos: uma vaga nova no JSON só existe depois de um push, e um
   minuto é curto o bastante para quem publicou conferir, e longo o bastante
   para o site não bater no GitHub a cada visita. */
const CACHE_VAGAS = { next: { revalidate: 60, tags: ["vagas"] } };

/* Uma hora para empresa: ela muda muito menos que vaga. */
const CACHE_EMPRESAS = { next: { revalidate: 3600, tags: ["empresas"] } };

async function buscarVagasPublicadas(): Promise<Vaga[]> {
  const resposta = await fetch(`${FONTE}/vagas.json`, CACHE_VAGAS);

  /* A LINHA QUE POUPA UMA HORA. Sem ela, um 404 do GitHub vira uma página de
     erro em HTML, e o `.json()` abaixo quebra com "Unexpected token '<'". */
  if (!resposta.ok) throw new Error(`vagas.json respondeu ${resposta.status}`);
  return resposta.json();
}

async function buscarEmpresasPublicadas(): Promise<Empresa[]> {
  const resposta = await fetch(`${FONTE}/empresas.json`, CACHE_EMPRESAS);
  if (!resposta.ok) throw new Error(`empresas.json respondeu ${resposta.status}`);
  return resposta.json();
}

const CAMPOS_DA_VAGA = {
  id: true,
  titulo: true,
  empresa: true,
  empresaSlug: true,
  area: true,
  senioridade: true,
  local: true,
  aceitaIniciante: true,
  descricao: true,
} as const;

const CAMPOS_DA_EMPRESA = { slug: true, nome: true, sobre: true, site: true } as const;

export async function listarVagas(): Promise<Vaga[]> {
  const [criadas, publicadas] = await Promise.all([
    prisma.vaga.findMany({
      // Arquivada some pelo FILTRO DA CONSULTA, e não num .filter() depois:
      // o banco não manda pela rede a linha que ninguém vai mostrar.
      where: { arquivada: false },
      orderBy: { criadaEm: "desc" }, // a mais nova aparece primeiro
      select: CAMPOS_DA_VAGA,
    }),
    buscarVagasPublicadas(),
  ]);

  return [...criadas, ...publicadas];
}

/**
 * Buscar UMA vaga é buscar todas e achar. As duas chamadas são o MESMO
 * `fetch`, e o Next junta as duas num pedido só dentro do mesmo request.
 */
export async function buscarVaga(id: string): Promise<Vaga | undefined> {
  const vagas = await listarVagas();
  return vagas.find((vaga) => vaga.id === id);
}
export async function contarVagas(): Promise<{ total: number; iniciantes: number }> {
  const [doBanco, iniciantesDoBanco, publicadas] = await Promise.all([
    prisma.vaga.count({ where: { arquivada: false } }),
    prisma.vaga.count({ where: { arquivada: false, aceitaIniciante: true } }),
    buscarVagasPublicadas(),
  ]);

  return {
    total: doBanco + publicadas.length,
    iniciantes: iniciantesDoBanco + publicadas.filter((v) => v.aceitaIniciante).length,
  };
}
export async function buscarVagaNoBanco(id: string) {
  return prisma.vaga.findUnique({
    where: { id },
    select: {
      id: true,
      empresaSlug: true,
      autorId: true,
      arquivada: true,
      // `_count` pede ao banco só o NÚMERO, sem trazer as linhas.
      _count: { select: { candidaturas: true } },
    },
  });
}
/* Mesma ideia do lado das empresas, e a edição depende dela: sem esta linha
   o guardarEmpresa grava num Map que ninguém lê, e a edição "funciona" sem
   nunca aparecer na tela. Escrita sem leitura do outro lado é o bug mais
   silencioso da semana. */
export async function listarEmpresas(): Promise<Empresa[]> {
  const [publicadas, editadas] = await Promise.all([
    buscarEmpresasPublicadas(),
    prisma.empresa.findMany({ select: CAMPOS_DA_EMPRESA }),
  ]);

  const editadaPorSlug = new Map(editadas.map((empresa) => [empresa.slug, empresa]));
  return publicadas.map((empresa) => editadaPorSlug.get(empresa.slug) ?? empresa);
}

export async function buscarEmpresa(slug: string): Promise<Empresa | undefined> {
  // 1. o que foi editado pelo site tem prioridade
  const editada = await prisma.empresa.findUnique({
    where: { slug },
    select: CAMPOS_DA_EMPRESA,
  });
  if (editada) return editada;

  // 2. senão, vale a publicada pelo time
  const publicadas = await buscarEmpresasPublicadas();
  return publicadas.find((empresa) => empresa.slug === slug);
}
/*AULA 07 · ────────────────────────────────────────────────
/** As vagas de UMA pessoa, para o /painel, com o número de candidaturas. */
export async function listarVagasDoAutor(autorId: string) {
  return prisma.vaga.findMany({
    where: { autorId, arquivada: false },
    orderBy: { criadaEm: "desc" },
    select: { id: true, titulo: true, _count: { select: { candidaturas: true } } },
  });
}

/** As candidaturas de UMA pessoa, com o título da vaga. */
export async function listarCandidaturasDe(pessoaId: string) {
  return prisma.candidatura.findMany({
    where: { pessoaId },
    orderBy: { criadaEm: "desc" },
    select: {
      id: true,
      criadaEm: true,
      vaga: { select: { id: true, titulo: true, empresa: true } },
    },
  });
}

/** Só para a mensagem do cadastro: a tranca de verdade é o @unique. */
export async function emailJaTemConta(email: string) {
  const achada = await prisma.pessoa.findUnique({ where: { email }, select: { id: true } });
  return achada !== null;
}


export async function listarVagasDoAutor(autorId: string) {
  return prisma.vaga.findMany({
    where: { autorId, arquivada: false },
    orderBy: { criadaEm: "desc" },
    select: { id: true, titulo: true, _count: { select: { candidaturas: true } } },
  });
}

/** As candidaturas de UMA pessoa, com o título da vaga. */
export async function listarCandidaturasDe(pessoaId: string) {
  return prisma.candidatura.findMany({
    where: { pessoaId },
    orderBy: { criadaEm: "desc" },
    select: {
      id: true,
      criadaEm: true,
      vaga: { select: { id: true, titulo: true, empresa: true } },
    },
  });
}

/** Só para a mensagem do cadastro: a tranca de verdade é o @unique. */
export async function emailJaTemConta(email: string) {
  const achada = await prisma.pessoa.findUnique({ where: { email }, select: { id: true } });
  return achada !== null;
}

export async function guardarVaga(vaga: Vaga, autorId: string) {
  await prisma.vaga.create({ data: { ...vaga, autorId } });
}

/** Arquivar não apaga: marca. A vaga só some da listagem. */
export async function arquivarVaga(id: string) {
  await prisma.vaga.update({ where: { id }, data: { arquivada: true } });
}
/*Aula07 · ────────────────────────────────────────────────*/
export async function guardarCandidatura(candidatura: Candidatura, pessoaId: string) {
  await prisma.candidatura.create({
    data: {
      id: candidatura.id,
      vagaId: candidatura.vagaId,
      nome: candidatura.nome,
      email: candidatura.email,
      // SQLite não guarda lista: vira texto aqui, e só aqui.
      habilidades: candidatura.habilidades.join(", "),
      criadaEm: new Date(candidatura.enviadaEm),
      /*Novo*/pessoaId,
    },
  });
}

export async function guardarEmpresa(empresa: Empresa) {
  await prisma.empresa.upsert({
    where: { slug: empresa.slug },
    update: empresa,
    create: empresa,
  });
}

export async function guardarPessoa(pessoa: {
  nome: string;
  email: string;
  senhaHash: string;
  papel: Papel;
}) {
  await prisma.pessoa.create({ data: pessoa });
}
