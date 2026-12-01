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

type Item = { nome: string; papel: string; como: string; comando?: string; windows?: string };
const BASE: Item[] = [
  { nome: "Claude Code", papel: "Escreve o código", como: "Instale, abra o terminal na pasta do projeto, digite claude e entre na sua conta.", comando: "curl -fsSL https://claude.ai/install.sh | bash", windows: "irm https://claude.ai/install.ps1 | iex" },
  { nome: "GitHub", papel: "Guarda todas as versões", como: "Instale a ferramenta oficial do GitHub e depois rode gh auth login. O Claude Code passa a usá-la sozinho.", comando: "brew install gh", windows: "winget install --id GitHub.cli" },
  { nome: "Supabase", papel: "Banco de dados e backend", como: "Ele cria tabelas, roda consultas e lê os logs do projeto.", comando: http("supabase", "https://mcp.supabase.com/mcp") },
];
const RESTO: Item[] = [
  { nome: "Vercel", papel: "Coloca o app no ar", como: "Adicione no primeiro deploy. Ele acompanha as publicações e lê os erros.", comando: http("vercel", "https://mcp.vercel.com") },
  { nome: "Namecheap", papel: "Domínio", como: "A compra é no site. Depois aponte os nameservers para a Cloudflare: daí em diante o Claude Code cuida do DNS por lá." },
  { nome: "Cloudflare", papel: "DNS", como: "Adicione quando comprar o domínio.", comando: http("cloudflare", "https://mcp.cloudflare.com/mcp") },
  { nome: "Clerk", papel: "Logins", como: "Adicione quando o app precisar de contas. Ele traz os exemplos certos para o seu código.", comando: http("clerk", "https://mcp.clerk.com/mcp") },
  { nome: "Stripe", papel: "Pagamentos", como: "Adicione na hora de cobrar. No login, escolha o modo de teste e só depois vá para o real.", comando: http("stripe", "https://mcp.stripe.com") },
  { nome: "Resend", papel: "E-mails", como: "Adicione quando o app for mandar e-mail. Verifique o seu domínio no painel.", comando: http("resend", "https://mcp.resend.com/mcp") },
  { nome: "Sentry", papel: "Erros", como: "Adicione com os primeiros usuários. Ele lê o erro e já sugere a correção.", comando: http("sentry", "https://mcp.sentry.dev/mcp") },
  { nome: "PostHog", papel: "Analytics", como: "Adicione com os primeiros usuários, para ver o que eles usam.", comando: http("posthog", "https://mcp.posthog.com/mcp") },
  { nome: "Upstash", papel: "Redis", como: "Adicione quando precisar de cache, filas ou limite de uso.", comando: http("upstash", "https://mcp.upstash.com/mcp") },
  { nome: "Pinecone", papel: "Busca com IA", como: "Adicione se o app tiver busca por significado. Troque SUA_CHAVE pela chave do painel do Pinecone.", comando: "claude mcp add --scope user pinecone --env PINECONE_API_KEY=SUA_CHAVE '--' npx -y @pinecone-database/mcp", windows: "claude mcp add --scope user pinecone --env PINECONE_API_KEY=SUA_CHAVE '--' cmd /c npx -y @pinecone-database/mcp" },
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
      <p className="mt-2 text-[14.5px] leading-relaxed text-text">{item.como}</p>
      {cmd && <Codigo texto={cmd} />}
    </li>
  );
}

function Guia() {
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
      <p className="mt-2 text-[15px] leading-relaxed text-text">Abra o Claude Code, digite o comando abaixo, escolha a ferramenta e clique em autenticar. O navegador abre e você entra na sua conta. Repita a cada ferramenta nova. Só o Pinecone não precisa, porque já usa a chave.</p>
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
      body: JSON.stringify({ skill: SLUG, email: email.trim(), ig: ig.current, utm: utm.current, website: hp }),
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
        <p className="mt-5 max-w-[56ch] text-[17px] leading-[1.6] text-text">O comando de cada ferramenta do post, a ordem certa para ligar e o pedido para testar se tudo conectou.</p>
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
