"use client";

import { useEffect, useRef, useState } from "react";
import { Guia } from "@/components/skills/guia-stack-startup";

/* Guia de implantação do SuperAgent (post do LinkedIn de 04/12/2026, "Comenta SuperAgent").
 * Junta a arquitetura (arte do post), o passo a passo nos três lugares, as skills
 * (self-learning-agent e governance-agent) e o guia da stack. Tudo aparece depois do
 * e-mail: POST /api/skills grava o lead no Vortex. */

const SLUG = "superagent";
const CHAVE = "veriddan-skill-" + SLUG;
const LOGO = "/assets/logos/veriddan-mark.png";
const ARTE = "/skills/superagent.png";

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

const H2 = ({ n, children }: { n: number; children: React.ReactNode }) => (
  <h2 className="mt-14 font-cormorant text-[34px] leading-tight text-graphite"><span className="text-green">{n}.</span> {children}</h2>
);
const P = ({ children }: { children: React.ReactNode }) => <p className="mt-3 text-[15.5px] leading-relaxed text-text">{children}</p>;

function Bloco({ titulo, tag, children }: { titulo: string; tag?: string; children: React.ReactNode }) {
  return (
    <div className="mt-5 rounded-3xl border border-line bg-surface p-5 sm:p-6">
      <div className="flex flex-wrap items-baseline gap-x-3">
        <h3 className="text-[17px] font-medium text-graphite">{titulo}</h3>
        {tag && <span className="text-[14px] text-green">{tag}</span>}
      </div>
      <div className="mt-2 text-[15px] leading-relaxed text-text">{children}</div>
    </div>
  );
}

const INSTALAR = {
  mac: "curl -fsSL https://claude.ai/install.sh | bash",
  windows: "irm https://claude.ai/install.ps1 | iex",
};
const CODEX = "npm install -g @openai/codex";
const SELF = "npx skills add leandromaiam-code/self-learning-agent";
const SELF_PLANO = "node ~/.claude/skills/self-learning-agent/scripts/learn.js plan";
const GOV = {
  mac: "git clone https://github.com/leandromaiam-code/governance-agent /tmp/governance-agent && mkdir -p ~/.claude/skills && cp -r /tmp/governance-agent/governance-agent ~/.claude/skills/",
  windows: "git clone https://github.com/leandromaiam-code/governance-agent \"$env:TEMP\\governance-agent\"; New-Item -ItemType Directory -Force \"$HOME\\.claude\\skills\" | Out-Null; Copy-Item -Recurse -Force \"$env:TEMP\\governance-agent\\governance-agent\" \"$HOME\\.claude\\skills\\\"",
};
const CONTEXTO = "Crie o CLAUDE.md desta pasta com o contexto da empresa: o que vendemos, quem são os clientes, como falamos com eles, as regras que nunca podem ser quebradas e onde ficam os sistemas e os acessos. Me pergunte o que faltar.";

