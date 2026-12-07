"use client";

import { useEffect, useRef, useState } from "react";
import { IMERSAO } from "@/lib/links";
import { Formulario, lerUtm, registrar } from "@/components/links/pagina";

/* Imersão de janeiro (/pt/imersao): registro de interesse na turma.
 * Cores: verde e bege fazem 90% do trabalho; o violeta só aparece no botão que leva ao WhatsApp.
 * Visual do site Veriddan (fundo claro, verde e dourado) com a estrutura do
 * portfólio do Leandro. O formulário é o mesmo da página de links; o lead entra
 * no Vortex com a tag "Imersão · AI Agent na indústria" e o Leandro é avisado. */

const LOGO = "https://heqrvpoebkmliwnslxpi.supabase.co/storage/v1/object/public/brand-assets/workspaces/veridian/logo.png";
const PAGINA = "/pt/imersao";
const INICIO = Date.parse("2027-01-07T00:00:00-03:00");

const COMO = [
  { n: "01", t: "Ao vivo no Zoom", d: "Três encontros, nos dias 7, 8 e 9 de janeiro. Você acompanha e pergunta em tempo real." },
  { n: "02", t: "Um projeto real", d: "Um agente de IA aplicado na indústria, construído do início ao fim, com o raciocínio de cada decisão." },
  { n: "03", t: "Certificado", d: "Certificado de participação validado por instituição americana." },
];

const PARA = [
  "Donos e sócios que querem colocar IA na operação",
  "Executivos que vão liderar a implantação de agentes",
  "Gestores de operação, compras, manutenção e qualidade",
  "Engenheiros, analistas e desenvolvedores que vão construir",
];

const NUMEROS = [
  { v: "14", t: "Produtos entregues" },
  { v: "28", t: "Agentes de IA" },
  { v: "47", t: "Workflows enterprise" },
  { v: "R$200M+", t: "Portfólio gerenciado" },
];

const FLUXO = ["Dados da operação", "AI Agent", "Sistemas da empresa", "Decisão com aprovação"];

function Seta() {
  return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>;
}

function Revela({ children, className = "", d = 0 }: { children: React.ReactNode; className?: string; d?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [ok, setOk] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOk(true); io.disconnect(); } }, { threshold: 0.15 });
    io.observe(el); return () => io.disconnect();
  }, []);
  return <div ref={ref} className={`im-rv ${ok ? "im-on" : ""} ${className}`} style={{ transitionDelay: `${d}ms` }}>{children}</div>;
}

function Faltam() {
  const [dias, setDias] = useState<number | null>(null);
  useEffect(() => {
    const calc = () => setDias(Math.max(0, Math.ceil((INICIO - Date.now()) / 86400000)));
    calc(); const t = setInterval(calc, 60000); return () => clearInterval(t);
  }, []);
  if (dias === null) return null;
  return <>{dias > 0 ? <>Faltam <b className="font-medium text-graphite">{dias} {dias === 1 ? "dia" : "dias"}</b></> : <>Turma em andamento</>}</>;
}

function Botao({ onClick, ghost = false, children }: { onClick: () => void; ghost?: boolean; children: React.ReactNode }) {
  return (
    <button type="button" onClick={onClick}
      className={`group inline-flex min-h-[52px] items-center justify-center gap-3 rounded-full px-7 text-[15px] font-medium transition-[background-color,transform,box-shadow] duration-300 active:scale-[.985] ${
        ghost ? "border border-line-2 bg-white/70 text-graphite hover:bg-white" : "im-glow bg-[#6d28ff] text-white hover:bg-[#5b1ee0]"
      }`}>
      {children}{!ghost && <span className="transition-transform duration-300 group-hover:translate-x-1"><Seta /></span>}
    </button>
  );
}

