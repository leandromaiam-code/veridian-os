/* Página de links da Veriddan (/pt/links): os serviços e as perguntas de
 * qualificação de cada um. Uma pergunta por tela; o contato vem no fim. */

export type Opcao = { v: string; t: string };
export type Pergunta = { campo: string; titulo: string; nota?: string; opcoes: Opcao[] };
export type Servico = { slug: string; titulo: string; descricao: string; href?: string; perguntas: Pergunta[] };

const FATURAMENTO: Pergunta = {
  campo: "faturamento",
  titulo: "Quanto a sua empresa fatura por mês?",
  opcoes: [
    { v: "0", t: "Ainda não faturo" },
    { v: "ate-50k", t: "Até R$ 50 mil" },
    { v: "50-200k", t: "De R$ 50 mil a R$ 200 mil" },
    { v: "200k-1m", t: "De R$ 200 mil a R$ 1 milhão" },
    { v: "1m+", t: "Acima de R$ 1 milhão" },
  ],
};

const JA_INVESTIU: Pergunta = {
  campo: "ja_investiu",
  titulo: "Nos últimos 12 meses, você investiu em mentoria, consultoria ou tecnologia para o negócio?",
  opcoes: [
    { v: "10k+", t: "Sim, mais de R$ 10 mil" },
    { v: "ate-10k", t: "Sim, menos de R$ 10 mil" },
    { v: "nunca", t: "Ainda não investi" },
  ],
};

const DECISAO: Pergunta = {
  campo: "decisao",
  titulo: "Você decide sozinho ou com mais alguém?",
  nota: "A proposta é feita sob medida, numa conversa com todos que decidem presentes.",
  opcoes: [
    { v: "sozinho", t: "Decido sozinho" },
    { v: "socio", t: "Decido com sócio, que vai participar da conversa" },
    { v: "conjuge", t: "Decido com marido ou esposa, que vai participar da conversa" },
  ],
};

const QUANDO: Pergunta = {
  campo: "quando",
  titulo: "Quando você quer começar?",
  opcoes: [
    { v: "agora", t: "Agora" },
    { v: "30d", t: "Nos próximos 30 dias" },
    { v: "90d", t: "Nos próximos 3 meses" },
    { v: "pesquisando", t: "Só estou pesquisando" },
  ],
};

export const SERVICOS: Servico[] = [
  {
    slug: "mentoria",
    titulo: "Mentoria de IA para Negócios",
    descricao: "IA aplicada ao seu negócio, com acompanhamento direto.",
    perguntas: [
      {
        campo: "objetivo",
        titulo: "O que você quer resolver com IA?",
        opcoes: [
          { v: "vendas", t: "Vender mais" },
          { v: "atendimento", t: "Atender melhor e mais rápido" },
          { v: "custo", t: "Reduzir custo e tempo da operação" },
          { v: "nao-sei", t: "Ainda não sei por onde começar" },
        ],
      },
      FATURAMENTO, JA_INVESTIU, DECISAO, QUANDO,
    ],
  },
  {
    slug: "in-company",
    titulo: "Treinamentos in company",
    descricao: "Sua equipe usando IA no trabalho do dia a dia.",
    perguntas: [
      {
        campo: "pessoas",
        titulo: "Quantas pessoas vão participar?",
        opcoes: [
          { v: "ate-10", t: "Até 10" },
          { v: "11-30", t: "De 11 a 30" },
          { v: "31-100", t: "De 31 a 100" },
          { v: "100+", t: "Mais de 100" },
        ],
      },
      FATURAMENTO, JA_INVESTIU, DECISAO, QUANDO,
    ],
  },
  {
    slug: "crm-erp",
    titulo: "Desenvolvimento de CRM/ERP personalizado",
    descricao: "Um sistema feito para o processo da sua empresa.",
    perguntas: [
      {
        campo: "hoje",
        titulo: "O que você usa hoje para gerir a empresa?",
        opcoes: [
          { v: "planilhas", t: "Planilhas" },
          { v: "sistema-ruim", t: "Um sistema que não atende" },
          { v: "varios", t: "Vários sistemas que não conversam" },
          { v: "nada", t: "Nada estruturado ainda" },
        ],
      },
      FATURAMENTO, JA_INVESTIU, DECISAO, QUANDO,
    ],
  },
  {
    slug: "aceleracao",
    titulo: "Aceleração de Startups",
    descricao: "Para startups que querem crescer com método e IA.",
    perguntas: [
      {
        campo: "fase",
        titulo: "Em que fase está a sua startup?",
        opcoes: [
          { v: "ideia", t: "Ideia" },
          { v: "prototipo", t: "Protótipo ou MVP" },
          { v: "primeiros-clientes", t: "Primeiros clientes" },
          { v: "escala", t: "Faturando e querendo escalar" },
        ],
      },
      FATURAMENTO, JA_INVESTIU, DECISAO, QUANDO,
    ],
  },
  {
    slug: "empreenda",
    titulo: "Empreenda com IA",
    descricao: "Descubra o seu perfil e o caminho para começar a sua startup.",
    href: "/pt/empreenda",
    perguntas: [],
  },
];

export const servicoDe = (slug: string) => SERVICOS.find((s) => s.slug === slug && !s.href);

export function rotulo(s: Servico, campo: string, v: string): string {
  return s.perguntas.find((p) => p.campo === campo)?.opcoes.find((o) => o.v === v)?.t ?? v;
}

// Prioridade para o atendimento (0–100), só no CRM.
export function nota(r: Record<string, string>): number {
  let n = 20;
  if (r.faturamento === "1m+") n += 25; else if (r.faturamento === "200k-1m") n += 20; else if (r.faturamento === "50-200k") n += 12; else if (r.faturamento === "ate-50k") n += 5;
  if (r.ja_investiu === "10k+") n += 20; else if (r.ja_investiu === "ate-10k") n += 10;
  if (r.quando === "agora") n += 15; else if (r.quando === "30d") n += 10; else if (r.quando === "90d") n += 4;
  if (r.decisao === "sozinho") n += 5;
  return Math.max(0, Math.min(100, n));
}
