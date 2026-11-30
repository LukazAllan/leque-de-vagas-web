-- =========================================================
-- SEED — Vaga/Empresa/Pessoa/Candidatura
-- Obs.: senhaHash é um placeholder bcrypt (não corresponde a
-- uma senha real). Troque ao usar em produção.
-- =========================================================
BEGIN TRANSACTION;

-- CreateTable
CREATE TABLE "Vaga" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "titulo" TEXT NOT NULL,
    "empresa" TEXT NOT NULL,
    "empresaSlug" TEXT NOT NULL,
    "area" TEXT NOT NULL,
    "senioridade" TEXT NOT NULL,
    "local" TEXT NOT NULL,
    "aceitaIniciante" BOOLEAN NOT NULL DEFAULT false,
    "descricao" TEXT NOT NULL,
    "criadaEm" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "arquivada" BOOLEAN NOT NULL DEFAULT false
);

-- CreateTable
CREATE TABLE "Empresa" (
    "slug" TEXT NOT NULL PRIMARY KEY,
    "nome" TEXT NOT NULL,
    "sobre" TEXT NOT NULL,
    "site" TEXT NOT NULL,
    "editadaEm" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "Candidatura" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "nome" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "habilidades" TEXT NOT NULL DEFAULT '',
    "vagaId" TEXT NOT NULL,
    "criadaEm" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "Candidatura_vagaId_fkey" FOREIGN KEY ("vagaId") REFERENCES "Vaga" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "Pessoa" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "nome" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "senhaHash" TEXT NOT NULL,
    "papel" TEXT NOT NULL DEFAULT 'candidata',
    "empresaSlug" TEXT
);

-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Candidatura" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "nome" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "habilidades" TEXT NOT NULL DEFAULT '',
    "vagaId" TEXT NOT NULL,
    "criadaEm" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "pessoaId" TEXT,
    CONSTRAINT "Candidatura_vagaId_fkey" FOREIGN KEY ("vagaId") REFERENCES "Vaga" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "Candidatura_pessoaId_fkey" FOREIGN KEY ("pessoaId") REFERENCES "Pessoa" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);
INSERT INTO "new_Candidatura" ("criadaEm", "email", "habilidades", "id", "nome", "vagaId") SELECT "criadaEm", "email", "habilidades", "id", "nome", "vagaId" FROM "Candidatura";
DROP TABLE "Candidatura";
ALTER TABLE "new_Candidatura" RENAME TO "Candidatura";
CREATE TABLE "new_Vaga" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "titulo" TEXT NOT NULL,
    "empresa" TEXT NOT NULL,
    "empresaSlug" TEXT NOT NULL,
    "area" TEXT NOT NULL,
    "senioridade" TEXT NOT NULL,
    "local" TEXT NOT NULL,
    "aceitaIniciante" BOOLEAN NOT NULL DEFAULT false,
    "descricao" TEXT NOT NULL,
    "criadaEm" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "arquivada" BOOLEAN NOT NULL DEFAULT false,
    "autorId" TEXT,
    CONSTRAINT "Vaga_autorId_fkey" FOREIGN KEY ("autorId") REFERENCES "Pessoa" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);
INSERT INTO "new_Vaga" ("aceitaIniciante", "area", "arquivada", "criadaEm", "descricao", "empresa", "empresaSlug", "id", "local", "senioridade", "titulo") SELECT "aceitaIniciante", "area", "arquivada", "criadaEm", "descricao", "empresa", "empresaSlug", "id", "local", "senioridade", "titulo" FROM "Vaga";
DROP TABLE "Vaga";
ALTER TABLE "new_Vaga" RENAME TO "Vaga";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;

-- CreateIndex
CREATE UNIQUE INDEX "Pessoa_email_key" ON "Pessoa"("email");


-- ---------------------------------------------------------
-- Empresas
-- ---------------------------------------------------------
INSERT INTO "Empresa" ("slug", "nome", "sobre", "site", "editadaEm") VALUES
('nubank', 'Nubank',
 'Fintech brasileira focada em serviços financeiros digitais, como cartão de crédito, conta digital e investimentos.',
 'https://nubank.com.br', '2024-01-10 09:00:00'),

('ifood', 'iFood',
 'Maior plataforma de delivery de comida da América Latina, conectando clientes, restaurantes e entregadores.',
 'https://ifood.com.br', '2024-02-14 11:30:00'),

('globo', 'Globo',
 'Grupo de mídia brasileiro com atuação em TV aberta, streaming, rádio, jornalismo e produções digitais.',
 'https://globo.com', '2024-03-02 08:15:00'),

('stone', 'Stone',
 'Empresa de tecnologia e serviços financeiros para empreendedores, com foco em meios de pagamento e crédito.',
 'https://stone.com.br', '2024-03-20 16:45:00'),

('magalu', 'Magalu',
 'Varejista brasileira de omnichannel, com lojas físicas, e-commerce e marketplace.',
 'https://magazineluiza.com.br', '2024-04-05 10:00:00');