function Implantacao() {
  const [so, setSo] = useState<"mac" | "windows">("mac");
  useEffect(() => { if (/Win/i.test(navigator.userAgent)) setSo("windows"); }, []);
  return (
    <>
      <section className="mx-auto max-w-3xl px-5 sm:px-8">
        <div className="flex gap-2" role="group" aria-label="Sistema">
          {(["mac", "windows"] as const).map((s) => (
            <button key={s} type="button" aria-pressed={so === s} onClick={() => setSo(s)}
              className={`rounded-full px-4 py-2.5 text-[14px] ${so === s ? "bg-green-3 text-white" : "border border-line bg-surface text-text"}`}>
              {s === "mac" ? "Mac e Linux" : "Windows (PowerShell)"}
            </button>
          ))}
        </div>

        <H2 n={1}>A arquitetura</H2>
        <P>O agente roda em três lugares. No centro dele ficam o contexto da empresa, as skills e a memória. Por baixo, as ferramentas que ele usa para trabalhar.</P>
        <ul className="mt-4 space-y-2 text-[15.5px] leading-relaxed text-text">
          <li><b className="text-graphite">Computador:</b> o mais poderoso. Roda comandos, mexe nos arquivos e usa o navegador.</li>
          <li><b className="text-graphite">Nuvem:</b> um servidor ligado 24 horas, que continua trabalhando com o computador desligado e pode fazer parte do fluxo dos seus próprios sistemas.</li>
          <li><b className="text-graphite">Celular:</b> você pede e acompanha os dois de onde estiver.</li>
          <li><b className="text-graphite">Reserva:</b> o Codex fica instalado nos três lugares. Se um parar, o outro assume.</li>
        </ul>

        <H2 n={2}>No computador</H2>
        <Bloco titulo="Claude Code" tag="o agente principal">
          Instale pelo terminal. Depois abra o terminal na pasta da empresa ou do projeto, digite <code className="font-mono">claude</code> e entre na sua conta.
          <Codigo texto={INSTALAR[so]} />
        </Bloco>
        <Bloco titulo="Codex" tag="a reserva">
          Precisa do Node 18 ou mais novo. Depois de instalar, digite <code className="font-mono">codex</code> e entre na sua conta da OpenAI.
          <Codigo texto={CODEX} />
        </Bloco>

        <H2 n={3}>Na nuvem</H2>
        <P>Um servidor Linux pequeno resolve (4 GB de memória já atendem). Instale lá os mesmos dois, entre na conta e deixe a sessão rodando dentro do tmux, para ela continuar viva depois que você fechar a conexão.</P>
        <Bloco titulo="Servidor ligado 24 horas" tag="Linux">
          <Codigo texto={INSTALAR.mac} />
          <Codigo texto="claude auth login" />
          <Codigo texto="tmux new -s agent" />
          <Codigo texto='claude --remote-control "nuvem"' />
          <p className="mt-3">É aqui que entram as rotinas que não podem depender do seu computador: relatórios da manhã, conferências de sistema, respostas a eventos dos seus próprios sistemas.</p>
        </Bloco>

        <H2 n={4}>No celular</H2>
        <P>Abra o Claude Code com o Remote Control ligado, no computador e no servidor. As sessões aparecem no app do Claude no celular, e você conversa com elas de lá.</P>
        <Codigo texto='claude --remote-control "computador"' />

        <H2 n={5}>O Agent: contexto, skills e memória</H2>
        <Bloco titulo="Contexto" tag="a empresa, os clientes e as regras">
          O Claude Code lê o arquivo CLAUDE.md da pasta em toda conversa. Peça para ele criar o seu:
          <Codigo texto={CONTEXTO} />
        </Bloco>
        <Bloco titulo="Skills padrão" tag="superpowers e find-skills">
          O superpowers dá ao agente um método de trabalho (planejar, testar, revisar antes de dizer que terminou). Instale dentro do Claude Code:
          <Codigo texto="/plugin install superpowers@claude-plugins-official" />
          <p className="mt-3">O find-skills procura uma skill pronta quando aparece uma tarefa nova. No terminal:</p>
          <Codigo texto="npx skills add vercel-labs/skills --skill find-skills" />
        </Bloco>
        <Bloco titulo="self-learning-agent" tag="aprende com cada tarefa">
          Lê as suas sessões, transforma o trabalho que se repete em skills testadas e mantém a memória certa. Roda local, na sua assinatura, sem chave de API.
          <Codigo texto={SELF} />
          <p className="mt-3">Para ver o que ele faria, sem alterar nada:</p>
          <Codigo texto={SELF_PLANO} />
          <a href="https://github.com/leandromaiam-code/self-learning-agent" target="_blank" rel="noopener noreferrer" className="mt-3 inline-block py-1.5 text-[14px] text-green underline decoration-green/30 underline-offset-4 hover:decoration-green">Código e instruções no GitHub</a>
        </Bloco>
        <Bloco titulo="governance-agent" tag="regras e limites">
          Define o que o agente pode fazer sozinho, o que precisa de aprovação e de quem, antes de qualquer ação que sai para fora: enviar, cobrar, pagar, publicar, apagar.
          <Codigo texto={GOV[so]} />
          <p className="mt-3">Depois, no Claude Code:</p>
          <Codigo texto="/governance-agent" />
          <a href="https://github.com/leandromaiam-code/governance-agent" target="_blank" rel="noopener noreferrer" className="mt-3 inline-block py-1.5 text-[14px] text-green underline decoration-green/30 underline-offset-4 hover:decoration-green">Código e instruções no GitHub</a>
        </Bloco>
        <Bloco titulo="Memória" tag="o que já foi feito e decidido">
          O self-learning-agent cuida dela: guarda as decisões e as correções e conserta a nota que ficou velha, para o agente não repetir o mesmo erro.
        </Bloco>

        <H2 n={6}>As ferramentas</H2>
        <P>A camada dev e as integrações: para que serve cada ferramenta, por que você precisa dela e o comando para ligar no Claude Code.</P>
      </section>
      <div className="mt-6"><Guia /></div>
      <section className="mx-auto max-w-3xl px-5 pb-24 sm:px-8">
        <div className="rounded-[28px] bg-[#0f1714] p-6 text-white sm:p-8">
          <h2 className="font-cormorant text-[30px] leading-tight">Quer isso rodando na sua empresa?</h2>
          <p className="mt-2 text-[15px] leading-relaxed text-white/80">Implantamos o SuperAgent com o contexto, as regras e os sistemas da sua empresa.</p>
          <a href="/pt/links" className="mt-5 inline-block rounded-full bg-white px-6 py-3.5 text-[15px] font-medium text-graphite hover:bg-white/90">Falar com a Veriddan</a>
        </div>
      </section>
    </>
  );
}

