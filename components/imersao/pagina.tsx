"use client";

import { useEffect, useRef, useState } from "react";
import { IMERSAO } from "@/lib/links";
import { Formulario, lerUtm, registrar } from "@/components/links/pagina";

/* Imersão de janeiro (/pt/imersao): registro de interesse na turma.
 * Cores: verde e bege fazem 90% do trabalho; o violeta (com glow) só aparece no
 * botão que leva ao WhatsApp. Títulos em sans pesada, sem itálico.
 * O formulário é o mesmo da página de links; o lead entra no Vortex com a tag
 * "Imersão · AI Agent na indústria" e o Leandro é avisado no WhatsApp. */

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
const LOG = ["lendo os dados da operação", "cruzando com os sistemas da empresa", "montando a recomendação", "aguardando aprovação humana"];

const H = "font-sans font-semibold tracking-[-0.045em] text-graphite";
const CTA = "im-glow inline-flex items-center justify-center gap-3 rounded-full bg-[#6d28ff] font-medium text-white transition-[background-color,transform] duration-300 hover:bg-[#5b1ee0] active:scale-[.985]";

function Seta() {
  return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>;
}

function Revela({ children, className = "", d = 0 }: { children: React.ReactNode; className?: string; d?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [ok, setOk] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOk(true); io.disconnect(); } }, { threshold: 0.12 });
    io.observe(el); return () => io.disconnect();
  }, []);
  return <div ref={ref} className={`im-rv ${ok ? "im-on" : ""} ${className}`} style={{ transitionDelay: `${d}ms` }}>{children}</div>;
}

function useDias() {
  const [dias, setDias] = useState<number | null>(null);
  useEffect(() => {
    const calc = () => setDias(Math.max(0, Math.ceil((INICIO - Date.now()) / 86400000)));
    calc(); const t = setInterval(calc, 60000); return () => clearInterval(t);
  }, []);
  return dias;
}

