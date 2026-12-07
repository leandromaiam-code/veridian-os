"use client";

import { useEffect, useRef, useState } from "react";
import { IMERSAO } from "@/lib/links";
import { Formulario, lerUtm, registrar } from "@/components/links/pagina";

/* Imersão de janeiro (/pt/imersao): registro de interesse na turma.
 * Estrutura de landing de evento ao vivo: hero limpo → faixa de confiança →
 * por que agora → o que você constrói (console do agente) → programa dia a dia →
 * para quem é → quem conduz → perguntas → chamada final.
 * Cores: verde e bege fazem 90%; o violeta (com glow) só no botão do WhatsApp.
 * Rolagem nativa do navegador (sem Lenis; ver components/lenis-provider.tsx). */

const LOGO = "https://heqrvpoebkmliwnslxpi.supabase.co/storage/v1/object/public/brand-assets/workspaces/veridian/logo.png";
const PAGINA = "/pt/imersao";
const INICIO = Date.parse("2027-01-07T00:00:00-03:00");

const CONFIANCA = ["Ao vivo no Zoom", "3 encontros", "1 projeto real do início ao fim", "Certificado validado nos EUA"];

const POR_QUE = [
  { t: "O agente executa, não só responde", d: "A IA deixou de ser chat. Agentes já leem dados, cruzam sistemas e preparam decisões dentro da operação." },
  { t: "Quem começa agora define o padrão", d: "Em 2027 a pergunta deixa de ser se a empresa vai usar agentes e passa a ser quem na empresa sabe implantar." },
  { t: "Indústria tem o maior ganho", d: "Compras, manutenção, qualidade e planejamento são processos repetitivos, com dado e regra: o terreno ideal para um agente." },
];

const CONSTROI = [
  "Escolher o processo certo e medir o ganho antes de construir",
  "Desenhar o agente: dados de entrada, regras e ferramentas",
  "Conectar o agente aos sistemas que a empresa já usa",
  "Manter a decisão final com uma pessoa, com aprovação no fluxo",
];

const PROGRAMA = [
  { d: "Dia 1", data: "7 de janeiro", t: "Do processo ao desenho do agente", i: ["Onde um agente dá retorno na indústria", "Escolha do processo do projeto real", "Mapa de dados, regras e decisões"] },
  { d: "Dia 2", data: "8 de janeiro", t: "Construção ao vivo", i: ["O agente lendo os dados da operação", "Integração com os sistemas da empresa", "Testes com casos reais"] },
  { d: "Dia 3", data: "9 de janeiro", t: "Em operação", i: ["Aprovação humana e acompanhamento", "Como medir o resultado", "Plano para levar à sua empresa e certificado"] },
];

const PARA = [
  "Donos e sócios que querem colocar IA na operação",
  "Executivos que vão liderar a implantação de agentes",
  "Gestores de operação, compras, manutenção e qualidade",
  "Engenheiros, analistas e desenvolvedores que vão construir",
];

const NUMEROS = [
  { v: "14", t: "Produtos com IA entregues" },
  { v: "28", t: "Agentes de IA" },
  { v: "47", t: "Automações em produção" },
  { v: "R$200M+", t: "Portfólio gerenciado" },
];

const FAQ = [
  { q: "Preciso saber programar?", a: "Não. O projeto é construído ao vivo e cada decisão é explicada. Quem é técnico sai com o caminho para construir; quem decide sai sabendo o que pedir e como avaliar." },
  { q: "Como funciona o certificado?", a: "Ao final dos três encontros você recebe certificado de participação validado por instituição americana." },
  { q: "Qual é o investimento?", a: "As vagas são limitadas. O Leandro passa valores e condições da turma direto no WhatsApp para quem registrar interesse." },
  { q: "O que acontece depois que eu registro interesse?", a: "Você responde quatro perguntas rápidas e o Leandro te chama no WhatsApp com os detalhes da turma. Registrar interesse não gera compromisso." },
];

