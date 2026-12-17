"use client";

import { useEffect, useRef, useState } from "react";
import { AG_COLS, AG_LEGENDA, AGENTE, CRITERIOS, ERPS, FAIXAS, PERGUNTAS } from "./matriz-erp-dados";

/* Matriz comparativa de ERPs: material do carrossel "ERP is dead?" (comente SISTEMA, 17/12/2026).
 * A matriz abre depois do formulário (POST /api/skills grava o lead no Vortex com a faixa de faturamento).
 * Conteúdo em matriz-erp-dados.ts, gerado pelo mesmo build do PDF. */

const SLUG = "matriz-erp";
const CHAVE = "veriddan-skill-" + SLUG;
const LOGO = "/assets/logos/veriddan-mark.png";
const PDF = "/guias/matriz-comparativa-erps.pdf";
const PARTES: { titulo: string; aba: string; chaves: string[] }[] = [
  { titulo: "Porte, prazo, investimento e fiscal", aba: "Porte, prazo e fiscal", chaves: ["porte", "prazo", "custo", "fiscal", "custom"] },
  { titulo: "O que um agente de IA externo consegue fazer no ERP", aba: "O que o agente externo faz", chaves: [] },
  { titulo: "IA nativa e quando cada um faz sentido", aba: "IA nativa e indicação", chaves: ["ia", "melhor", "atencao"] },
];

function Selo({ v }: { v: string }) {
  const base = v.split(":")[0].split(",")[0];
  const cor = base === "Pronto" ? "bg-green text-white" : base === "Por integração" ? "bg-linen text-graphite" : base === "Lançado" ? "bg-[#ecdcbc] text-[#6e5426]" : "bg-line text-muted";
  let resto = v.slice(base.length).replace(/^[:,]\s*/, "").trim();
  const rotulo = base === "Lançado" ? "Lançado, confirmar escopo" : base;
  if (base === "Lançado") resto = "";
  return (
    <span>
      <span className={`inline-block whitespace-nowrap rounded-full px-2.5 py-0.5 text-[12px] font-medium ${cor}`}>{rotulo}</span>
      {resto && <span className="mt-1 block">{resto.charAt(0).toUpperCase() + resto.slice(1)}</span>}
    </span>
  );
}

function registrar(evento: string, utm: Record<string, string>) {
  try {
    fetch("https://vortex.4profitai.com/api/capture/page-event", {
      method: "POST", keepalive: true, headers: { "Content-Type": "text/plain" },
      body: JSON.stringify({ event: ("skill:" + SLUG + ":" + evento).slice(0, 60), company: "veridian-ai-studio", page_path: "/skills/" + SLUG, referrer: document.referrer || undefined, ...utm }),
    }).catch(() => {});
  } catch {}
}

const campo = "block w-full rounded-2xl border border-line bg-white px-5 py-4 text-[16px] text-graphite outline-none focus:border-green focus:shadow-[0_0_0_5px_rgba(15,93,69,.08)]";