/* Console do agente: o passo ativo anda pelo fluxo e o log escreve ao vivo. */
function Console() {
  const [passo, setPasso] = useState(0);
  useEffect(() => { const t = setInterval(() => setPasso((p) => (p + 1) % FLUXO.length), 1800); return () => clearInterval(t); }, []);
  return (
    <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-[#0b2e24] text-white shadow-[0_50px_120px_-40px_rgba(11,74,55,.8)]">
      <div className="flex items-center gap-2 border-b border-white/10 px-5 py-3.5">
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" /><span className="h-2.5 w-2.5 rounded-full bg-white/15" /><span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <span className="ml-3 font-mono text-[11px] tracking-[.12em] text-white/50">ai-agent · industria</span>
        <span className="ml-auto flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[.16em] text-[#7ee2b8]"><span className="im-dot h-1.5 w-1.5 rounded-full bg-[#7ee2b8]" />ao vivo</span>
      </div>
      <div className="grid gap-0 md:grid-cols-[1.15fr_.85fr]">
        <ol className="flex flex-col gap-3 p-5 sm:p-7">
          {FLUXO.map((f, i) => {
            const ativo = i === passo, feito = i < passo;
            return (
              <li key={f} className={`flex items-center gap-4 rounded-2xl border px-4 py-3.5 transition-[background-color,border-color,transform] duration-500 ${ativo ? "translate-x-1 border-[#7ee2b8]/50 bg-[#7ee2b8]/10" : "border-white/10 bg-white/[.03]"}`}>
                <span className={`flex h-8 w-8 flex-none items-center justify-center rounded-full font-mono text-[11px] transition-colors duration-500 ${ativo ? "bg-[#7ee2b8] text-[#0b2e24]" : feito ? "bg-white/15 text-white" : "border border-white/15 text-white/50"}`}>{feito ? "✓" : String(i + 1).padStart(2, "0")}</span>
                <span className={`text-[15px] font-medium tracking-[-0.01em] ${ativo ? "text-white" : "text-white/65"}`}>{f}</span>
                {ativo && <span className="im-barra ml-auto h-1 w-14 overflow-hidden rounded-full bg-white/10"><span className="block h-full w-1/2 rounded-full bg-[#7ee2b8]" /></span>}
              </li>
            );
          })}
        </ol>
        <div className="border-t border-white/10 p-5 font-mono text-[12px] leading-[1.9] text-white/55 sm:p-7 md:border-l md:border-t-0">
          <span className="block text-[10px] uppercase tracking-[.18em] text-white/35">log</span>
          {LOG.slice(0, passo + 1).map((l, i) => (
            <span key={l} className="im-linha block"><span className="text-[#7ee2b8]">›</span> {l}{i === passo && <span className="im-cursor ml-1 inline-block h-3 w-1.5 translate-y-0.5 bg-[#7ee2b8]" />}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

export function PaginaImersao() {
  const [utm, setUtm] = useState<Record<string, string> | null>(null);
  const [aberto, setAberto] = useState(false);
  const dias = useDias();

  useEffect(() => {
    const u = lerUtm();
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setUtm(u);
    registrar("view", u, PAGINA);
  }, []);

  if (!utm) return <div className="min-h-[100svh] bg-[#f3f0e7]" />;
  if (aberto) return <Formulario s={IMERSAO} utm={utm} onSair={() => { setAberto(false); window.scrollTo({ top: 0 }); }} />;

  const abrir = (onde: string) => { registrar(`clique:${onde}`, utm, PAGINA); setAberto(true); };
  const faltam = dias === null ? "" : dias > 0 ? `Faltam ${dias} ${dias === 1 ? "dia" : "dias"}` : "Turma em andamento";
  const cantos = [
    { v: "3", t: "dias ao vivo", c: "left-0 top-6" },
    { v: "1", t: "projeto real", c: "left-0 bottom-4" },
    { v: "EUA", t: "certificado validado", c: "right-0 top-6 text-right" },
    { v: dias === null ? "—" : String(dias), t: "dias para começar", c: "right-0 bottom-4 text-right" },
  ];

  return (
    <div className="relative min-h-[100svh] overflow-x-hidden bg-[#f3f0e7] text-graphite">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[1300px] [background-image:linear-gradient(rgba(20,24,26,.06)_1px,transparent_1px),linear-gradient(90deg,rgba(20,24,26,.06)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(ellipse_75%_60%_at_50%_10%,#000_35%,transparent_75%)]" />

      {/* topo */}
      <header className="fixed inset-x-0 top-0 z-30 border-b border-black/[.06] bg-[#f3f0e7]/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:px-8">
          <a href="/pt" className="flex items-center gap-2.5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={LOGO} alt="Veriddan" className="h-8 w-8 object-contain" />
            <span className="text-[15px] font-semibold tracking-[-0.02em]">Veriddan <span className="font-normal text-muted">AI Studio</span></span>
          </a>
          <button type="button" onClick={() => abrir("topo")} className={`${CTA} px-4 py-2 text-[13.5px]`}>Quero participar</button>
        </div>
      </header>

      <main className="relative z-10">
        {/* hero */}
        <section className="relative mx-auto max-w-6xl px-5 pt-28 text-center md:px-8 md:pt-36">
          <div className="relative">
            {cantos.map((c, i) => (
              <Revela key={c.t} d={300 + i * 90} className={`absolute hidden lg:block ${c.c}`}>
                <span className="block text-[40px] font-semibold leading-none tracking-[-0.05em] text-graphite">{c.v}</span>
                <span className="mt-1.5 block font-mono text-[10.5px] uppercase tracking-[.16em] text-muted">{c.t}</span>
              </Revela>
            ))}
            <Revela>
              <span className="inline-flex items-center gap-2.5 rounded-full border border-black/[.08] bg-white/70 px-4 py-1.5 text-[13px] font-medium text-text backdrop-blur">
                <span className="im-dot h-1.5 w-1.5 rounded-full bg-green-2" />Imersão ao vivo · 7, 8 e 9 de janeiro · Zoom
              </span>
            </Revela>
            <Revela d={80}>
              <h1 className={`${H} mx-auto mt-7 max-w-[14ch] text-[46px] leading-[.98] sm:text-[68px] lg:text-[92px]`}>
                Projeto real de <span className="text-green-2">AI Agent</span> na indústria.
              </h1>
            </Revela>
            <Revela d={160}>
              <p className="mx-auto mt-7 max-w-[30ch] text-[19px] leading-[1.5] text-text sm:text-[22px]">Comece o ano preparado para essa nova era.</p>
            </Revela>
            <Revela d={240} className="mt-10 flex flex-col items-center gap-4">
              <button type="button" onClick={() => abrir("hero")} className={`${CTA} group min-h-[58px] px-8 text-[16px]`}>
                Quero ser contatado no WhatsApp <span className="transition-transform duration-300 group-hover:translate-x-1"><Seta /></span>
              </button>
              <span className="font-mono text-[11px] uppercase tracking-[.16em] text-muted">{faltam} · certificado validado por instituição americana</span>
            </Revela>
          </div>

          {/* palco: o agente rodando */}
          <Revela d={320} className="relative mt-16 pb-20 text-left md:mt-20">
            <div aria-hidden className="pointer-events-none absolute -inset-x-10 -top-10 bottom-0 bg-[radial-gradient(60%_55%_at_50%_30%,rgba(15,107,79,.28),transparent_70%)] blur-2xl" />
            <div className="relative mx-auto max-w-4xl"><Console /></div>
          </Revela>
        </section>

        {/* como funciona */}
        <section id="como" className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
          <Revela><span className="font-mono text-[11px] uppercase tracking-[.2em] text-green-2">01 · Como funciona</span></Revela>
          <Revela d={80}><h2 className={`${H} mt-4 max-w-[16ch] text-[38px] leading-[1.02] sm:text-[56px]`}>Três dias para ver um agente <span className="text-green-2">funcionando de verdade.</span></h2></Revela>
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {COMO.map((c, i) => (
              <Revela key={c.n} d={i * 100}>
                <div className="group relative h-full overflow-hidden rounded-[26px] border border-black/[.06] bg-white p-8 transition-[transform,box-shadow] duration-500 hover:-translate-y-1.5 hover:shadow-[0_34px_70px_-36px_rgba(11,74,55,.55)]">
                  <span className="block text-[64px] font-semibold leading-none tracking-[-0.06em] text-green-2/15 transition-colors duration-500 group-hover:text-green-2/30">{c.n}</span>
                  <h3 className="mt-6 text-[24px] font-semibold tracking-[-0.03em] text-graphite">{c.t}</h3>
                  <p className="mt-3 text-[15.5px] leading-[1.6] text-text">{c.d}</p>
                </div>
              </Revela>
            ))}
          </div>
        </section>

        {/* para quem é: bloco escuro para dar contraste */}
        <section className="px-3 md:px-5">
          <div className="relative mx-auto max-w-[1400px] overflow-hidden rounded-[36px] bg-[#0b2e24] px-6 py-20 text-white md:px-16 md:py-28">
            <div aria-hidden className="pointer-events-none absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(126,226,184,.16),transparent_65%)]" />
            <div className="relative mx-auto grid max-w-6xl gap-12 md:grid-cols-[.9fr_1.1fr]">
              <div>
                <Revela><span className="font-mono text-[11px] uppercase tracking-[.2em] text-[#7ee2b8]">02 · Para quem é</span></Revela>
                <Revela d={80}><h2 className="mt-4 text-[38px] font-semibold leading-[1.02] tracking-[-0.045em] sm:text-[56px]">Para quem vai levar IA para dentro da operação.</h2></Revela>
              </div>
              <ul className="flex flex-col">
                {PARA.map((p, i) => (
                  <Revela key={p} d={i * 80}>
                    <li className="group flex items-center gap-5 border-b border-white/10 py-6 text-[17px] text-white/85 transition-colors hover:text-white">
                      <span className="font-mono text-[11px] text-[#7ee2b8]">{String(i + 1).padStart(2, "0")}</span>{p}
                      <span className="ml-auto text-white/30 transition-[transform,color] duration-300 group-hover:translate-x-1 group-hover:text-[#7ee2b8]"><Seta /></span>
                    </li>
                  </Revela>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* quem conduz */}
        <section className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
          <Revela><span className="font-mono text-[11px] uppercase tracking-[.2em] text-green-2">03 · Quem conduz</span></Revela>
          <div className="mt-4 grid gap-12 lg:grid-cols-[1.1fr_.9fr]">
            <div>
              <Revela d={80}><h2 className={`${H} text-[40px] leading-[1] sm:text-[60px]`}>Leandro M. Mallet</h2></Revela>
              <Revela d={140}><p className="mt-3 font-mono text-[11px] uppercase tracking-[.16em] text-muted">Arquiteto de IA aplicada · Fundador da Veriddan AI Studio</p></Revela>
              <Revela d={200}>
                <p className="mt-8 max-w-[34ch] text-[23px] font-medium leading-[1.35] tracking-[-0.02em] text-graphite"><span className="text-green-2">Não comecei em tecnologia.</span> Comecei em engenharia de energia, gerenciando portfólios de R$200M+ e liderando organizações com 180 pessoas.</p>
              </Revela>
              <Revela d={260}>
                <p className="mt-5 max-w-[58ch] text-[15.5px] leading-[1.65] text-text">Hoje lidero a 4Profit AI LLC (Delaware, EUA) e a Veriddan AI Studio. Entreguei 14 produtos com IA, do conceito à receita, e implantei um ERP de operações com 47 automações para uma empresa de engenharia com 19 obras ativas.</p>
              </Revela>
              <Revela d={320}><a href="https://portfolio.4profitai.com" target="_blank" rel="noopener" className="mt-7 inline-flex items-center gap-2 text-[15px] font-medium text-green underline decoration-green/30 underline-offset-[6px] hover:decoration-green">Ver o portfólio <Seta /></a></Revela>
            </div>
            <div className="grid grid-cols-2 gap-3 self-start">
              {NUMEROS.map((n, i) => (
                <Revela key={n.t} d={i * 90}>
                  <div className="rounded-[24px] border border-black/[.06] bg-white px-6 py-7">
                    <span className="block text-[42px] font-semibold leading-none tracking-[-0.05em] text-graphite">{n.v}</span>
                    <span className="mt-2 block font-mono text-[10px] uppercase tracking-[.16em] text-muted">{n.t}</span>
                  </div>
                </Revela>
              ))}
            </div>
          </div>
        </section>

        {/* chamada final */}
        <section className="px-3 pb-28 md:px-5">
          <Revela>
            <div className="relative mx-auto max-w-[1400px] overflow-hidden rounded-[36px] bg-[#0b2e24] px-6 py-20 text-center text-white md:py-28">
              <div aria-hidden className="pointer-events-none absolute left-1/2 top-full h-[420px] w-[820px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(126,226,184,.22),transparent)]" />
              <span className="relative font-mono text-[11px] uppercase tracking-[.2em] text-[#7ee2b8]">7, 8 e 9 de janeiro · ao vivo no Zoom</span>
              <h2 className="relative mx-auto mt-6 max-w-[16ch] text-[40px] font-semibold leading-[1] tracking-[-0.045em] sm:text-[68px]">Comece o ano preparado para essa nova era.</h2>
              <p className="relative mx-auto mt-6 max-w-[42ch] text-[16px] leading-[1.6] text-white/70">Registre seu interesse e o Leandro fala com você pelo WhatsApp com os detalhes da turma.</p>
              <button type="button" onClick={() => abrir("final")} className={`${CTA} group relative mt-10 min-h-[58px] px-8 text-[16px]`}>
                Quero ser contatado no WhatsApp <span className="transition-transform duration-300 group-hover:translate-x-1"><Seta /></span>
              </button>
              <span className="relative mt-5 block font-mono text-[11px] uppercase tracking-[.16em] text-white/45">{faltam}</span>
            </div>
          </Revela>
          <p className="mt-10 text-center font-mono text-[11px] uppercase tracking-[.2em] text-muted">Veriddan AI Studio · studio.veriddan.com</p>
        </section>
      </main>

      {/* botão fixo no celular */}
      <div className="fixed inset-x-0 bottom-0 z-30 px-4 pb-4 pt-6 [background:linear-gradient(to_top,#f3f0e7_55%,transparent)] md:hidden">
        <button type="button" onClick={() => abrir("fixo")} className={`${CTA} w-full py-4 text-[15px]`}>Quero ser contatado no WhatsApp <Seta /></button>
      </div>

      <style>{`
        .im-glow{box-shadow:inset 0 1px 0 rgba(255,255,255,.18),0 0 26px rgba(124,58,255,.45),0 14px 34px -12px rgba(109,40,255,.7);animation:im-glow 3.2s ease-in-out infinite}
        .im-glow:hover{box-shadow:inset 0 1px 0 rgba(255,255,255,.2),0 0 44px rgba(124,58,255,.62),0 16px 40px -12px rgba(109,40,255,.8)}
        @keyframes im-glow{0%,100%{box-shadow:inset 0 1px 0 rgba(255,255,255,.18),0 0 22px rgba(124,58,255,.38),0 14px 34px -12px rgba(109,40,255,.65)}50%{box-shadow:inset 0 1px 0 rgba(255,255,255,.18),0 0 38px rgba(124,58,255,.6),0 14px 34px -12px rgba(109,40,255,.75)}}
        .im-rv{opacity:0;transform:translateY(26px);filter:blur(6px);transition:opacity 1s cubic-bezier(.22,1,.36,1),transform 1s cubic-bezier(.22,1,.36,1),filter 1s}
        .im-rv.im-on{opacity:1;transform:none;filter:none}
        .im-dot{animation:im-dot 2.4s ease-in-out infinite}
        @keyframes im-dot{0%,100%{box-shadow:0 0 0 0 rgba(15,107,79,.4)}50%{box-shadow:0 0 0 6px rgba(15,107,79,0)}}
        .im-barra span{animation:im-barra 1.2s ease-in-out infinite}
        @keyframes im-barra{0%{transform:translateX(-100%)}100%{transform:translateX(200%)}}
        .im-linha{animation:im-linha .5s cubic-bezier(.22,1,.36,1) both}
        @keyframes im-linha{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
        .im-cursor{animation:im-cursor 1s steps(1) infinite}
        @keyframes im-cursor{50%{opacity:0}}
        @media (prefers-reduced-motion: reduce){.im-rv{opacity:1;transform:none;filter:none;transition:none}.im-dot,.im-glow,.im-barra span,.im-linha,.im-cursor{animation:none}}
      `}</style>
    </div>
  );
}
