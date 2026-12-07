"use client";

import { useEffect, useRef, useState } from "react";

/* Guia do reel "Comente STARTUP" de 01/12/2026: como conectar a stack no Claude Code.
 * O guia aparece depois do e-mail (POST /api/skills grava o lead no Vortex). */

const SLUG = "guia-stack-startup";
const CHAVE = "veriddan-skill-" + SLUG;
const LOGO = "/assets/logos/veriddan-mark.png";

function registrar(evento: string, utm: Record<string, string>) {
  try {
    fetch("https://vortex.4profitai.com/api/capture/page-event", {
      method: "POST", keepalive: true, headers: { "Content-Type": "text/plain" },
      body: JSON.stringify({ event: ("skill:" + SLUG + ":" + evento).slice(0, 60), company: "veridian-ai-studio", page_path: "/skills/" + SLUG, referrer: document.referrer || undefined, ...utm }),
    }).catch(() => {});
  } catch {}
}

function Copiar({ texto }: { texto: string }) {
  const [ok, setOk] = useState(false);
  return (
    <button type="button"
      onClick={() => { navigator.clipboard?.writeText(texto).then(() => { setOk(true); setTimeout(() => setOk(false), 1600); }).catch(() => {}); }}
      className="shrink-0 rounded-full border border-white/20 px-3.5 py-2 text-[12.5px] text-white/85 transition-colors hover:border-white/50 hover:text-white">
      {ok ? "Copiado" : "Copiar"}
    </button>
  );
}

function Codigo({ texto }: { texto: string }) {
  return (
    <div className="mt-3 flex min-w-0 items-center gap-3 rounded-2xl bg-[#0f1714] px-4 py-3">
      <code className="min-w-0 flex-1 whitespace-pre-wrap break-words font-mono text-[12.5px] leading-6 text-white/95">{texto}</code>
      <Copiar texto={texto} />
    </div>
  );
}

const http = (nome: string, url: string) => `claude mcp add --scope user --transport http ${nome} ${url}`;

