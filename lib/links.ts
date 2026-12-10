/* Página de links da Veriddan (/pt/links): os serviços e as perguntas de
 * qualificação de cada um. Uma pergunta por tela; o contato vem no fim. */

import { AGENDA_URL } from "@/lib/empreenda";

export type Opcao = { v: string; t: string };
export type Pergunta = { campo: string; titulo: string; curto?: string; nota?: string; opcoes: Opcao[] };
export type Servico = {
  slug: string; titulo: string; chamada: string; descricao: string; cta: string; href?: string; perguntas: Pergunta[];
  /** Página própria (fora da lista de links): tag do lead, página de origem e título do passo de contato. */
  tag?: string; pagina?: string; contato?: string;
  /** Depois do cadastro, abre a página da opção escolhida (campo -> valor -> endereço). */
  destino?: { campo: string; urls: Record<string, string> };
  /** Página em inglês: textos fixos do formulário em inglês. */
  en?: boolean;
};

const fatura = (titulo: string, nota?: string, curto = "Faturamento mensal"): Pergunta => ({
  campo: "faturamento",
  titulo,
  curto,
  nota,
  opcoes: [
    { v: "0", t: "Ainda não faturo" },
    { v: "ate-50k", t: "Até R$ 50 mil" },
    { v: "50-200k", t: "De R$ 50 mil a R$ 200 mil" },
    { v: "200k-1m", t: "De R$ 200 mil a R$ 1 milhão" },
    { v: "1m+", t: "Acima de R$ 1 milhão" },
  ],
});
const FATURAMENTO = fatura("Quanto a sua empresa fatura por mês?");

const JA_INVESTIU: Pergunta = {
  campo: "ja_investiu",
  curto: "Investiu em mentoria, consultoria ou tecnologia (12 meses)",
  titulo: "Nos últimos 12 meses, você investiu em mentoria, consultoria ou tecnologia para o negócio?",
  opcoes: [
    { v: "10k+", t: "Sim, mais de R$ 10 mil" },
    { v: "ate-10k", t: "Sim, menos de R$ 10 mil" },
    { v: "nunca", t: "Ainda não investi" },
  ],
};

const DECISAO: Pergunta = {
  campo: "decisao",
  curto: "Decisão",
  titulo: "Você decide sozinho ou com mais alguém?",
  nota: "A proposta é feita sob medida, numa conversa com todos que decidem presentes.",
  opcoes: [
    { v: "sozinho", t: "Decido sozinho" },
    { v: "socio", t: "Decido com sócio, que vai participar da conversa" },
    { v: "conjuge", t: "Decido com marido ou esposa, que vai participar da conversa" },
    { v: "empresa", t: "A empresa investe, decido com a diretoria ou o RH" },
  ],
};