export function SuperAgent() {
  const [email, setEmail] = useState("");
  const [nome, setNome] = useState("");
  const [zap, setZap] = useState("");
  const li = useRef("");
  const [hp, setHp] = useState("");
  const [enviando, setEnviando] = useState(false);
  const [erro, setErro] = useState("");
  const [liberado, setLiberado] = useState(false);
  const ig = useRef("");
  const utm = useRef<Record<string, string>>({});

  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    ig.current = (q.get("ig") || (/instagram/i.test(q.get("utm_source") || "") ? q.get("utm_content") : "") || "").slice(0, 40);
    li.current = (q.get("li") || "").slice(0, 160);
    for (const k of ["utm_source", "utm_medium", "utm_campaign"]) { const v = q.get(k); if (v) utm.current[k] = v.slice(0, 120); }
    if (!utm.current.utm_source && ig.current) { utm.current.utm_source = "instagram"; utm.current.utm_medium = "direct"; utm.current.utm_campaign = "skill-" + SLUG; }
    try { if (localStorage.getItem(CHAVE)) setLiberado(true); } catch {}
    registrar("view", utm.current);
  }, []);

  async function enviar(e: React.FormEvent) {
    e.preventDefault();
    setErro("");
    if (!nome.trim() || zap.replace(/\D/g, "").length < 10) { setErro("Preencha o nome e o WhatsApp com DDD."); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) { setErro("Confira o e-mail."); return; }
    setEnviando(true);
    const r = await fetch("/api/skills", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ skill: SLUG, email: email.trim(), nome: nome.trim(), whatsapp: zap.trim(), li: li.current, ig: ig.current, utm: utm.current, referrer: document.referrer || "", website: hp }),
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
      <section className="mx-auto max-w-3xl px-5 pb-8 pt-4 sm:px-8 lg:pt-10">
        <h1 className="font-cormorant text-[42px] leading-[1.04] tracking-[-0.015em] text-graphite sm:text-[56px]">SuperAgent: o guia de implantação</h1>
        <p className="mt-5 max-w-[58ch] text-[17px] leading-[1.6] text-text">A arquitetura de IA que usamos todos os dias e implantamos nos projetos dos nossos clientes, com o passo a passo, as skills e o comando de cada ferramenta.</p>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={ARTE} alt="Arquitetura do SuperAgent: computador, nuvem e celular ligados ao Agent, com contexto, skills e memória, a camada dev e as integrações" width={1080} height={1350}
          className={`mt-8 w-full rounded-[28px] border border-line ${liberado ? "" : "max-h-[520px] object-cover object-top"}`} />
      </section>
      {liberado ? <Implantacao /> : (
        <section className="mx-auto max-w-3xl px-5 pb-20 sm:px-8">
          <form onSubmit={enviar} className="rounded-[28px] border border-line bg-surface p-6 sm:p-8">
            <h2 className="font-cormorant text-[30px] leading-tight text-graphite">Receba o guia</h2>
            <p className="mt-2 text-[15px] text-text">Deixe seus dados e ele abre aqui, na hora: a arquitetura, a instalação nos três lugares, as skills self-learning-agent e governance-agent e o guia das ferramentas.</p>
            <label className="mt-5 block">
              <span className="mb-2 block text-[14px] text-text">Nome</span>
              <input autoComplete="name" required value={nome} onChange={(e) => setNome(e.target.value)} placeholder="Seu nome"
                className="block w-full rounded-2xl border border-line bg-white px-5 py-4 text-[16px] text-graphite outline-none focus:border-green focus:shadow-[0_0_0_5px_rgba(15,93,69,.08)]" />
            </label>
            <label className="mt-3 block">
              <span className="mb-2 block text-[14px] text-text">WhatsApp</span>
              <input type="tel" inputMode="tel" autoComplete="tel" required value={zap} onChange={(e) => setZap(e.target.value)} placeholder="(11) 99999-9999"
                className="block w-full rounded-2xl border border-line bg-white px-5 py-4 text-[16px] text-graphite outline-none focus:border-green focus:shadow-[0_0_0_5px_rgba(15,93,69,.08)]" />
            </label>
            <label className="mt-3 block">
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