const FLUXO = ["Dados da operação", "AI Agent", "Sistemas da empresa", "Decisão com aprovação"];
const LOG = ["lendo os dados da operação", "cruzando com os sistemas da empresa", "montando a recomendação", "aguardando aprovação humana"];

const H = "font-sans font-semibold tracking-[-0.045em] text-graphite";
const ROTULO = "font-mono text-[11px] uppercase tracking-[.2em] text-green-2";
const CTA = "im-glow inline-flex items-center justify-center gap-3 rounded-full bg-[#6d28ff] font-medium text-white transition-[background-color,transform] duration-300 hover:bg-[#5b1ee0] active:scale-[.985]";

function Seta() {
  return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>;
}

function Botao({ onClick, className = "" }: { onClick: () => void; className?: string }) {
  return (
    <button type="button" onClick={onClick} className={`${CTA} group min-h-[56px] px-8 text-[16px] ${className}`}>
      Quero ser contatado no WhatsApp <span className="transition-transform duration-300 group-hover:translate-x-1"><Seta /></span>
    </button>
  );
}

function Revela({ children, className = "", d = 0 }: { children: React.ReactNode; className?: string; d?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [ok, setOk] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOk(true); io.disconnect(); } }, { threshold: 0.1, rootMargin: "0px 0px -40px 0px" });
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
    <div className="relative overflow-hidden rounded-[24px] border border-white/10 bg-[#0b2e24] text-white shadow-[0_40px_90px_-40px_rgba(11,74,55,.75)]">
      <div className="flex items-center gap-2 border-b border-white/10 px-5 py-3.5">
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" /><span className="h-2.5 w-2.5 rounded-full bg-white/15" /><span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <span className="ml-3 font-mono text-[11px] tracking-[.12em] text-white/50">ai-agent · industria</span>
        <span className="ml-auto flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[.16em] text-[#7ee2b8]"><span className="im-dot h-1.5 w-1.5 rounded-full bg-[#7ee2b8]" />ao vivo</span>
      </div>
      <ol className="flex flex-col gap-2.5 p-5">
        {FLUXO.map((f, i) => {
          const ativo = i === passo, feito = i < passo;
          return (
            <li key={f} className={`flex items-center gap-4 rounded-2xl border px-4 py-3 transition-[background-color,border-color] duration-500 ${ativo ? "border-[#7ee2b8]/50 bg-[#7ee2b8]/10" : "border-white/10 bg-white/[.03]"}`}>
              <span className={`flex h-7 w-7 flex-none items-center justify-center rounded-full font-mono text-[11px] transition-colors duration-500 ${ativo ? "bg-[#7ee2b8] text-[#0b2e24]" : feito ? "bg-white/15 text-white" : "border border-white/15 text-white/50"}`}>{feito ? "✓" : String(i + 1).padStart(2, "0")}</span>
              <span className={`text-[14.5px] font-medium ${ativo ? "text-white" : "text-white/65"}`}>{f}</span>
            </li>
          );
        })}
      </ol>
      <div className="border-t border-white/10 px-5 pb-5 pt-4 font-mono text-[12px] leading-[1.85] text-white/55">
        {LOG.slice(0, passo + 1).map((l, i) => (
          <span key={l} className="im-linha block"><span className="text-[#7ee2b8]">›</span> {l}{i === passo && <span className="im-cursor ml-1 inline-block h-3 w-1.5 translate-y-0.5 bg-[#7ee2b8]" />}</span>
        ))}
      </div>
    </div>
  );
}