type Item = { nome: string; site: string; serve: string; precisa: string; papel: string; como: string; comando?: string; windows?: string };
const BASE: Item[] = [
  { nome: "Claude Code", site: "https://claude.com/product/claude-code", serve: "É o agente de programação da Anthropic. Ele entende o seu código inteiro, edita os arquivos, roda os comandos e testa o que fez.", precisa: "É quem constrói o produto. Você descreve em português o que o app precisa fazer, e as outras 12 ferramentas são ligadas nele para que faça o trabalho completo, e não só escreva código.", papel: "Escreve o código", como: "Instale, abra o terminal na pasta do projeto, digite claude e entre na sua conta.", comando: "curl -fsSL https://claude.ai/install.sh | bash", windows: "irm https://claude.ai/install.ps1 | iex" },
  { nome: "GitHub", site: "https://docs.github.com/en/get-started/start-your-journey/about-github-and-git", serve: "Guarda o seu projeto na nuvem e registra o histórico de tudo o que mudou, em cima do Git, que controla as versões.", precisa: "Se o agente quebrar algo, você volta para a versão que funcionava. Também é de onde a Vercel pega o código para publicar, e onde um sócio ou programador entra depois.", papel: "Guarda todas as versões", como: "Instale a ferramenta oficial do GitHub e depois rode gh auth login. O Claude Code passa a usá-la sozinho.", comando: "brew install gh", windows: "winget install --id GitHub.cli" },
  { nome: "Supabase", site: "https://supabase.com", serve: "É o backend do app, montado sobre um banco Postgres: guarda os dados e já traz login, arquivos, tempo real e as APIs que o app usa para ler e gravar.", precisa: "Sem banco, o app esquece tudo quando a pessoa fecha a tela. Clientes, pedidos e mensagens ficam aqui. Ligado ao Claude Code, ele cria as tabelas e descobre por que um dado não apareceu.", papel: "Banco de dados e backend", como: "Crie o projeto em supabase.com, rode o comando e faça o login da etapa 2.", comando: http("supabase", "https://mcp.supabase.com/mcp") },
];
const RESTO: Item[] = [
  { nome: "Vercel", site: "https://vercel.com/docs", serve: "Pega o código e publica na internet. Cada publicação ganha um endereço próprio, então você confere antes de ir para o ar.", precisa: "Até aqui o app só existe no seu computador. É a Vercel que dá o link que o cliente abre. Ligada ao Claude Code, ele vê por que uma publicação falhou e corrige.", papel: "Coloca o app no ar", como: "Ligue quando for publicar a primeira versão: crie a conta, rode o comando e faça o login.", comando: http("vercel", "https://mcp.vercel.com") },
  { nome: "Namecheap", site: "https://www.namecheap.com/domains/", serve: "É onde você registra o domínio, o endereço do seu site (suastartup.com).", precisa: "O domínio é a sua marca na internet. Sem ele, o cliente recebe um link genérico e você não consegue mandar e-mail com o nome da empresa.", papel: "Domínio", como: "A compra é no site. Depois aponte os nameservers para a Cloudflare: daí em diante o Claude Code cuida do DNS por lá." },
  { nome: "Cloudflare", site: "https://developers.cloudflare.com/dns/", serve: "Cuida do DNS: os registros que dizem para onde o seu domínio aponta, tanto o site quanto o e-mail.", precisa: "Comprar o domínio não liga ele a nada. É aqui que suastartup.com passa a abrir o app da Vercel e a autorizar os e-mails do Resend. Ligada ao Claude Code, ele cria esses registros por você.", papel: "DNS", como: "Ligue quando comprar o domínio: crie a conta, adicione o domínio, rode o comando e faça o login.", comando: http("cloudflare", "https://mcp.cloudflare.com/mcp") },
  { nome: "Clerk", site: "https://clerk.com", serve: "É a camada de usuários do app: cadastro, login e perfil com telas prontas, e também equipes, convites e permissões.", precisa: "Sem login, o app não sabe quem é quem, e um cliente poderia ver os dados do outro. Fazer isso do zero é demorado e arriscado. Se o login do Supabase já bastar, pode pular esta.", papel: "Logins", como: "Ligue quando o app precisar de contas: crie a aplicação no Clerk e rode o comando. Ele dá ao Claude Code os exemplos oficiais.", comando: http("clerk", "https://mcp.clerk.com/mcp") },
  { nome: "Stripe", site: "https://stripe.com/payments", serve: "Recebe os pagamentos: tela de cobrança pronta, cartão e outros meios, com proteção contra fraude.", precisa: "É como a startup passa a faturar. O dado do cartão fica com a Stripe, e não no seu app. Ligada ao Claude Code, ele cria os produtos, os preços e a assinatura.", papel: "Pagamentos", como: "Ligue na hora de cobrar: rode o comando e, no login, comece pelo ambiente de teste (sandbox).", comando: http("stripe", "https://mcp.stripe.com") },
  { nome: "Resend", site: "https://resend.com", serve: "Envia os e-mails do app: boas-vindas, troca de senha, recibos, avisos e também campanhas.", precisa: "Quem esquece a senha ou acabou de pagar espera um e-mail. Ela também configura as autorizações do domínio (SPF, DKIM e DMARC), que ajudam a mensagem a não cair no spam.", papel: "E-mails", como: "Ligue quando o app for mandar e-mail: crie a conta, rode o comando, faça o login e verifique o domínio no painel.", comando: http("resend", "https://mcp.resend.com/mcp") },
  { nome: "Sentry", site: "https://docs.sentry.io/product/", serve: "Captura os erros do app no ar, agrupa os parecidos e mostra a mudança de código que provavelmente causou cada um.", precisa: "O cliente raramente avisa que deu erro: ele vai embora. O Sentry avisa você. Ligado ao Claude Code, ele lê o erro real e já corrige no lugar certo.", papel: "Erros", como: "Ligue com os primeiros usuários: crie o projeto, rode o comando e faça o login.", comando: http("sentry", "https://mcp.sentry.dev/mcp") },
  { nome: "PostHog", site: "https://posthog.com", serve: "Reúne o que as pessoas fazem no produto: páginas, cliques, gravações de tela, erros e os dados do negócio, para você perguntar e agir.", precisa: "Mostra onde o cliente desiste entre o cadastro e o pagamento. Sem isso, você decide o próximo passo no chute. Ligado ao Claude Code, você pergunta em português e ele busca a resposta.", papel: "Analytics", como: "Ligue com os primeiros usuários: crie o projeto, rode o comando e faça o login.", comando: http("posthog", "https://mcp.posthog.com/mcp") },
  { nome: "Upstash", site: "https://upstash.com", serve: "É um Redis na nuvem: guarda dados de acesso muito rápido e cobra conforme o uso.", precisa: "Serve para o app não repetir trabalho caro, como a mesma resposta de IA duas vezes, e para limitar quantas vezes cada pessoa usa, evitando que alguém estoure a sua conta.", papel: "Redis", como: "Ligue quando precisar de cache ou limite de uso: crie a conta, rode o comando e faça o login.", comando: http("upstash", "https://mcp.upstash.com/mcp") },
  { nome: "Pinecone", site: "https://docs.pinecone.io/guides/get-started/overview", serve: "É um buscador para agentes e apps de IA: encontra pelo significado e pelo texto, e não só pela palavra exata.", precisa: "Se o app vai responder com base nos documentos do seu cliente, a IA precisa achar o trecho certo antes de responder. É o Pinecone que acha. Se o app não tem isso, não precisa dela.", papel: "Busca com IA", como: "Ligue se o app tiver busca com IA: crie a conta, copie a chave e troque SUA_CHAVE no comando por ela.", comando: "claude mcp add --scope user pinecone --env PINECONE_API_KEY=SUA_CHAVE '--' npx -y @pinecone-database/mcp", windows: "claude mcp add --scope user pinecone --env PINECONE_API_KEY=SUA_CHAVE '--' cmd /c npx -y @pinecone-database/mcp" },
];
const PEDIDO = "Liste quais ferramentas você tem conectadas (GitHub, Supabase e as outras) e confirme que cada uma responde, só lendo, sem alterar nada. Depois me diga qual delas eu preciso ligar primeiro para o app que quero criar: [descreva o app em uma frase].";