function Matriz({ faixa }: { faixa: number }) {
  const [parte, setParte] = useState(0);
  const p = PARTES[parte];
  const agente = parte === 1;
  const cols: [string, string][] = agente ? AG_COLS : CRITERIOS.filter(([k]) => p.chaves.includes(k));
  const indicado = (f: number[]) => faixa >= 0 && f.includes(faixa);
  return (
    <section className="mx-auto max-w-6xl px-5 pb-20 sm:px-8">
      <div className="mx-auto max-w-3xl">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-green">Antes de escolher, responda</p>
        <ol className="mt-4 space-y-2.5">
          {PERGUNTAS.map(([t, d], i) => (
            <li key={t} className="flex gap-4 rounded-2xl border border-line bg-surface p-4 sm:p-5">
              <span className="mt-0.5 font-mono text-[12px] text-muted">{String(i + 1).padStart(2, "0")}</span>
              <span><span className="block text-[16px] font-medium text-graphite">{t}</span><span className="mt-1 block text-[14.5px] leading-relaxed text-text">{d}</span></span>
            </li>
          ))}
        </ol>
      </div>

      <div className="mt-14 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-green">A matriz</p>
          <h2 className="mt-2 font-cormorant text-[34px] leading-tight text-graphite">{p.titulo}</h2>
        </div>
        <a href={PDF} download="Matriz comparativa de ERPs - Veriddan.pdf" className="text-[14px] text-green underline decoration-green/30 underline-offset-4 hover:decoration-green">Baixar em PDF</a>
      </div>
      <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Parte da matriz">
        {PARTES.map((x, i) => (
          <button key={x.titulo} type="button" aria-pressed={parte === i} onClick={() => setParte(i)}
            className={`rounded-full px-4 py-2.5 text-[14px] ${parte === i ? "bg-green-3 text-white" : "border border-line bg-surface text-text"}`}>
            {x.aba}
          </button>
        ))}
      </div>
      {faixa >= 0 && <p className="mt-4 text-[14px] text-text"><span className="mr-2 inline-block h-2.5 w-2.5 rounded-full bg-green align-middle" />Marcados: costumam fazer sentido para empresas de {FAIXAS[faixa].replace("Até", "até")}.</p>}

      <div className="mt-4 overflow-x-auto rounded-3xl border border-line bg-surface">
        <table className="w-full min-w-[860px] border-collapse text-left">
          <thead>
            <tr className="bg-green-3">
              <th className="sticky left-0 z-[1] bg-green-3 px-4 py-3.5 font-mono text-[10.5px] font-medium uppercase tracking-[0.16em] text-[#d9bd86]">Sistema</th>
              {cols.map(([k, t]) => <th key={k} className="px-4 py-3.5 font-mono text-[10.5px] font-medium uppercase tracking-[0.16em] text-[#d9bd86]">{t}</th>)}
            </tr>
          </thead>
          <tbody>
            {ERPS.map((r) => (
              <tr key={r.id} className={`border-t border-line align-top ${r.destaque ? "bg-mint" : ""}`}>
                <td className={`sticky left-0 z-[1] w-[170px] px-4 py-3.5 text-[14.5px] font-medium ${r.destaque ? "bg-mint text-green-3" : "bg-surface text-graphite"}`}>
                  {indicado(r.faixas) && <span className="mr-2 inline-block h-2.5 w-2.5 rounded-full bg-green align-middle" aria-label="Indicado para o seu porte" />}
                  {r.nome}
                </td>
                {cols.map(([k]) => agente ? (
                  <td key={k} className={`px-4 py-3.5 text-[14px] leading-relaxed text-text ${k === "conecta" ? "min-w-[240px]" : k === "permissoes" ? "min-w-[180px]" : "min-w-[150px]"}`}>{k === "conecta" || k === "permissoes" ? AGENTE[r.id][k] : <Selo v={AGENTE[r.id][k]} />}</td>
                ) : (
                  <td key={k} className={`px-4 py-3.5 text-[14px] leading-relaxed ${k === "custo" ? "font-mono font-medium text-green" : "text-text"}`}>{String(r[k] ?? "")}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {agente && (
        <ul className="mt-3 space-y-1.5 text-[13.5px] leading-relaxed text-text">
          {AG_LEGENDA.map(([n, d]) => <li key={n}><Selo v={n === "Lançado, confirmar escopo" ? "Lançado" : n} /> <span className="ml-1">{d}</span></li>)}
          <li className="text-muted">Agente externo: Claude, ChatGPT ou um agente próprio da empresa operando o ERP. Toda API permite isso; a diferença é se a ponte já vem pronta ou precisa ser construída.</li>
        </ul>
      )}
      <p className="mt-3 text-[13px] leading-relaxed text-muted">Investimento relativo (licença e implantação), de $ a $$$$, e varia com usuários e escopo. Prazos típicos para escopo padrão. Recursos de IA conferidos em dezembro de 2026: confirme a versão contratada com o fornecedor. MCP é o padrão aberto que permite a assistentes como Claude e ChatGPT consultar e operar um sistema com as permissões do usuário.</p>

      <div className="mx-auto mt-14 max-w-3xl rounded-[28px] bg-green-3 p-6 text-white sm:p-8">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#d9bd86]">Próximo passo</p>
        <h2 className="mt-2 font-cormorant text-[32px] leading-tight">Quer ajuda para decidir ou implantar em dias?</h2>
        <p className="mt-3 text-[15px] leading-relaxed text-white/85">A Veriddan implanta com agentes que avaliam seus processos, desenham a estrutura, carregam os parâmetros, migram os dados e medem a qualidade do uso. Em muitos casos, recomendamos um sistema sob medida para os seus processos.</p>
        <a href="/pt/links?s=crm-erp&utm_source=matriz-erp&utm_medium=site" className="mt-6 inline-block rounded-full bg-[#b8925a] px-7 py-4 text-[15px] font-semibold text-graphite transition-opacity hover:opacity-90">QUERO AJUDA COM ERP →</a>
      </div>
    </section>
  );
}

export function MatrizErp() {
  const [email, setEmail] = useState("");
  const [nome, setNome] = useState("");
  const [zap, setZap] = useState("");
  const [faixa, setFaixa] = useState(-1);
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
    try {
      const salvo = localStorage.getItem(CHAVE);
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (salvo) { setLiberado(true); const n = Number(salvo); if (n >= 0 && n < FAIXAS.length) setFaixa(n); }
    } catch {}
    registrar("view", utm.current);
  }, []);

  async function enviar(e: React.FormEvent) {
    e.preventDefault();
    setErro("");
    if (!nome.trim() || zap.replace(/\D/g, "").length < 10) { setErro("Preencha o nome e o WhatsApp com DDD."); return; }
    if (faixa < 0) { setErro("Escolha a faixa de faturamento da empresa."); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) { setErro("Confira o e-mail."); return; }
    setEnviando(true);
    const r = await fetch("/api/skills", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ skill: SLUG, email: email.trim(), nome: nome.trim(), whatsapp: zap.trim(), faturamento: FAIXAS[faixa], li: li.current, ig: ig.current, utm: utm.current, referrer: document.referrer || "", website: hp }),
    }).then((x) => x.json()).catch(() => ({ ok: false }));
    setEnviando(false);
    if (!r?.ok) { setErro("Não consegui liberar agora. Tente de novo em instantes."); return; }
    setLiberado(true);
    try { localStorage.setItem(CHAVE, String(faixa)); } catch {}
    registrar("liberou", utm.current);
  }

  return (
    <main className="min-h-screen bg-studio text-graphite">
      <header className="mx-auto flex max-w-6xl items-center px-5 py-6 sm:px-8">
        <a href="/pt" className="flex items-center gap-2.5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={LOGO} alt="" width={28} height={28} className="h-7 w-7" />
          <span className="font-cormorant text-[21px] text-graphite">Veriddan</span>
        </a>
      </header>
      <section className="mx-auto max-w-3xl px-5 pb-10 pt-4 sm:px-8 lg:pt-10">
        <h1 className="font-cormorant text-[42px] leading-[1.04] tracking-[-0.015em] text-graphite sm:text-[56px]">Matriz comparativa de ERPs</h1>
        <p className="mt-5 max-w-[58ch] text-[17px] leading-[1.6] text-text">Oito sistemas do mercado e a opção sob medida lado a lado: porte, prazo, investimento, fiscal brasileiro, personalização e o que um agente de IA externo consegue fazer em cada sistema.</p>
      </section>
      {liberado ? <Matriz faixa={faixa} /> : (
        <section className="mx-auto max-w-3xl px-5 pb-20 sm:px-8">
          <form onSubmit={enviar} className="rounded-[28px] border border-line bg-surface p-6 sm:p-8">
            <h2 className="font-cormorant text-[30px] leading-tight text-graphite">Receba a matriz</h2>
            <p className="mt-2 text-[15px] text-text">Deixe seus dados e ela abre aqui, na hora, com o PDF para baixar.</p>
            <label className="mt-5 block">
              <span className="mb-2 block text-[14px] text-text">Nome</span>
              <input autoComplete="name" required value={nome} onChange={(e) => setNome(e.target.value)} placeholder="Seu nome" className={campo} />
            </label>
            <label className="mt-3 block">
              <span className="mb-2 block text-[14px] text-text">WhatsApp</span>
              <input type="tel" inputMode="tel" autoComplete="tel" required value={zap} onChange={(e) => setZap(e.target.value)} placeholder="(11) 99999-9999" className={campo} />
            </label>
            <label className="mt-3 block">
              <span className="mb-2 block text-[14px] text-text">Faturamento anual da empresa</span>
              <span className="relative block">
                <select required value={faixa} onChange={(e) => setFaixa(Number(e.target.value))} className={`${campo} appearance-none pr-12 ${faixa < 0 ? "text-muted" : ""}`}>
                  <option value={-1} disabled>Escolha a faixa</option>
                  {FAIXAS.map((f, i) => <option key={f} value={i}>{f}</option>)}
                </select>
                <svg aria-hidden="true" width="12" height="8" viewBox="0 0 12 8" className="pointer-events-none absolute right-5 top-1/2 -translate-y-1/2"><path d="M1 1l5 5 5-5" fill="none" stroke="#0f5d45" strokeWidth="1.6" /></svg>
              </span>
            </label>
            <label className="mt-3 block">
              <span className="mb-2 block text-[14px] text-text">E-mail</span>
              <input type="email" inputMode="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="seu@email.com" className={campo} />
            </label>
            <input tabIndex={-1} autoComplete="off" value={hp} onChange={(e) => setHp(e.target.value)} name="website" aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 opacity-0" />
            {erro && <p role="alert" className="mt-3 text-[14px] text-[#a33a2b]">{erro}</p>}
            <button type="submit" disabled={enviando} className="mt-4 w-full rounded-full bg-green-3 px-6 py-4 text-[15px] font-medium text-white transition-colors hover:bg-green disabled:opacity-50">
              {enviando ? "Abrindo…" : "Abrir a matriz"}
            </button>
            <p className="mt-4 text-center text-[13px] text-muted">Grátis. Usamos os seus dados para mandar os próximos materiais da Veriddan.</p>
          </form>
        </section>
      )}
    </main>
  );
}