function Pergunta({ q, a }: { q: string; a: string }) {
  const [aberta, setAberta] = useState(false);
  return (
    <div className="border-b border-black/[.08]">
      <button type="button" onClick={() => setAberta(!aberta)} aria-expanded={aberta} className="flex w-full items-center justify-between gap-6 py-6 text-left">
        <span className="text-[18px] font-semibold tracking-[-0.02em] text-graphite">{q}</span>
        <span className={`flex h-8 w-8 flex-none items-center justify-center rounded-full border border-black/10 text-green transition-transform duration-300 ${aberta ? "rotate-45" : ""}`}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg>
        </span>
      </button>
      <div className={`grid transition-[grid-template-rows] duration-300 ${aberta ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
        <p className="overflow-hidden pr-14 text-[15.5px] leading-[1.65] text-text"><span className="block pb-6">{a}</span></p>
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

  return (
    <div className="relative min-h-[100svh] overflow-x-hidden bg-[#f3f0e7] text-graphite">
      {/* topo */}
      <header className="fixed inset-x-0 top-0 z-30 border-b border-black/[.06] bg-[#f3f0e7]/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:px-8">
          <a href="/pt" className="flex items-center gap-2.5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={LOGO} alt="Veriddan" className="h-8 w-8 object-contain" />
            <span className="text-[15px] font-semibold tracking-[-0.02em]">Veriddan <span className="font-normal text-muted">AI Studio</span></span>
          </a>
          <nav className="hidden items-center gap-8 text-[14px] text-text md:flex">
            <a href="#programa" className="hover:text-green">Programa</a>
            <a href="#quem" className="hover:text-green">Quem conduz</a>
            <a href="#perguntas" className="hover:text-green">Perguntas</a>
          </nav>
          <button type="button" onClick={() => abrir("topo")} className={`${CTA} px-4 py-2 text-[13.5px]`}>Quero participar</button>
        </div>
      </header>

      <main className="relative z-10">
        {/* hero: só o essencial */}
        <section className="relative">
          <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[760px] [background-image:linear-gradient(rgba(20,24,26,.055)_1px,transparent_1px),linear-gradient(90deg,rgba(20,24,26,.055)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_20%,#000_30%,transparent_75%)]" />
          <div className="relative mx-auto max-w-4xl px-5 pb-16 pt-32 text-center md:pt-40">
            <Revela>
              <span className="inline-flex items-center gap-2.5 rounded-full border border-black/[.08] bg-white/80 px-4 py-1.5 text-[13px] font-medium text-text">
                <span className="im-dot h-1.5 w-1.5 rounded-full bg-green-2" />Imersão ao vivo · 7, 8 e 9 de janeiro
              </span>
            </Revela>
            <Revela d={60}>
              <h1 className={`${H} mx-auto mt-7 max-w-[14ch] text-[44px] leading-[1] sm:text-[66px] lg:text-[84px]`}>
                Projeto real de <span className="text-green-2">AI Agent</span> na indústria.
              </h1>
            </Revela>
            <Revela d={120}>
              <p className="mx-auto mt-6 max-w-[36ch] text-[18px] leading-[1.55] text-text sm:text-[20px]">Três dias construindo, ao vivo, um agente de IA para a operação de uma indústria. Comece o ano preparado para essa nova era.</p>
            </Revela>
            <Revela d={180} className="mt-9 flex flex-col items-center gap-3.5">
              <Botao onClick={() => abrir("hero")} />
              <span className="text-[13px] text-muted">Vagas limitadas{faltam ? ` · ${faltam.toLowerCase()}` : ""}</span>
            </Revela>
          </div>
        </section>

        {/* faixa de confiança */}
        <section className="border-y border-black/[.07] bg-white/50">
          <ul className="mx-auto grid max-w-6xl grid-cols-2 gap-y-4 px-5 py-6 text-[14px] font-medium text-text md:flex md:items-center md:justify-between md:px-8">
            {CONFIANCA.map((c) => (
              <li key={c} className="flex items-center gap-2.5"><span className="h-1.5 w-1.5 flex-none rounded-full bg-green-2" />{c}</li>
            ))}
          </ul>
        </section>

        {/* por que agora */}
        <section className="mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-32">
          <div className="grid gap-12 lg:grid-cols-[.85fr_1.15fr] lg:gap-20">
            <div>
              <Revela><span className={ROTULO}>Por que agora</span></Revela>
              <Revela d={60}><h2 className={`${H} mt-4 text-[36px] leading-[1.04] sm:text-[50px]`}>A IA saiu do chat e entrou na operação.</h2></Revela>
            </div>
            <div className="flex flex-col">
              {POR_QUE.map((p, i) => (
                <Revela key={p.t} d={i * 70}>
                  <div className="border-t border-black/[.08] py-7">
                    <h3 className="text-[20px] font-semibold tracking-[-0.025em] text-graphite">{p.t}</h3>
                    <p className="mt-2 max-w-[54ch] text-[15.5px] leading-[1.65] text-text">{p.d}</p>
                  </div>
                </Revela>
              ))}
            </div>
          </div>
        </section>

        {/* o que você vai construir: bloco escuro com o console */}
        <section className="px-3 md:px-5">
          <div className="relative mx-auto max-w-[1400px] overflow-hidden rounded-[32px] bg-[#0b2e24] px-6 py-20 text-white md:px-16 md:py-28">
            <div aria-hidden className="pointer-events-none absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(126,226,184,.14),transparent_65%)]" />
            <div className="relative mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-2">
              <div>
                <Revela><span className="font-mono text-[11px] uppercase tracking-[.2em] text-[#7ee2b8]">O que você vai construir</span></Revela>
                <Revela d={60}><h2 className="mt-4 text-[36px] font-semibold leading-[1.04] tracking-[-0.045em] sm:text-[50px]">Um agente que prepara a decisão. Uma pessoa aprova.</h2></Revela>
                <ul className="mt-10 flex flex-col gap-4">
                  {CONSTROI.map((c, i) => (
                    <Revela key={c} d={i * 60}>
                      <li className="flex gap-4 text-[16px] leading-[1.55] text-white/85">
                        <span className="mt-0.5 flex h-6 w-6 flex-none items-center justify-center rounded-full bg-[#7ee2b8]/15 text-[#7ee2b8]">
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg>
                        </span>{c}
                      </li>
                    </Revela>
                  ))}
                </ul>
              </div>
              <Revela d={120}><Console /></Revela>
            </div>
          </div>
        </section>

        {/* programa dia a dia */}
        <section id="programa" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-24 md:px-8 md:py-32">
          <Revela><span className={ROTULO}>Programa</span></Revela>
          <Revela d={60}><h2 className={`${H} mt-4 max-w-[18ch] text-[36px] leading-[1.04] sm:text-[50px]`}>Três encontros, um projeto do início ao fim.</h2></Revela>
          <div className="mt-14 grid gap-4 md:grid-cols-3">
            {PROGRAMA.map((p, i) => (
              <Revela key={p.d} d={i * 80}>
                <div className="flex h-full flex-col rounded-[24px] border border-black/[.06] bg-white p-8">
                  <div className="flex items-baseline justify-between">
                    <span className="text-[15px] font-semibold text-green-2">{p.d}</span>
                    <span className="font-mono text-[11px] uppercase tracking-[.14em] text-muted">{p.data}</span>
                  </div>
                  <h3 className="mt-5 text-[22px] font-semibold leading-[1.2] tracking-[-0.03em] text-graphite">{p.t}</h3>
                  <ul className="mt-6 flex flex-col gap-3 border-t border-black/[.06] pt-6">
                    {p.i.map((x) => <li key={x} className="flex gap-3 text-[15px] leading-[1.5] text-text"><span className="mt-2 h-1 w-1 flex-none rounded-full bg-green-2" />{x}</li>)}
                  </ul>
                </div>
              </Revela>
            ))}
          </div>
          <Revela className="mt-6"><p className="text-[14px] text-muted">Ao vivo no Zoom. Certificado de participação validado por instituição americana ao final.</p></Revela>
        </section>

        {/* para quem é */}
        <section className="mx-auto max-w-6xl px-5 pb-24 md:px-8 md:pb-32">
          <div className="grid gap-12 rounded-[32px] border border-black/[.06] bg-white px-7 py-14 md:grid-cols-[.9fr_1.1fr] md:px-14 md:py-16">
            <div>
              <Revela><span className={ROTULO}>Para quem é</span></Revela>
              <Revela d={60}><h2 className={`${H} mt-4 text-[32px] leading-[1.06] sm:text-[42px]`}>Para quem vai levar IA para dentro da operação.</h2></Revela>
            </div>
            <ul className="flex flex-col">
              {PARA.map((p, i) => (
                <Revela key={p} d={i * 60}>
                  <li className="flex items-center gap-5 border-b border-black/[.07] py-5 text-[16.5px] text-graphite last:border-0">
                    <span className="font-mono text-[11px] text-green-2">{String(i + 1).padStart(2, "0")}</span>{p}
                  </li>
                </Revela>
              ))}
            </ul>
          </div>
        </section>

        {/* quem conduz */}
        <section id="quem" className="scroll-mt-24 border-t border-black/[.07]">
          <div className="mx-auto grid max-w-6xl gap-12 px-5 py-24 md:px-8 md:py-32 lg:grid-cols-[1.1fr_.9fr] lg:gap-20">
            <div>
              <Revela><span className={ROTULO}>Quem conduz</span></Revela>
              <Revela d={60}><h2 className={`${H} mt-4 text-[40px] leading-[1] sm:text-[56px]`}>Leandro M. Mallet</h2></Revela>
              <Revela d={100}><p className="mt-3 text-[15px] text-muted">Arquiteto de IA aplicada · Fundador da Veriddan AI Studio</p></Revela>
              <Revela d={140}>
                <p className="mt-8 max-w-[36ch] text-[22px] font-medium leading-[1.4] tracking-[-0.02em] text-graphite"><span className="text-green-2">Não comecei em tecnologia.</span> Comecei em engenharia de energia, gerenciando portfólios de R$200M+ e liderando organizações com 180 pessoas.</p>
              </Revela>
              <Revela d={180}>
                <p className="mt-5 max-w-[58ch] text-[15.5px] leading-[1.65] text-text">Hoje lidero a 4Profit AI LLC (Delaware, EUA) e a Veriddan AI Studio. Entreguei 14 produtos com IA, do conceito à receita, e implantei um ERP de operações com 47 automações para uma empresa de engenharia com 19 obras ativas.</p>
              </Revela>
              <Revela d={220}><a href="https://portfolio.4profitai.com" target="_blank" rel="noopener" className="mt-7 inline-flex items-center gap-2 text-[15px] font-medium text-green underline decoration-green/30 underline-offset-[6px] hover:decoration-green">Ver o portfólio <Seta /></a></Revela>
            </div>
            <div className="grid grid-cols-2 gap-3 self-center">
              {NUMEROS.map((n, i) => (
                <Revela key={n.t} d={i * 60}>
                  <div className="rounded-[22px] border border-black/[.06] bg-white px-6 py-7">
                    <span className="block text-[38px] font-semibold leading-none tracking-[-0.05em] text-graphite">{n.v}</span>
                    <span className="mt-2.5 block text-[13px] text-muted">{n.t}</span>
                  </div>
                </Revela>
              ))}
            </div>
          </div>
        </section>

        {/* perguntas */}
        <section id="perguntas" className="mx-auto max-w-3xl scroll-mt-24 px-5 pb-24 md:pb-32">
          <Revela><span className={ROTULO}>Perguntas frequentes</span></Revela>
          <Revela d={60}><h2 className={`${H} mt-4 text-[34px] leading-[1.05] sm:text-[44px]`}>Antes de registrar seu interesse.</h2></Revela>
          <div className="mt-10 border-t border-black/[.08]">
            {FAQ.map((f) => <Pergunta key={f.q} q={f.q} a={f.a} />)}
          </div>
        </section>

        {/* chamada final */}
        <section className="px-3 pb-28 md:px-5">
          <div className="relative mx-auto max-w-[1400px] overflow-hidden rounded-[32px] bg-[#0b2e24] px-6 py-20 text-center text-white md:py-28">
            <div aria-hidden className="pointer-events-none absolute left-1/2 top-full h-[420px] w-[820px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(126,226,184,.2),transparent)]" />
            <span className="relative font-mono text-[11px] uppercase tracking-[.2em] text-[#7ee2b8]">7, 8 e 9 de janeiro · ao vivo no Zoom</span>
            <h2 className="relative mx-auto mt-6 max-w-[16ch] text-[38px] font-semibold leading-[1.02] tracking-[-0.045em] sm:text-[60px]">Comece o ano preparado para essa nova era.</h2>
            <p className="relative mx-auto mt-6 max-w-[42ch] text-[16px] leading-[1.6] text-white/70">Registre seu interesse e o Leandro fala com você pelo WhatsApp com os detalhes da turma.</p>
            <Botao onClick={() => abrir("final")} className="relative mt-10" />
          </div>
          <p className="mt-10 text-center text-[13px] text-muted">Veriddan AI Studio · studio.veriddan.com</p>
        </section>
      </main>

      {/* botão fixo no celular */}
      <div className="fixed inset-x-0 bottom-0 z-30 px-4 pb-4 pt-6 [background:linear-gradient(to_top,#f3f0e7_55%,transparent)] md:hidden">
        <button type="button" onClick={() => abrir("fixo")} className={`${CTA} w-full py-4 text-[15px]`}>Quero ser contatado no WhatsApp <Seta /></button>
      </div>

      <style>{`
        html{scroll-behavior:smooth}
        .im-glow{box-shadow:inset 0 1px 0 rgba(255,255,255,.18),0 0 26px rgba(124,58,255,.45),0 14px 34px -12px rgba(109,40,255,.7);animation:im-glow 3.2s ease-in-out infinite}
        .im-glow:hover{box-shadow:inset 0 1px 0 rgba(255,255,255,.2),0 0 44px rgba(124,58,255,.62),0 16px 40px -12px rgba(109,40,255,.8)}
        @keyframes im-glow{0%,100%{box-shadow:inset 0 1px 0 rgba(255,255,255,.18),0 0 22px rgba(124,58,255,.38),0 14px 34px -12px rgba(109,40,255,.65)}50%{box-shadow:inset 0 1px 0 rgba(255,255,255,.18),0 0 38px rgba(124,58,255,.6),0 14px 34px -12px rgba(109,40,255,.75)}}
        .im-rv{opacity:0;transform:translateY(16px);transition:opacity .6s cubic-bezier(.22,1,.36,1),transform .6s cubic-bezier(.22,1,.36,1)}
        .im-rv.im-on{opacity:1;transform:none}
        .im-dot{animation:im-dot 2.4s ease-in-out infinite}
        @keyframes im-dot{0%,100%{box-shadow:0 0 0 0 rgba(15,107,79,.4)}50%{box-shadow:0 0 0 6px rgba(15,107,79,0)}}
        .im-linha{animation:im-linha .5s cubic-bezier(.22,1,.36,1) both}
        @keyframes im-linha{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
        .im-cursor{animation:im-cursor 1s steps(1) infinite}
        @keyframes im-cursor{50%{opacity:0}}
        @media (prefers-reduced-motion: reduce){html{scroll-behavior:auto}.im-rv{opacity:1;transform:none;transition:none}.im-dot,.im-glow,.im-linha,.im-cursor{animation:none}}
      `}</style>
    </div>
  );
}