function Cartao({ item, n, so }: { item: Item; n: number; so: "mac" | "windows" }) {
  const cmd = so === "windows" && item.windows ? item.windows : item.comando;
  return (
    <li className="rounded-3xl border border-line bg-surface p-5 sm:p-6">
      <div className="flex flex-wrap items-baseline gap-x-3">
        <span className="font-mono text-[12px] text-muted">{String(n).padStart(2, "0")}</span>
        <h3 className="text-[17px] font-medium text-graphite">{item.nome}</h3>
        <span className="text-[14px] text-green">{item.papel}</span>
      </div>
      <dl className="mt-4 space-y-3.5 text-[15px] leading-relaxed text-text">
        {([["Para que serve", item.serve], ["Por que a sua startup precisa", item.precisa], ["Como ligar", item.como]] as const).map(([t, d]) => (
          <div key={t}><dt className="font-medium text-graphite">{t}</dt><dd>{d}</dd></div>
        ))}
      </dl>
      {cmd && <Codigo texto={cmd} />}
      <a href={item.site} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block py-1.5 text-[14px] text-green underline decoration-green/30 underline-offset-4 hover:decoration-green">Site oficial</a>
    </li>
  );
}

export function Guia() {
  const [so, setSo] = useState<"mac" | "windows">("mac");
  useEffect(() => { if (/Win/i.test(navigator.userAgent)) setSo("windows"); }, []);
  return (
    <section id="guia" className="mx-auto max-w-3xl px-5 pb-20 sm:px-8">
      <div className="flex gap-2" role="group" aria-label="Sistema">
        {(["mac", "windows"] as const).map((s) => (
          <button key={s} type="button" aria-pressed={so === s} onClick={() => setSo(s)}
            className={`rounded-full px-4 py-2.5 text-[14px] ${so === s ? "bg-green-3 text-white" : "border border-line bg-surface text-text"}`}>
            {s === "mac" ? "Mac e Linux" : "Windows (PowerShell)"}
          </button>
        ))}
      </div>

      <h2 className="mt-10 font-cormorant text-[34px] leading-tight text-graphite">1. Comece com estas três</h2>
      <p className="mt-2 text-[15px] leading-relaxed text-text">Cole cada comando no terminal, fora do Claude Code.</p>
      <ul className="mt-5 space-y-4">{BASE.map((i, k) => <Cartao key={i.nome} item={i} n={k + 1} so={so} />)}</ul>

      <h2 className="mt-12 font-cormorant text-[34px] leading-tight text-graphite">2. Faça o login</h2>
      <p className="mt-2 text-[15px] leading-relaxed text-text">Abra o Claude Code, digite o comando abaixo, escolha a ferramenta e clique em autenticar. O navegador abre e você entra na sua conta. Repita a cada ferramenta nova. O GitHub e o Pinecone não passam por aqui: um usa o gh auth login e o outro, a chave.</p>
      <Codigo texto="/mcp" />

      <h2 className="mt-12 font-cormorant text-[34px] leading-tight text-graphite">3. Adicione o resto quando precisar</h2>
      <ul className="mt-5 space-y-4">{RESTO.map((i, k) => <Cartao key={i.nome} item={i} n={k + 4} so={so} />)}</ul>

      <h2 className="mt-12 font-cormorant text-[34px] leading-tight text-graphite">4. Teste com este pedido</h2>
      <p className="mt-2 text-[15px] leading-relaxed text-text">Cole no Claude Code:</p>
      <Codigo texto={PEDIDO} />
    </section>
  );
}