-- ---------------------------------------------------------
-- Pessoas — recrutadores (1 por empresa)
-- ---------------------------------------------------------
INSERT INTO "Pessoa" ("id", "nome", "email", "senhaHash", "papel", "empresaSlug") VALUES
('pess_rec_nu', 'Ana Souza',      'ana.souza@nubank.com',      '$2a$10$PLACEHOLDERPLACEHOLDERPLACEHOLDERPLACEHOLDERPLACEHOLDE', 'recrutador', 'nubank'),
('pess_rec_if', 'Bruno Lima',     'bruno.lima@ifood.com',      '$2a$10$PLACEHOLDERPLACEHOLDERPLACEHOLDERPLACEHOLDERPLACEHOLDE', 'recrutador', 'ifood'),
('pess_rec_gl', 'Carla Mendes',   'carla.mendes@globo.com',    '$2a$10$PLACEHOLDERPLACEHOLDERPLACEHOLDERPLACEHOLDERPLACEHOLDE', 'recrutador', 'globo'),
('pess_rec_st', 'Diego Ferreira', 'diego.ferreira@stone.com',  '$2a$10$PLACEHOLDERPLACEHOLDERPLACEHOLDERPLACEHOLDERPLACEHOLDE', 'recrutador', 'stone'),
('pess_rec_mg', 'Elisa Rocha',    'elisa.rocha@magalu.com',    '$2a$10$PLACEHOLDERPLACEHOLDERPLACEHOLDERPLACEHOLDERPLACEHOLDE', 'recrutador', 'magalu');

-- ---------------------------------------------------------
-- Pessoas — candidatos (papel default: 'candidata')
-- ---------------------------------------------------------
INSERT INTO "Pessoa" ("id", "nome", "email", "senhaHash", "papel", "empresaSlug") VALUES
('pess_can_1', 'Felipe Almeida',     'felipe.almeida@email.com',   '$2a$10$PLACEHOLDERPLACEHOLDERPLACEHOLDERPLACEHOLDERPLACEHOLDE', 'candidato', NULL),
('pess_can_2', 'Gabriela Nunes',     'gabriela.nunes@email.com',   '$2a$10$PLACEHOLDERPLACEHOLDERPLACEHOLDERPLACEHOLDERPLACEHOLDE', 'candidata', NULL),
('pess_can_3', 'Henrique Barbosa',   'henrique.barbosa@email.com', '$2a$10$PLACEHOLDERPLACEHOLDERPLACEHOLDERPLACEHOLDERPLACEHOLDE', 'candidato', NULL),
('pess_can_4', 'Isabela Castro',     'isabela.castro@email.com',   '$2a$10$PLACEHOLDERPLACEHOLDERPLACEHOLDERPLACEHOLDERPLACEHOLDE', 'candidata', NULL),
('pess_can_5', 'João Pedro Martins', 'joao.martins@email.com',     '$2a$10$PLACEHOLDERPLACEHOLDERPLACEHOLDERPLACEHOLDERPLACEHOLDE', 'candidato', NULL);

-- ---------------------------------------------------------
-- Vagas
-- ---------------------------------------------------------
INSERT INTO "Vaga" (
  "id", "titulo", "empresa", "empresaSlug", "area", "senioridade", "local",
  "aceitaIniciante", "descricao", "criadaEm", "arquivada", "autorId"
) VALUES
('vaga_01', 'Desenvolvedor(a) Backend Node.js', 'Nubank', 'nubank', 'Tecnologia', 'Pleno', 'Remoto',
 false,
 'Buscamos pessoa desenvolvedora backend com experiência em Node.js, TypeScript, APIs REST e bancos relacionais. Vivência com cloud (AWS) e testes automatizados é diferencial.',
 '2024-05-02 09:00:00', false, 'pess_rec_nu'),

('vaga_02', 'Estágio em Análise de Dados', 'Nubank', 'nubank', 'Dados', 'Estágio', 'São Paulo, SP',
 true,
 'Estágio para apoiar o time de dados na construção de dashboards, consultas SQL e análise exploratória. Cursando Estatística, Ciência da Computação, Engenharia ou áreas afins.',
 '2024-05-06 14:20:00', false, 'pess_rec_nu'),

('vaga_03', 'Desenvolvedor(a) Front-end React', 'iFood', 'ifood', 'Tecnologia', 'Júnior', 'Remoto',
 true,
 'Vaga para front-end com React, TypeScript e CSS. Aceitamos pessoas iniciantes com projetos pessoais e vontade de aprender. Você vai atuar em produtos usados por milhões de pessoas.',
 '2024-05-10 10:00:00', false, 'pess_rec_if'),

('vaga_04', 'Engenheiro(a) de Software Sênior', 'iFood', 'ifood', 'Tecnologia', 'Sênior', 'Osasco, SP',
 false,
 'Buscamos profissional sênior para liderar tecnicamente squads de backend. Experiência com arquitetura distribuída, mensageria (Kafka), observabilidade e mentoria.',
 '2024-05-12 08:30:00', false, 'pess_rec_if'),