const QUANDO: Pergunta = {
  campo: "quando",
  curto: "Quer começar",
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
    chamada: "Para donos e executivos",
    descricao: "Você aprende a usar IA nas decisões, na equipe e nos processos da empresa, com acompanhamento individual.",
    cta: "Quero a mentoria",
    perguntas: [
      {
        campo: "posicao",
        curto: "Posição",
        titulo: "Qual é a sua posição hoje?",
        opcoes: [
          { v: "dono", t: "Dono ou sócio da empresa" },
          { v: "executivo", t: "Executivo (CEO, diretor, C-level)" },
          { v: "gestor", t: "Gestor ou gerente" },
          { v: "autonomo", t: "Profissional liberal ou autônomo" },
        ],
      },
      fatura("Qual é o porte da empresa que você lidera ou onde atua?", "Pelo faturamento mensal da empresa.", "Porte da empresa (faturamento mensal)"),
      {
        campo: "nivel",
        curto: "Nível em IA",
        titulo: "Qual é o seu nível hoje com IA?",
        opcoes: [
          { v: "nao-uso", t: "Ainda não uso" },
          { v: "as-vezes", t: "Uso o ChatGPT de vez em quando" },
          { v: "semanal", t: "Uso no meu trabalho toda semana" },
          { v: "implantei", t: "Já implantei IA na empresa" },
        ],
      },
      {
        campo: "meta",
        curto: "Onde quer chegar",
        titulo: "Onde você quer chegar?",
        opcoes: [
          { v: "usar-bem", t: "Usar IA no meu trabalho com segurança e resultado" },
          { v: "liderar", t: "Liderar a adoção de IA na empresa" },
          { v: "automatizar", t: "Automatizar processos e reduzir custo" },
          { v: "novo-negocio", t: "Criar um novo negócio com IA" },
        ],
      },
      JA_INVESTIU, DECISAO, QUANDO,
    ],
  },
  {
    slug: "in-company",
    titulo: "Treinamentos in company",
    chamada: "Para equipes",
    descricao: "Sua equipe aplicando IA nas tarefas do dia a dia, com treinamento feito para a rotina da sua empresa.",
    cta: "Quero para a minha equipe",
    perguntas: [
      {
        campo: "pessoas",
        curto: "Pessoas no treinamento",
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
    slug: "departamento-ia",
    titulo: "Implantação de departamento de IA",
    chamada: "Para empresas",
    descricao: "Montamos o departamento de IA da sua empresa: pessoas, processos, ferramentas e os primeiros projetos rodando.",
    cta: "Quero o meu departamento de IA",
    perguntas: [
      {
        campo: "ia_hoje",
        curto: "IA na empresa hoje",
        titulo: "Como a IA está na sua empresa hoje?",
        opcoes: [
          { v: "ninguem", t: "Ninguém cuida disso ainda" },
          { v: "individual", t: "Algumas pessoas usam por conta própria" },
          { v: "projetos", t: "Temos projetos soltos, sem um responsável" },
          { v: "time-ti", t: "Temos time de tecnologia, mas sem foco em IA" },
        ],
      },
      {
        campo: "funcionarios",
        curto: "Funcionários",
        titulo: "Quantos funcionários a empresa tem?",
        opcoes: [
          { v: "ate-20", t: "Até 20" },
          { v: "21-100", t: "De 21 a 100" },
          { v: "101-500", t: "De 101 a 500" },
          { v: "500+", t: "Mais de 500" },
        ],
      },
      FATURAMENTO, JA_INVESTIU, DECISAO, QUANDO,
    ],
  },
  {
    slug: "crm-erp",
    titulo: "Desenvolvimento de CRM/ERP personalizado",
    chamada: "Sistema sob medida",
    descricao: "Um sistema com IA feito para o seu processo, no lugar de planilhas e de sistemas que não conversam.",
    cta: "Quero o meu sistema",
    perguntas: [
      {
        campo: "hoje",
        curto: "Gestão hoje",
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
    chamada: "Para startups",
    descricao: "Método, produto e vendas para levar a startup da ideia ao faturamento, com IA em cada etapa.",
    cta: "Quero acelerar",
    perguntas: [
      {
        campo: "fase",
        curto: "Fase da startup",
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
    chamada: "Para quem quer começar",
    descricao: "Descubra o seu perfil de empreendedor e o caminho para criar a sua startup com IA.",
    cta: "Descobrir o meu perfil",
    href: "/pt/empreenda",
    perguntas: [],
  },
  {
    slug: "vc-ancora",
    titulo: "Seja um VC âncora",
    chamada: "Para investidores",
    descricao: "Entre como investidor âncora nas rodadas das startups da Veriddan.",
    cta: "Marcar reunião",
    tag: "Site · VC âncora",
    contato: "Para onde enviamos o convite da reunião?",
    perguntas: [
      {
        campo: "deals",
        curto: "Deals nos últimos 12 meses",
        titulo: "Quantos deals você fez nos últimos 12 meses?",
        opcoes: [
          { v: "0", t: "Nenhum ainda" },
          { v: "1-2", t: "1 a 2" },
          { v: "3-5", t: "3 a 5" },
          { v: "6-10", t: "6 a 10" },
          { v: "10+", t: "Mais de 10" },
        ],
      },
      {
        campo: "cheque",
        curto: "Cheque médio",
        titulo: "Qual é o seu cheque médio por deal?",
        opcoes: [
          { v: "ate-50k", t: "Até US$ 50 mil" },
          { v: "50-250k", t: "De US$ 50 mil a US$ 250 mil" },
          { v: "250k-1m", t: "De US$ 250 mil a US$ 1 milhão" },
          { v: "1m+", t: "Acima de US$ 1 milhão" },
        ],
      },
    ],
    destino: { campo: "cheque", urls: { "ate-50k": AGENDA_URL, "50-250k": AGENDA_URL, "250k-1m": AGENDA_URL, "1m+": AGENDA_URL } },
  },
];

/* Imersão de janeiro: registro de interesse na turma (página /pt/imersao, fora da lista de links). */
export const IMERSAO: Servico = {
  slug: "imersao",
  titulo: "Imersão · Projeto real de AI Agent na indústria",
  chamada: "2 turmas em janeiro · ao vivo no Zoom",
  descricao: "Comece o ano preparado para essa nova era.",
  cta: "Quero ser contatado no WhatsApp",
  tag: "Imersão · AI Agent na indústria",
  pagina: "/pt/imersao",
  contato: "Para quem o Leandro manda os detalhes da turma?",
  perguntas: [
    {
      campo: "turma",
      curto: "Turma",
      titulo: "Qual turma você prefere?",
      nota: "Encontros ao vivo no Zoom.",
      opcoes: [
        { v: "turma-1", t: "Turma 1 · 7, 8 e 9 de janeiro" },
        { v: "turma-2", t: "Turma 2 · 28, 29 e 30 de janeiro" },
      ],
    },
    {
      campo: "posicao",
      curto: "Posição",
      titulo: "Qual é a sua posição hoje?",
      opcoes: [
        { v: "dono", t: "Dono ou sócio da empresa" },
        { v: "executivo", t: "Executivo (CEO, diretor, C-level)" },
        { v: "gestor", t: "Gestor ou gerente" },
        { v: "tecnico", t: "Engenheiro, analista ou desenvolvedor" },
        { v: "autonomo", t: "Consultor ou autônomo" },
      ],
    },
    fatura("Qual é o porte da empresa onde você atua?", "Pelo faturamento mensal da empresa.", "Porte da empresa (faturamento mensal)"),
    {
      campo: "nivel",
      curto: "Nível em IA",
      titulo: "Qual é o seu nível hoje com IA?",
      opcoes: [
        { v: "nao-uso", t: "Ainda não uso" },
        { v: "as-vezes", t: "Uso o ChatGPT de vez em quando" },
        { v: "semanal", t: "Uso no meu trabalho toda semana" },
        { v: "implantei", t: "Já implantei IA ou montei agentes" },
      ],
    },
    {
      campo: "investe",
      curto: "Quem investe na vaga",
      titulo: "Quem investiria na sua vaga?",
      opcoes: [
        { v: "eu", t: "Eu mesmo" },
        { v: "empresa", t: "A empresa onde trabalho" },
        { v: "nao-sei", t: "Ainda não sei" },
      ],
    },
  ],
};

/* Post "2027" (Instagram e LinkedIn, 07/12/2026): quem comenta recebe o link desta página (/pt/2027). */
export const ANO_2027: Servico = {
  slug: "2027",
  titulo: "2027 · À frente da concorrência",
  chamada: "Agentes de IA",
  descricao: "Como começar o ano à frente da concorrência.",
  cta: "Continuar",
  tag: "Post · 2027 Agentes",
  pagina: "/pt/2027",
  contato: "Para quem enviamos?",
  perguntas: [
    {
      campo: "caminho",
      curto: "Quer",
      titulo: "Como você quer começar 2027?",
      opcoes: [
        { v: "capacitar", t: "Quero participar da imersão" },
        { v: "empresa", t: "Quero que a Veriddan implemente para mim" },
      ],
    },
  ],
  destino: { campo: "caminho", urls: { empresa: "/pt/ia-integrada", capacitar: "/pt/imersao" } },
};

export const ANO_2027_EN: Servico = {
  slug: "2027-en",
  titulo: "2027 · Ahead of the competition",
  chamada: "AI agents",
  descricao: "How to start the year ahead of the competition.",
  cta: "Continue",
  tag: "Post · 2027 Agentes",
  pagina: "/en/2027",
  contato: "Where should we send it?",
  en: true,
  perguntas: [
    {
      campo: "caminho",
      curto: "Wants",
      titulo: "How do you want to start 2027?",
      opcoes: [
        { v: "capacitar", t: "I want to join the immersion" },
        { v: "empresa", t: "I want Veriddan to implement it for me" },
      ],
    },
  ],
  destino: { campo: "caminho", urls: { empresa: "/", capacitar: "/en/skills/self-learning-agent" } },
};

export const servicoDe = (slug: string) => [...SERVICOS, IMERSAO, ANO_2027, ANO_2027_EN].find((s) => s.slug === slug && !s.href);

export function rotulo(s: Servico, campo: string, v: string): string {
  return s.perguntas.find((p) => p.campo === campo)?.opcoes.find((o) => o.v === v)?.t ?? v;
}

// Prioridade para o atendimento (0–100), só no CRM.
export function nota(r: Record<string, string>): number {
  let n = 20;
  if (r.faturamento === "1m+") n += 25; else if (r.faturamento === "200k-1m") n += 20; else if (r.faturamento === "50-200k") n += 12; else if (r.faturamento === "ate-50k") n += 5;
  if (r.ja_investiu === "10k+") n += 20; else if (r.ja_investiu === "ate-10k") n += 10;
  if (r.quando === "agora") n += 15; else if (r.quando === "30d") n += 10; else if (r.quando === "90d") n += 4;
  if (r.decisao === "sozinho" || r.decisao === "empresa") n += 5;
  if (r.posicao === "dono" || r.posicao === "executivo") n += 5;
  if (r.investe === "empresa" || r.investe === "eu") n += 5;
  return Math.max(0, Math.min(100, n));
}