export function GuiaStackStartup() {
  const [email, setEmail] = useState("");
  const [hp, setHp] = useState("");
  const [enviando, setEnviando] = useState(false);
  const [erro, setErro] = useState("");
  const [liberado, setLiberado] = useState(false);
  const ig = useRef("");
  const utm = useRef<Record<string, string>>({});

  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    ig.current = (q.get("ig") || "").slice(0, 40);
    for (const k of ["utm_source", "utm_medium", "utm_campaign"]) { const v = q.get(k); if (v) utm.current[k] = v.slice(0, 120); }
    if (!utm.current.utm_source && ig.current) { utm.current.utm_source = "instagram"; utm.current.utm_medium = "direct"; utm.current.utm_campaign = "skill-" + SLUG; }
    try { if (localStorage.getItem(CHAVE)) setLiberado(true); } catch {}
    registrar("view", utm.current);
  }, []);

  async function enviar(e: React.FormEvent) {
    e.preventDefault();
    setErro("");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) { setErro("Confira o e-mail."); return; }
    setEnviando(true);
    const r = await fetch("/api/skills", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ skill: SLUG, email: email.trim(), ig: ig.current, utm: utm.current, referrer: document.referrer || "", website: hp }),
    }).then((x) => x.json()).catch(() => ({ ok: false }));
    setEnviando(false);
    if (!r?.ok) { setErro("Não consegui liberar agora. Tente de novo em instantes."); return; }
    setLiberado(true);
    try { localStorage.setItem(CHAVE, "1"); } catch {}
    registrar("liberou", utm.current);
  }

  return (
    <main className="min-h-screen bg-studio text-graphite">
      <header className="mx-auto flex max-w-3xl items-center px-5 py-6 sm:px-8">
        <a href="/pt" className="flex items-center gap-2.5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={LOGO} alt="" width={28} height={28} className="h-7 w-7" />
          <span className="font-cormorant text-[21px] text-graphite">Veriddan</span>
        </a>
      </header>
      <section className="mx-auto max-w-3xl px-5 pb-10 pt-4 sm:px-8 lg:pt-10">
        <h1 className="font-cormorant text-[42px] leading-[1.04] tracking-[-0.015em] text-graphite sm:text-[56px]">A stack da sua startup dentro do Claude Code</h1>
        <p className="mt-5 max-w-[56ch] text-[17px] leading-[1.6] text-text">Para que serve cada ferramenta do post, por que a sua startup precisa dela e o comando para ligar no Claude Code.</p>
      </section>
      {liberado ? <Guia /> : (
        <section className="mx-auto max-w-3xl px-5 pb-20 sm:px-8">
          <form onSubmit={enviar} className="rounded-[28px] border border-line bg-surface p-6 sm:p-8">
            <h2 className="font-cormorant text-[30px] leading-tight text-graphite">Receba o guia</h2>
            <p className="mt-2 text-[15px] text-text">Deixe o seu e-mail e ele abre aqui, na hora.</p>
            <label className="mt-5 block">
              <span className="mb-2 block text-[14px] text-text">E-mail</span>
              <input type="email" inputMode="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="seu@email.com"
                className="block w-full rounded-2xl border border-line bg-white px-5 py-4 text-[16px] text-graphite outline-none focus:border-green focus:shadow-[0_0_0_5px_rgba(15,93,69,.08)]" />
            </label>
            <input tabIndex={-1} autoComplete="off" value={hp} onChange={(e) => setHp(e.target.value)} name="website" aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 opacity-0" />
            {erro && <p role="alert" className="mt-3 text-[14px] text-[#a33a2b]">{erro}</p>}
            <button type="submit" disabled={enviando} className="mt-4 w-full rounded-full bg-green-3 px-6 py-4 text-[15px] font-medium text-white transition-colors hover:bg-green disabled:opacity-50">
              {enviando ? "Abrindo…" : "Abrir o guia"}
            </button>
            <p className="mt-4 text-center text-[13px] text-muted">Grátis. Usamos o e-mail para mandar os próximos materiais da Veriddan.</p>
          </form>
        </section>
      )}
    </main>
  );
}
