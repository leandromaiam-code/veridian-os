// Gerado por build.py (fonte única da página e do PDF). Não editar à mão.
export const FAIXAS = ["Até R$ 4,8 milhões por ano", "R$ 4,8 a 30 milhões", "R$ 30 a 100 milhões", "R$ 100 a 300 milhões", "R$ 300 milhões a 1 bilhão", "Acima de R$ 1 bilhão"] as const;
export const CRITERIOS: [string, string][] = [["porte", "Porte ideal"], ["prazo", "Implantação típica"], ["custo", "Investimento"], ["fiscal", "Fiscal brasileiro"], ["custom", "Personalização"], ["ia", "IA nativa"], ["melhor", "Faz mais sentido para"], ["atencao", "Ponto de atenção"]];
export type Erp = { id: string; nome: string; faixas: number[]; destaque?: boolean } & Record<string, string | number[] | boolean | undefined>;
export const ERPS: Erp[] = [
 {
  "id": "netsuite",
  "nome": "Oracle NetSuite",
  "faixas": [
   1,
   2,
   3,
   4
  ],
  "porte": "Médio, em crescimento, com várias empresas ou países",
  "prazo": "3 a 9 meses",
  "custo": "$$$",
  "fiscal": "Por localização e parceiros. Conferir NF-e, SPED e reforma tributária no escopo",
  "custom": "Alta: scripts, fluxos e apps próprios dentro do sistema",
  "ia": "Assistentes e relatórios com IA dentro do sistema",
  "melhor": "Quem quer nuvem pura, consolidação multiempresa e operação fora do Brasil",
  "atencao": "Licença em dólar e localização fiscal brasileira por parceiro"
 },
 {
  "id": "s4",
  "nome": "SAP S/4HANA Cloud",
  "faixas": [
   4,
   5
  ],
  "porte": "Grande, com processos complexos e indústria",
  "prazo": "9 a 24 meses",
  "custo": "$$$$",
  "fiscal": "Completo e nativo",
  "custom": "Alta, com regra de manter o núcleo padrão",
  "ia": "Joule com agentes prontos por processo",
  "melhor": "Grandes grupos que já vivem no ecossistema SAP",
  "atencao": "Projeto longo, caro e muito dependente de consultoria"
 },
 {
  "id": "b1",
  "nome": "SAP Business One",
  "faixas": [
   0,
   1,
   2
  ],
  "porte": "Pequeno e médio",
  "prazo": "2 a 6 meses",
  "custo": "$$",
  "fiscal": "Por add-on de parceiro",
  "custom": "Média, por SDK e API",
  "ia": "Limitada",
  "melhor": "Quem quer a marca SAP com custo de médio porte",
  "atencao": "Fica pequeno quando a empresa cresce em complexidade"
 },
 {
  "id": "bc",
  "nome": "Microsoft Dynamics 365 Business Central",
  "faixas": [
   0,
   1,
   2
  ],
  "porte": "Pequeno e médio",
  "prazo": "3 a 6 meses",
  "custo": "$$",
  "fiscal": "Por parceiros de localização. Sem localização brasileira oficial da Microsoft",
  "custom": "Alta, por extensões",
  "ia": "Copilot e agentes, que consomem créditos à parte",
  "melhor": "Quem já vive no Microsoft 365",
  "atencao": "Fiscal brasileiro depende de parceiro e agentes têm custo extra"
 },
 {
  "id": "protheus",
  "nome": "TOTVS Protheus",
  "faixas": [
   1,
   2,
   3,
   4
  ],
  "porte": "Médio e grande no Brasil",
  "prazo": "6 a 18 meses",
  "custo": "$$ a $$$",
  "fiscal": "Referência no Brasil, nativo",
  "custom": "Alta, mas com código próprio pesado de manter",
  "ia": "Assistente LYNN e agentes especialistas anunciados",
  "melhor": "Indústria, distribuição e varejo que querem o fiscal resolvido",
  "atencao": "Personalizações acumuladas travam atualização"
 },
 {
  "id": "senior",
  "nome": "Senior",
  "faixas": [
   1,
   2,
   3,
   4
  ],
  "porte": "Médio e grande no Brasil",
  "prazo": "4 a 12 meses",
  "custo": "$$ a $$$",
  "fiscal": "Nativo",
  "custom": "Média a alta",
  "ia": "Sara, hub de agentes de gestão",
  "melhor": "Quem tem RH, folha e logística pesados",
  "atencao": "Recursos de agentes são recentes: pedir demonstração no seu processo"
 },
 {
  "id": "sankhya",
  "nome": "Sankhya",
  "faixas": [
   0,
   1,
   2
  ],
  "porte": "Pequeno e médio no Brasil",
  "prazo": "2 a 6 meses",
  "custo": "$$",
  "fiscal": "Nativo",
  "custom": "Média",
  "ia": "BIA e um agente de implantação (Deploy Agent)",
  "melhor": "Médias empresas que querem implantar rápido com fiscal nativo",
  "atencao": "Menos indicado para operação fora do Brasil"
 },
 {
  "id": "odoo",
  "nome": "Odoo",
  "faixas": [
   0,
   1,
   2
  ],
  "porte": "Pequeno e médio",
  "prazo": "1 a 6 meses",
  "custo": "$ a $$",
  "fiscal": "Por módulos da comunidade e parceiros, com maturidade variável",
  "custom": "Muito alta: código aberto",
  "ia": "App de IA com agentes configuráveis",
  "melhor": "Quem quer começar barato e personalizar muito",
  "atencao": "O fiscal brasileiro é o ponto a validar antes de tudo"
 },
 {
  "id": "tailor",
  "nome": "Sistema sob medida (tailor-made)",
  "faixas": [
   0,
   1,
   2,
   3,
   4,
   5
  ],
  "destaque": true,
  "porte": "Qualquer porte com processo próprio",
  "prazo": "Semanas, construído por agentes",
  "custo": "Por projeto, sem licença por usuário",
  "fiscal": "Integra um emissor fiscal homologado",
  "custom": "Total: o sistema segue o seu processo",
  "ia": "Agentes lançam, conferem e geram os relatórios. A equipe revisa e aprova",
  "melhor": "Empresa cujo jeito de vender, comprar e entregar é o diferencial, e que hoje completa o ERP com planilhas",
  "atencao": "Definir desde o início quem mantém. Código e dados ficam em nome da empresa"
 }
];
export const AG_COLS: [string, string][] = [["conecta", "Como o agente se conecta"], ["consultar", "Consultar dados"], ["lancar", "Criar e alterar registros"], ["relatorios", "Rodar relatórios e buscas"], ["proprias", "Ações próprias da empresa"], ["permissoes", "Permissões"]];
export const AG_LEGENDA: [string, string][] = [["Pronto", "conector oficial: o agente usa sem programar nada"], ["Por integração", "dá para fazer pela API, mas alguém precisa construir a ponte entre o agente e o ERP"], ["Lançado, confirmar escopo", "o fornecedor lançou; confirme no seu ambiente quais processos já estão liberados"]];
export const AGENTE: Record<string, Record<string, string>> = {
 "netsuite": {
  "conecta": "Conector MCP oficial (AI Connector Service) para Claude, ChatGPT e outros",
  "consultar": "Pronto",
  "lancar": "Pronto",
  "relatorios": "Pronto: buscas salvas, relatórios e SuiteQL",
  "proprias": "Pronto: ferramentas próprias criadas por script",
  "permissoes": "Pelo papel do usuário no NetSuite"
 },
 "s4": {
  "conecta": "APIs OData publicadas pela SAP. O Joule usa MCP para chamar ferramentas de fora",
  "consultar": "Por integração",
  "lancar": "Por integração",
  "relatorios": "Por integração",
  "proprias": "Por integração",
  "permissoes": "Pela autorização SAP do usuário da integração"
 },
 "b1": {
  "conecta": "API Service Layer",
  "consultar": "Por integração",
  "lancar": "Por integração",
  "relatorios": "Por integração",
  "proprias": "Por integração",
  "permissoes": "Pelo usuário da integração"
 },
 "bc": {
  "conecta": "Servidor MCP oficial da Microsoft",
  "consultar": "Pronto",
  "lancar": "Pronto, depois de liberado na configuração",
  "relatorios": "Parcial: o que está publicado nas APIs",
  "proprias": "Pronto: APIs próprias viram ferramentas",
  "permissoes": "Pelo usuário no Microsoft Entra"
 },
 "protheus": {
  "conecta": "APIs REST da TOTVS e APIs próprias",
  "consultar": "Por integração",
  "lancar": "Por integração",
  "relatorios": "Por integração",
  "proprias": "Por integração",
  "permissoes": "Pelo usuário da integração"
 },
 "senior": {
  "conecta": "MCP lançado em jul/2026 para ChatGPT e Claude",
  "consultar": "Lançado, confirmar escopo",
  "lancar": "Lançado, confirmar escopo",
  "relatorios": "Lançado, confirmar escopo",
  "proprias": "A confirmar",
  "permissoes": "Mantém permissões, alçadas e regras fiscais"
 },
 "sankhya": {
  "conecta": "API de serviços da Sankhya",
  "consultar": "Por integração",
  "lancar": "Por integração",
  "relatorios": "Por integração",
  "proprias": "Por integração",
  "permissoes": "Pelo usuário da integração"
 },
 "odoo": {
  "conecta": "API externa que cobre todos os registros. MCP por módulos de terceiros",
  "consultar": "Por integração",
  "lancar": "Por integração",
  "relatorios": "Por integração",
  "proprias": "Por integração",
  "permissoes": "Pelo usuário da API"
 },
 "tailor": {
  "conecta": "Cada ação do sistema já nasce como ferramenta do agente",
  "consultar": "Pronto",
  "lancar": "Pronto",
  "relatorios": "Pronto",
  "proprias": "Pronto",
  "permissoes": "Desenhadas por perfil desde o início"
 }
};
export const PERGUNTAS: [string, string][] = [["Onde a empresa vai estar em 3 anos?", "Mais empresas, outros países, outro modelo de venda. O sistema precisa caber também no próximo passo."], ["O fiscal é nativo ou depende de parceiro?", "NF-e, SPED e a reforma tributária (CBS e IBS) não podem ficar como ajuste para depois."], ["Quanto do seu processo o sistema já faz sem personalizar?", "Cada personalização vira custo de manutenção e trava atualização."], ["O que um agente de IA externo consegue fazer no sistema?", "Consultar, lançar, alterar, rodar relatórios e executar as regras da empresa, com as permissões do usuário. É isso que tira a digitação manual da rotina."], ["Quem vai implantar e em quanto tempo?", "Peça o plano com estrutura, parâmetros, migração e testes. Implantação que começa importando planilha costuma voltar ao início."]];