('vaga_05', 'Analista de Suporte Técnico', 'Globo', 'globo', 'Suporte', 'Júnior', 'Rio de Janeiro, RJ',
 true,
 'Atendimento a usuários internos e externos, troubleshooting de sistemas e documentação de processos. Conhecimento em Windows, Linux e redes básicas.',
 '2024-05-15 11:45:00', false, 'pess_rec_gl'),

('vaga_06', 'Designer de Produto (UX/UI)', 'Globo', 'globo', 'Design', 'Pleno', 'Rio de Janeiro, RJ',
 false,
 'Procuramos designer de produto para atuar com discovery, prototipação (Figma), pesquisa com usuários e design system. Portfólio é obrigatório.',
 '2024-05-18 16:10:00', false, 'pess_rec_gl'),

('vaga_07', 'Pessoa Desenvolvedora Java', 'Stone', 'stone', 'Tecnologia', 'Pleno', 'Remoto',
 false,
 'Desenvolvimento de serviços em Java (Spring Boot), integração com gateways de pagamento, filas e bancos relacionais. Experiência com microsserviços.',
 '2024-05-20 09:15:00', false, 'pess_rec_st'),

('vaga_08', 'Assistente Administrativo', 'Magalu', 'magalu', 'Administrativo', 'Júnior', 'São Paulo, SP',
 true,
 'Apoio em rotinas administrativas, controle de planilhas, emissão de documentos e atendimento a fornecedores. Pacote Office intermediário.',
 '2024-05-22 13:00:00', false, 'pess_rec_mg'),

('vaga_09', 'Engenheiro(a) de Dados', 'Stone', 'stone', 'Dados', 'Sênior', 'Remoto',
 false,
 'Construção e manutenção de pipelines de dados com Spark, Airflow e dbt. Modelagem de data warehouse e boas práticas de governança de dados.',
 '2024-05-25 10:30:00', false, 'pess_rec_st'),

('vaga_10', 'Estágio em Marketing Digital', 'Magalu', 'magalu', 'Marketing', 'Estágio', 'São Paulo, SP',
 true,
 'Apoio em campanhas digitais, análise de métricas (Google Analytics, Meta Ads) e criação de conteúdo. Vaga encerrada e arquivada para histórico.',
 '2024-04-01 09:00:00', true,  'pess_rec_mg');

-- ---------------------------------------------------------
-- Candidaturas
-- (pessoaId NULL = candidatura feita sem login/anonimamente)
-- ---------------------------------------------------------
INSERT INTO "Candidatura" ("id", "nome", "email", "habilidades", "vagaId", "criadaEm", "pessoaId") VALUES
('cand_01', 'Felipe Almeida',     'felipe.almeida@email.com',   'Node.js, TypeScript, PostgreSQL, Docker',              'vaga_01', '2024-05-03 10:12:00', 'pess_can_1'),
('cand_02', 'Gabriela Nunes',     'gabriela.nunes@email.com',   'SQL, Python, Power BI, Excel avançado',               'vaga_02', '2024-05-07 15:40:00', 'pess_can_2'),
('cand_03', 'Henrique Barbosa',   'henrique.barbosa@email.com', 'React, JavaScript, HTML, CSS, Git',                   'vaga_03', '2024-05-11 09:05:00', 'pess_can_3'),
('cand_04', 'Isabela Castro',     'isabela.castro@email.com',   'Figma, UX Research, Design System, Prototipação',     'vaga_06', '2024-05-19 14:30:00', 'pess_can_4'),
('cand_05', 'João Pedro Martins', 'joao.martins@email.com',     'Java, Spring Boot, Kafka, MySQL',                     'vaga_07', '2024-05-21 08:50:00', 'pess_can_5'),
('cand_06', 'Felipe Almeida',     'felipe.almeida@email.com',   'Node.js, TypeScript, AWS, Kafka',                     'vaga_04', '2024-05-13 17:20:00', 'pess_can_1'),
('cand_07', 'Gabriela Nunes',     'gabriela.nunes@email.com',   'SQL, Python, Airflow, Spark',                         'vaga_09', '2024-05-26 11:00:00', 'pess_can_2'),
('cand_08', 'Henrique Barbosa',   'henrique.barbosa@email.com', 'React, Next.js, TypeScript',                          'vaga_01', '2024-05-04 20:15:00', 'pess_can_3'),
('cand_09', 'Mariana Lopes',      'mariana.lopes@email.com',    'Windows, Linux, Redes, Atendimento ao cliente',       'vaga_05', '2024-05-16 10:45:00', NULL),
('cand_10', 'Rafael Teixeira',    'rafael.teixeira@email.com',  'Excel, Rotinas administrativas, Atendimento',         'vaga_08', '2024-05-23 09:30:00', NULL),
('cand_11', 'Isabela Castro',     'isabela.castro@email.com',   'Figma, Marketing Digital, Conteúdo',                  'vaga_10', '2024-04-02 13:10:00', 'pess_can_4'),
('cand_12', 'João Pedro Martins', 'joao.martins@email.com',     'Java, Microsserviços, Observabilidade',               'vaga_04', '2024-05-14 12:25:00', 'pess_can_5');

COMMIT;