export function PaginaImersao() {
  const [utm, setUtm] = useState<Record<string, string> | null>(null);
  const [aberto, setAberto] = useState(false);

  useEffect(() => {
    const u = lerUtm();
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setUtm(u);
    registrar("view", u, PAGINA);
  }, []);

  if (!utm) return <div className="min-h-[100svh] bg-[#f3f0e7]" />;
  if (aberto) return <Formulario s={IMERSAO} utm={utm} onSair={() => { setAberto(false); window.scrollTo({ top: 0 }); }} />;

  const abrir = (onde: string) => { registrar(`clique:${onde}`, utm, PAGINA); setAberto(true); };
  const verComo = () => document.getElementById("como")?.scrollIntoView({ behavior: "smooth" });

  return (
    <div className="relative min-h-[100svh] overflow-x-hidden bg-[#f3f0e7] text-graphite">
      {/* fundo: grade fina + luz verde e dourada */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[1100px] [background-image:linear-gradient(var(--color-line)_1px,transparent_1px),linear-gradient(90deg,var(--color-line)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_80%_70%_at_50%_0%,#000_30%,transparent_75%)] opacity-70" />
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(900px_520px_at_85%_-5%,rgba(15,93,69,.13),transparent_60%),radial-gradient(700px_420px_at_0%_40%,rgba(15,93,69,.07),transparent_60%)]" />

      {/* topo */}
      <header className="fixed inset-x-0 top-0 z-30 border-b border-line bg-[#f3f0e7]/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:px-8">
          <a href="/pt" className="flex items-center gap-2.5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={LOGO} alt="Veriddan" className="h-8 w-8 object-contain" />
            <span className="leading-none">
              <b className="block font-cormorant text-[16px] font-medium tracking-[.28em]">VERIDDAN</b>
              <small className="mt-1 block font-mono text-[9px] uppercase tracking-[.3em] text-green-2">AI Studio &amp; Ventures</small>
            </span>
          </a>
          <button type="button" onClick={() => abrir("topo")} className="im-glow-sm rounded-full bg-[#6d28ff] px-4 py-2 text-[13.5px] font-medium text-white transition-colors hover:bg-[#5b1ee0]">Quero participar</button>
        </div>
      </header>

      <main className="relative z-10">
        {/* hero */}
        <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-16 pt-28 md:px-8 md:pt-36 lg:grid-cols-[1.1fr_.9fr]">
          <div>
            <Revela>
              <span className="inline-flex items-center gap-2.5 font-mono text-[11px] font-medium uppercase tracking-[.22em] text-green-2">
                <span className="im-dot h-1.5 w-1.5 rounded-full bg-green-2" />Imersão ao vivo · 7, 8 e 9 de janeiro
              </span>
            </Revela>
            <Revela d={80}>
              <h1 className="mt-5 font-cormorant text-[44px] font-normal leading-[1.02] tracking-[-.02em] sm:text-[58px] lg:text-[70px]">
                Projeto real de <em className="text-green-2">AI Agent</em> na <em className="text-green-2">indústria</em>.
              </h1>
            </Revela>
            <Revela d={160}>
              <p className="mt-6 max-w-[34ch] text-[18px] leading-[1.55] text-text sm:text-[20px]">Comece o ano preparado para essa nova era.</p>
            </Revela>
            <Revela d={240}>
              <p className="mt-5 font-mono text-[11px] uppercase tracking-[.18em] text-muted">Zoom · 3 dias · Certificado validado por instituição americana</p>
            </Revela>
            <Revela d={320} className="mt-9 flex flex-wrap items-center gap-3">
              <Botao onClick={() => abrir("hero")}>Quero ser contatado no WhatsApp</Botao>
              <Botao ghost onClick={verComo}>Como funciona</Botao>
            </Revela>
            <Revela d={400}>
              <p className="mt-5 flex items-center gap-2 text-[13.5px] text-muted"><span className="h-1.5 w-1.5 rounded-full bg-green-2" /><Faltam /> · registro de interesse na turma</p>
            </Revela>
          </div>

          {/* visual: o agente rodando */}
          <Revela d={200}>
            <div className="relative mx-auto w-full max-w-[460px]">
              <div aria-hidden className="absolute -inset-6 rounded-[36px] bg-[radial-gradient(circle_at_50%_40%,rgba(15,93,69,.16),transparent_70%)]" />
              <div className="absolute -right-3 -top-3 hidden h-full w-full rotate-[3deg] rounded-[26px] border border-line bg-white/50 sm:block" />
              <div className="relative overflow-hidden rounded-[26px] border border-line bg-white shadow-[0_40px_80px_-40px_rgba(11,74,55,.45)]">
                <div className="flex items-center gap-2 border-b border-line bg-soft px-4 py-3">
                  <span className="h-2.5 w-2.5 rounded-full bg-line-2" /><span className="h-2.5 w-2.5 rounded-full bg-line-2" /><span className="h-2.5 w-2.5 rounded-full bg-line-2" />
                  <span className="ml-3 font-mono text-[10.5px] tracking-[.12em] text-muted">ai-agent · industria</span>
                  <span className="ml-auto flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[.14em] text-green-2"><span className="im-dot h-1.5 w-1.5 rounded-full bg-green-2" />ao vivo</span>
                </div>
                <div className="relative px-6 py-7">
                  <div aria-hidden className="absolute bottom-10 left-[39px] top-10 w-px bg-line" />
                  <div aria-hidden className="im-flui absolute left-[37px] top-10 h-10 w-[5px] rounded-full bg-gradient-to-b from-transparent via-green-2 to-transparent" />
                  <ol className="relative flex flex-col gap-5">
                    {FLUXO.map((f, i) => (
                      <li key={f} className="flex items-center gap-4">
                        <span className={`relative z-10 flex h-8 w-8 flex-none items-center justify-center rounded-full border font-mono text-[11px] ${i === 1 ? "border-green bg-green text-white shadow-[0_0_0_6px_rgba(15,93,69,.1)]" : "border-line-2 bg-white text-green-2"}`}>{String(i + 1).padStart(2, "0")}</span>
                        <span className={`flex-1 rounded-2xl border px-4 py-3 text-[14.5px] ${i === 1 ? "border-green/30 bg-mint font-medium text-graphite" : "border-line bg-soft text-text"}`}>{f}</span>
                      </li>
                    ))}
                  </ol>
                </div>
                <div className="flex items-center justify-between border-t border-line bg-soft px-5 py-3.5">
                  <span className="font-mono text-[10.5px] uppercase tracking-[.16em] text-muted">7 · 8 · 9 jan</span>
                  <span className="font-cormorant text-[17px] italic text-green">do início ao fim</span>
                </div>
              </div>
            </div>
          </Revela>
        </section>

        {/* faixa */}
        <section className="border-y border-line bg-white/60 backdrop-blur">
          <div className="mx-auto grid max-w-6xl grid-cols-3 divide-x divide-line px-5 md:px-8">
            {[["3", "dias ao vivo"], ["1", "projeto real"], ["EUA", "certificado validado"]].map(([v, t], i) => (
              <Revela key={t} d={i * 80} className="px-3 py-7 sm:px-6">
                <span className="block font-cormorant text-[34px] leading-none text-graphite sm:text-[44px]">{v}</span>
                <span className="mt-2 block font-mono text-[10px] uppercase tracking-[.16em] text-muted sm:text-[11px]">{t}</span>
              </Revela>
            ))}
          </div>
        </section>

        {/* como funciona */}
        <section id="como" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-20 md:px-8 md:py-28">
          <Revela><span className="font-mono text-[11px] uppercase tracking-[.22em] text-green-2">01 · Como funciona</span></Revela>
          <Revela d={80}><h2 className="mt-4 max-w-[18ch] font-cormorant text-[38px] font-normal leading-[1.05] tracking-[-.015em] sm:text-[52px]">Três dias para ver um agente <em className="text-green-2">funcionando de verdade</em>.</h2></Revela>
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {COMO.map((c, i) => (
              <Revela key={c.n} d={i * 100}>
                <div className="group h-full rounded-[24px] border border-line bg-white p-7 transition-[transform,box-shadow] duration-500 hover:-translate-y-1 hover:shadow-[0_30px_60px_-36px_rgba(11,74,55,.5)]">
                  <span className="font-mono text-[11px] tracking-[.18em] text-green-2">{c.n}</span>
                  <h3 className="mt-5 font-cormorant text-[28px] leading-[1.1] text-graphite">{c.t}</h3>
                  <p className="mt-3 text-[15px] leading-[1.6] text-text">{c.d}</p>
                  <span className="mt-6 block h-px w-10 bg-green-2 transition-[width] duration-500 group-hover:w-20" />
                </div>
              </Revela>
            ))}
          </div>
        </section>

        {/* para quem é */}
        <section className="border-y border-line bg-white/55">
          <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 md:grid-cols-[.9fr_1.1fr] md:px-8 md:py-28">
            <div>
              <Revela><span className="font-mono text-[11px] uppercase tracking-[.22em] text-green-2">02 · Para quem é</span></Revela>
              <Revela d={80}><h2 className="mt-4 font-cormorant text-[38px] font-normal leading-[1.05] tracking-[-.015em] sm:text-[52px]">Para quem vai levar IA para <em className="text-green-2">dentro da operação</em>.</h2></Revela>
            </div>
            <ul className="flex flex-col">
              {PARA.map((p, i) => (
                <Revela key={p} d={i * 80}>
                  <li className="flex items-center gap-5 border-b border-line py-5 text-[16.5px] text-graphite">
                    <span className="font-mono text-[11px] text-green-2">{String(i + 1).padStart(2, "0")}</span>{p}
                  </li>
                </Revela>
              ))}
            </ul>
          </div>
        </section>

        {/* quem conduz */}
        <section className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
          <Revela><span className="font-mono text-[11px] uppercase tracking-[.22em] text-green-2">03 · Quem conduz</span></Revela>
          <div className="mt-4 grid gap-12 lg:grid-cols-[1.1fr_.9fr]">
            <div>
              <Revela d={80}><h2 className="font-cormorant text-[38px] font-normal leading-[1.05] tracking-[-.015em] sm:text-[52px]">Leandro M. <em className="text-green-2">Mallet</em></h2></Revela>
              <Revela d={140}><p className="mt-2 font-mono text-[11px] uppercase tracking-[.18em] text-muted">Arquiteto de IA aplicada · Fundador da Veriddan AI Studio</p></Revela>
              <Revela d={200}>
                <p className="mt-7 max-w-[52ch] font-cormorant text-[24px] leading-[1.35] text-graphite"><em className="text-green-2">Não comecei em tecnologia.</em> Comecei em engenharia de energia, gerenciando portfólios de R$200M+ e liderando organizações com 180 pessoas.</p>
              </Revela>
              <Revela d={260}>
                <p className="mt-5 max-w-[60ch] text-[15.5px] leading-[1.65] text-text">Hoje lidero a 4Profit AI LLC (Delaware, EUA) e a Veriddan AI Studio. Entreguei 14 produtos com IA, do conceito à receita, e implantei um ERP de operações com 47 automações para uma empresa de engenharia com 19 obras ativas.</p>
              </Revela>
              <Revela d={320}><a href="https://portfolio.4profitai.com" target="_blank" rel="noopener" className="mt-6 inline-block text-[14.5px] font-medium text-green [background:linear-gradient(var(--color-green),var(--color-green))_0_100%/100%_1px_no-repeat] hover:[background-size:0_1px]">Ver o portfólio ↗</a></Revela>
            </div>
            <div className="grid grid-cols-2 gap-3 self-start">
              {NUMEROS.map((n, i) => (
                <Revela key={n.t} d={i * 90}>
                  <div className="rounded-[22px] border border-line bg-white px-5 py-6">
                    <span className="block font-cormorant text-[38px] leading-none text-graphite">{n.v}</span>
                    <span className="mt-2 block font-mono text-[10px] uppercase tracking-[.16em] text-muted">{n.t}</span>
                  </div>
                </Revela>
              ))}
            </div>
          </div>
        </section>

        {/* chamada final */}
        <section className="px-5 pb-28 md:px-8">
          <Revela>
            <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[32px] bg-gradient-to-br from-[#0a3d2e] via-green-3 to-green px-7 py-14 text-center text-white shadow-[0_40px_90px_-40px_rgba(11,74,55,.9)] sm:px-14 sm:py-20">
              <span aria-hidden className="im-brilho pointer-events-none absolute inset-y-0 -left-1/3 w-1/3 bg-gradient-to-r from-transparent via-white/[.12] to-transparent" />
              <span aria-hidden className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,.10),transparent_65%)]" />
              <span className="relative font-mono text-[11px] uppercase tracking-[.22em] text-white/60">7, 8 e 9 de janeiro · ao vivo no Zoom</span>
              <h2 className="relative mx-auto mt-5 max-w-[20ch] font-cormorant text-[38px] font-normal leading-[1.05] sm:text-[56px]">Comece o ano preparado para essa <em className="text-white">nova era</em>.</h2>
              <p className="relative mx-auto mt-5 max-w-[44ch] text-[15.5px] leading-[1.6] text-white/75">Registre seu interesse e o Leandro fala com você pelo WhatsApp com os detalhes da turma.</p>
              <button type="button" onClick={() => abrir("final")} className="group relative mt-9 inline-flex min-h-[54px] items-center gap-3 rounded-full px-8 text-[15px] font-medium im-glow bg-[#6d28ff] text-white hover:bg-[#5b1ee0] transition-[transform,background-color] duration-300 active:scale-[.985]">
                Quero ser contatado no WhatsApp <span className="transition-transform duration-300 group-hover:translate-x-1"><Seta /></span>
              </button>
            </div>
          </Revela>
          <p className="mt-10 text-center font-mono text-[11px] uppercase tracking-[.2em] text-muted">Veriddan AI Studio · studio.veriddan.com</p>
        </section>
      </main>

      {/* botão fixo no celular */}
      <div className="fixed inset-x-0 bottom-0 z-30 px-4 pb-4 pt-6 [background:linear-gradient(to_top,var(--color-studio)_55%,transparent)] md:hidden">
        <button type="button" onClick={() => abrir("fixo")} className="flex w-full items-center justify-center gap-3 rounded-full py-4 text-[15px] font-medium im-glow bg-[#6d28ff] text-white hover:bg-[#5b1ee0]">Quero ser contatado no WhatsApp <Seta /></button>
      </div>

      <style>{`
        .im-glow{box-shadow:0 0 0 1px rgba(255,255,255,.08) inset,0 0 26px rgba(124,58,255,.45),0 14px 34px -12px rgba(109,40,255,.7);animation:im-glow 3.2s ease-in-out infinite}
        .im-glow:hover{box-shadow:0 0 0 1px rgba(255,255,255,.1) inset,0 0 40px rgba(124,58,255,.6),0 16px 40px -12px rgba(109,40,255,.8)}
        @keyframes im-glow{0%,100%{box-shadow:0 0 0 1px rgba(255,255,255,.08) inset,0 0 22px rgba(124,58,255,.38),0 14px 34px -12px rgba(109,40,255,.65)}50%{box-shadow:0 0 0 1px rgba(255,255,255,.08) inset,0 0 36px rgba(124,58,255,.58),0 14px 34px -12px rgba(109,40,255,.75)}}
        .im-glow-sm{box-shadow:0 0 18px rgba(124,58,255,.4)}
        .im-rv{opacity:0;transform:translateY(22px);filter:blur(4px);transition:opacity .9s cubic-bezier(.22,1,.36,1),transform .9s cubic-bezier(.22,1,.36,1),filter .9s}
        .im-rv.im-on{opacity:1;transform:none;filter:none}
        .im-dot{animation:im-dot 2.6s ease-in-out infinite}
        @keyframes im-dot{0%,100%{box-shadow:0 0 0 0 rgba(15,107,79,.35)}50%{box-shadow:0 0 0 6px rgba(15,107,79,0)}}
        .im-flui{animation:im-flui 3.2s cubic-bezier(.45,0,.2,1) infinite}
        @keyframes im-flui{0%{transform:translateY(0);opacity:0}15%{opacity:1}85%{opacity:1}100%{transform:translateY(190px);opacity:0}}
        .im-brilho{animation:im-brilho 7s cubic-bezier(.4,0,.2,1) infinite}
        @keyframes im-brilho{0%{transform:translateX(0) skewX(-18deg)}25%,100%{transform:translateX(450%) skewX(-18deg)}}
        @media (prefers-reduced-motion: reduce){.im-rv{opacity:1;transform:none;filter:none;transition:none}.im-dot,.im-flui,.im-brilho,.im-glow{animation:none}}
      `}</style>
    </div>
  );
}
