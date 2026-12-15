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

const FAIXA = [
  { v: "2", t: "Turmas ao vivo em janeiro" },
  { v: "1", t: "Projeto real, do início ao fim" },
  { v: "14", t: "Produtos com IA entregues" },
  { v: "47", t: "Automações em produção" },
  { v: "40h", t: "Certificado Veriddan AI Studio" },
  { v: "28", t: "Agentes de IA em produção" },
  { v: "R$200M+", t: "Portfólio gerenciado" },
  { v: "2 a 16", t: "Semanas por produto" },
];

const POR_QUE = [
  { ic: "raio", t: "O agente executa, não só responde", d: "A IA deixou de ser chat. Agentes já leem dados, cruzam sistemas e preparam decisões dentro da operação." },
  { ic: "alvo", t: "Quem começa agora define o padrão", d: "Em 2027 a pergunta deixa de ser se a empresa vai usar agentes e passa a ser quem na empresa sabe implantar." },
  { ic: "fabrica", t: "Indústria tem o maior ganho", d: "Compras, manutenção, qualidade e planejamento são processos repetitivos, com dado e regra: o terreno ideal para um agente." },
];

const CONSTROI = [
  { ic: "alvo", t: "Processo certo", d: "Escolher onde o agente dá retorno e medir o ganho antes de construir." },
  { ic: "camadas", t: "Desenho do agente", d: "Dados de entrada, regras de negócio e as ferramentas que ele pode usar." },
  { ic: "codigo", t: "Integração", d: "O agente conectado aos sistemas que a empresa já usa, sem trocar nada." },
  { ic: "escudo", t: "Aprovação humana", d: "O agente prepara a decisão; uma pessoa aprova, dentro do fluxo." },
];

const TURMAS = [
  { n: "Turma 1", dias: "7, 8 e 9 de janeiro" },
  { n: "Turma 2", dias: "28, 29 e 30 de janeiro" },
];

const PROGRAMA = [
  { d: "Etapa 1", t: "Do processo ao desenho do agente", i: ["Onde um agente dá retorno na indústria", "Escolha do processo do projeto real", "Mapa de dados, regras e decisões"] },
  { d: "Etapa 2", t: "Construção ao vivo", i: ["O agente lendo os dados da operação", "Integração com os sistemas da empresa", "Testes com casos reais"] },
  { d: "Etapa 3", t: "Em operação", i: ["Aprovação humana e acompanhamento", "Como medir o resultado", "Plano para levar à sua empresa e certificado"] },
];

const SHOTS = "https://portfolio.4profitai.com/images/shots";
const CASOS = [
  { selo: "Interno", nome: "ERP de Operações para Construtora", img: `${SHOTS}/erp.jpg`, d: "ERP de operações para uma empresa de engenharia com 180 colaboradores: compras, fiscal, contratos, frota e RH automatizados. 19 obras ativas.", m: [{ v: "47", t: "workflows" }, { v: "R$200M+", t: "em portfólio" }], tags: ["n8n", "PostgreSQL", "WhatsApp", "ERP"] },
  { selo: "Enterprise", nome: "Vortex Sales", img: `${SHOTS}/vortex-app.jpg`, d: "CRM autônomo. 28 agentes de IA cuidam de prospecção, qualificação, abordagem e follow-up, sem intervenção humana.", m: [{ v: "28", t: "agentes de IA" }, { v: "226+", t: "testes" }], tags: ["Next.js", "TypeScript", "Supabase"] },
  { selo: "Ao vivo", nome: "Conciera", img: `${SHOTS}/conciera.jpg`, d: "Agente nativo de WhatsApp para clínicas: agenda, perfil comportamental do paciente e cobrança. Autônomo, 24/7.", m: [{ v: "24/7", t: "autônomo" }, { v: "WhatsApp", t: "nativo" }], tags: ["n8n", "Supabase", "WhatsApp API", "LLM"] },
];

const PARA = [
  "Donos e sócios que querem colocar IA na operação",
  "Executivos que vão liderar a implantação de agentes",
  "Gestores de operação, compras, manutenção e qualidade",
  "Engenheiros, analistas e desenvolvedores que vão construir",
];

const TRAJETORIA = [
  { ic: "maleta", t: "Experiência executiva C-level", d: "CFO, diretor, líder de PMO. Entendo P&L e dinâmica de equipes, não só código." },
  { ic: "globo", t: "Empresa nos EUA", d: "4Profit AI LLC (Delaware). Contratos claros e entrega por etapa." },
  { ic: "grafico", t: "Ideia → receita em semanas", d: "14 produtos do zero à produção, cada um em 2 a 16 semanas." },
  { ic: "camadas", t: "Módulos proprietários", d: "Fabric, Vortex e Jarvis: ferramentas próprias que aceleram cada entrega." },
];

const INCLUI = [
  "Encontros ao vivo no Zoom, na turma que você escolher",
  "Projeto real de AI Agent na indústria, do início ao fim",
  "Material de apoio para levar à sua empresa",
  "Certificado de 40 horas emitido pela Veriddan AI Studio",
];

const FAQ = [
  { q: "Preciso saber programar?", a: "Não. O projeto é construído ao vivo e cada decisão é explicada. Quem é técnico sai com o caminho para construir; quem decide sai sabendo o que pedir e como avaliar." },
  { q: "Como funciona o certificado?", a: "Ao final você recebe o certificado de 40 horas emitido pela Veriddan AI Studio. A carga horária soma os encontros ao vivo e o material de apoio." },
  { q: "Qual é o investimento?", a: "R$ 8.000 por vaga, com pagamento em até 12x. As vagas são limitadas e os detalhes o Leandro passa direto no WhatsApp para quem registrar interesse." },
  { q: "E se não for o que eu esperava?", a: "Satisfação garantida ou o seu dinheiro de volta. Basta pedir antes da emissão do certificado e devolvemos o valor." },
  { q: "O que acontece depois que eu registro interesse?", a: "Você escolhe a turma, responde quatro perguntas rápidas e o Leandro te chama no WhatsApp com os detalhes da turma. Registrar interesse não gera compromisso." },
];

const FLUXO = ["Dados da operação", "AI Agent", "Sistemas da empresa", "Decisão com aprovação"];
const LOG = ["lendo os dados da operação", "cruzando com os sistemas da empresa", "montando a recomendação", "aguardando aprovação humana"];

const H = "font-sans font-semibold tracking-[-0.045em] text-graphite";
const CTA = "im-glow inline-flex items-center justify-center gap-3 rounded-full bg-[#6d28ff] font-medium text-white transition-[background-color,transform] duration-300 hover:bg-[#5b1ee0] active:scale-[.985]";

const ICONES: Record<string, React.ReactNode> = {
  raio: <path d="M13 2 4 14h7l-1 8 9-12h-7l1-8z" />,
  alvo: <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1" /></>,
  fabrica: <><path d="M3 21V10l6 4V10l6 4V6l6 3v12H3z" /><path d="M7 17h2M12 17h2M17 17h1" /></>,
  camadas: <><path d="m12 3 9 5-9 5-9-5 9-5z" /><path d="m3 13 9 5 9-5" /></>,
  codigo: <path d="m8 7-5 5 5 5M16 7l5 5-5 5" />,
  escudo: <><path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6l-8-3z" /><path d="m9 12 2 2 4-4" /></>,
  maleta: <><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18" /></>,
  globo: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" /></>,
  grafico: <path d="m3 17 6-6 4 4 8-8M15 7h6v6" />,
};

function Icone({ n, escuro = false }: { n: string; escuro?: boolean }) {
  return (
    <span className={`flex h-9 w-9 flex-none items-center justify-center rounded-[10px] border ${escuro ? "border-[#7ee2b8]/25 bg-[#7ee2b8]/10 text-[#7ee2b8]" : "border-green-2/15 bg-green-2/[.07] text-green-2"}`}>
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{ICONES[n]}</svg>
    </span>
  );
}

function Rotulo({ n, t, escuro = false, centro = false }: { n: string; t: string; escuro?: boolean; centro?: boolean }) {
  return (
    <span className={`flex items-center gap-3 font-mono text-[11px] uppercase tracking-[.2em] ${escuro ? "text-[#7ee2b8]" : "text-green-2"} ${centro ? "justify-center" : ""}`}>
      <span className={`h-px w-7 ${escuro ? "bg-[#7ee2b8]/60" : "bg-green-2/60"}`} />{n} · {t}
    </span>
  );
}

/* Número que conta até o valor quando aparece (igual ao portfólio). */
function Conta({ v }: { v: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current; const m = v.match(/^(\D*)(\d+)(\D.*)?$/);
    if (!el || !m || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const fim = m[3] ?? ""; el.textContent = `${m[1]}0${fim}`;
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return; io.disconnect();
      const n = +m[2]; let t0 = 0;
      const f = (ts: number) => { if (!t0) t0 = ts; const k = Math.min(1, (ts - t0) / 1500); el.textContent = `${m[1]}${Math.round(n * (1 - Math.pow(1 - k, 3)))}${fim}`; if (k < 1) raf = requestAnimationFrame(f); };
      raf = requestAnimationFrame(f);
    }, { threshold: 0.4 });
    io.observe(el); return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [v]);
  return <span ref={ref}>{v}</span>;
}

/* Preço que desce rápido de um valor maior até o preço final quando aparece. */
function Desce({ de, para }: { de: number; para: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const fmt = (n: number) => n.toLocaleString("pt-BR");
  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.textContent = fmt(de);
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return; io.disconnect();
      let t0 = 0;
      const f = (ts: number) => { if (!t0) t0 = ts; const k = Math.min(1, (ts - t0) / 700); const n = de - (de - para) * (1 - Math.pow(1 - k, 3)); el.textContent = fmt(k < 1 ? Math.round(n / 100) * 100 : para); if (k < 1) raf = requestAnimationFrame(f); };
      raf = requestAnimationFrame(f);
    }, { threshold: 0.4 });
    io.observe(el); return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [de, para]);
  return <span ref={ref}>{fmt(para)}</span>;
}

/* Inclinação 3D que segue o mouse (vitrine do hero do portfólio). */
function Inclina({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const mover = (e: React.PointerEvent) => {
    const el = ref.current; if (!el || e.pointerType !== "mouse") return;
    const r = el.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    el.style.setProperty("--ry", `${(x - 0.5) * 9}deg`); el.style.setProperty("--rx", `${(0.5 - y) * 7}deg`);
  };
  const sair = () => { ref.current?.style.setProperty("--ry", "0deg"); ref.current?.style.setProperty("--rx", "0deg"); };
  return <div className="[perspective:1400px]" onPointerMove={mover} onPointerLeave={sair}><div ref={ref} className="im-tilt">{children}</div></div>;
}

function Feixe({ escuro = false }: { escuro?: boolean }) {
  return <span aria-hidden className={`im-beam ${escuro ? "im-beam-d" : ""}`} />;
}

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

/* Arte do certificado (HTML, sem imagem): papel claro, moldura verde, selo girando. */
function Selo() {
  const txt = "VERIDDAN AI STUDIO · 40 HORAS · CERTIFICADO · ";
  return (
    <div className="relative h-[92px] w-[92px] flex-none sm:h-[108px] sm:w-[108px]">
      <svg viewBox="0 0 120 120" className="im-selo absolute inset-0 h-full w-full text-green-2">
        <defs><path id="im-selo-c" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" /></defs>
        <circle cx="60" cy="60" r="58" fill="none" stroke="currentColor" strokeWidth="1" opacity=".5" />
        <circle cx="60" cy="60" r="36" fill="none" stroke="currentColor" strokeWidth="1" opacity=".5" />
        <text fill="currentColor" style={{ fontSize: 9.2, letterSpacing: 2.2, fontFamily: "var(--font-mono, monospace)" }}><textPath href="#im-selo-c">{txt}{txt}</textPath></text>
      </svg>
      <div className="absolute inset-[26%] flex flex-col items-center justify-center rounded-full bg-[#0b2e24] text-white">
        <span className="text-[19px] font-semibold leading-none tracking-[-0.04em] sm:text-[22px]">40h</span>
      </div>
    </div>
  );
}

function Certificado() {
  return (
    <div className="im-cert relative aspect-[1.414] w-full overflow-hidden rounded-[10px] bg-[#fbfaf5] p-[3.2%] text-graphite shadow-[0_50px_100px_-40px_rgba(11,46,36,.55),0_0_0_1px_rgba(11,46,36,.08)]">
      <Feixe />
      <div aria-hidden className="pointer-events-none absolute inset-0 opacity-[.5] [background:repeating-radial-gradient(circle_at_100%_0%,transparent_0_10px,rgba(15,107,79,.05)_10px_11px)]" />
      <div className="relative flex h-full flex-col rounded-[6px] border-[1.5px] border-green-2/70 p-[5%] outline outline-1 outline-offset-[5px] outline-green-2/25">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={LOGO} alt="" className="h-6 w-6 object-contain sm:h-8 sm:w-8" />
            <span className="text-[10px] font-semibold tracking-[-0.01em] sm:text-[13px]">Veriddan <span className="font-normal text-muted">AI Studio</span></span>
          </div>
          <span className="font-mono text-[7px] uppercase tracking-[.18em] text-muted sm:text-[9px]">Turma janeiro 2027</span>
        </div>
        <div className="mt-[4%] flex-1">
          <span className="block font-mono text-[7.5px] uppercase tracking-[.32em] text-green-2 sm:text-[10px]">Certificado de conclusão</span>
          <span className="mt-[2.5%] block text-[9px] text-text sm:text-[12px]">Certificamos que</span>
          <span className="mt-[1.5%] block border-b border-black/10 pb-[1.5%] text-[20px] font-semibold leading-none tracking-[-0.04em] sm:text-[30px]">Seu nome aqui</span>
          <p className="mt-[3%] max-w-[46ch] text-[8.5px] leading-[1.55] text-text sm:text-[11.5px]">concluiu a imersão <strong className="font-semibold text-graphite">Projeto real de AI Agent na indústria</strong>, com carga horária de <strong className="font-semibold text-graphite">40 horas</strong>, incluindo os encontros ao vivo e o material de apoio.</p>
        </div>
        <div className="flex items-end justify-between gap-4">
          <div className="min-w-0">
            <span className="block w-[150px] border-b border-graphite/60 pb-1 text-[12px] font-semibold tracking-[-0.03em] text-green sm:w-[190px] sm:text-[15px]">Leandro M. Mallet</span>
            <span className="mt-1 block text-[7.5px] text-muted sm:text-[10px]">Fundador · Veriddan AI Studio</span>
            <span className="mt-0.5 block font-mono text-[7px] uppercase tracking-[.14em] text-muted sm:text-[8.5px]">Janeiro de 2027</span>
          </div>
          <Selo />
        </div>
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

  // Progresso de leitura, luz que segue o mouse nos cards e menu que acende a seção atual.
  useEffect(() => {
    if (!utm || aberto) return;
    const de = document.documentElement;
    const barra = document.getElementById("im-progresso");
    const rolar = () => { const m = de.scrollHeight - de.clientHeight; barra?.style.setProperty("--p", String(m > 0 ? de.scrollTop / m : 0)); };
    const mover = (e: PointerEvent) => {
      const c = (e.target as HTMLElement | null)?.closest?.(".im-spot") as HTMLElement | null; if (!c) return;
      const r = c.getBoundingClientRect(); c.style.setProperty("--mx", `${e.clientX - r.left}px`); c.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    addEventListener("scroll", rolar, { passive: true }); addEventListener("pointermove", mover, { passive: true }); rolar();
    const links = document.querySelectorAll<HTMLAnchorElement>(".im-nav a");
    const so = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) links.forEach((l) => l.classList.toggle("im-ativo", l.getAttribute("href") === `#${e.target.id}`)); }), { rootMargin: "-45% 0px -50% 0px" });
    ["programa", "quem", "investimento", "perguntas"].forEach((id) => { const el = document.getElementById(id); if (el) so.observe(el); });
    return () => { removeEventListener("scroll", rolar); removeEventListener("pointermove", mover); so.disconnect(); };
  }, [utm, aberto]);

  if (!utm) return <div className="min-h-[100svh] bg-[#f3f0e7]" />;
  if (aberto) return <Formulario s={IMERSAO} utm={utm} onSair={() => { setAberto(false); window.scrollTo({ top: 0 }); }} />;

  const abrir = (onde: string) => { registrar(`clique:${onde}`, utm, PAGINA); setAberto(true); };
  const faltam = dias === null ? "" : dias > 0 ? `Faltam ${dias} ${dias === 1 ? "dia" : "dias"}` : "Turma em andamento";

  return (
    <div className="relative min-h-[100svh] overflow-x-hidden bg-[#f3f0e7] text-graphite">
      <div id="im-progresso" aria-hidden className="im-progresso" />
      <div aria-hidden className="im-grao" />
      {/* topo */}
      <header className="fixed inset-x-0 top-0 z-30 border-b border-black/[.06] bg-[#f3f0e7]/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:px-8">
          <a href="/pt" className="flex items-center gap-2.5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={LOGO} alt="Veriddan" className="h-8 w-8 object-contain" />
            <span className="text-[15px] font-semibold tracking-[-0.02em]">Veriddan <span className="font-normal text-muted">AI Studio</span></span>
          </a>
          <nav className="im-nav hidden items-center gap-0.5 rounded-full border border-black/[.08] bg-white/60 p-1 text-[13.5px] text-text md:flex">
            <a href="#programa" className="rounded-full px-4 py-1.5 transition-colors hover:text-green">Programa</a>
            <a href="#quem" className="rounded-full px-4 py-1.5 transition-colors hover:text-green">Quem conduz</a>
            <a href="#investimento" className="rounded-full px-4 py-1.5 transition-colors hover:text-green">Investimento</a>
            <a href="#perguntas" className="rounded-full px-4 py-1.5 transition-colors hover:text-green">Perguntas</a>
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
                <span className="im-dot h-1.5 w-1.5 rounded-full bg-green-2" />Imersão ao vivo · 2 turmas em janeiro
              </span>
            </Revela>
            <Revela d={60}>
              <h1 className={`${H} mx-auto mt-7 max-w-[14ch] text-[44px] leading-[1] sm:text-[66px] lg:text-[84px]`}>
                Projeto real de <span className="text-green-2">AI Agent</span> na indústria.
              </h1>
            </Revela>
            <Revela d={120}>
              <p className="mx-auto mt-6 max-w-[36ch] text-[18px] leading-[1.55] text-text sm:text-[20px]">Construindo, ao vivo, um agente de IA para a operação de uma indústria. Comece o ano preparado para essa nova era.</p>
            </Revela>
            <Revela d={180} className="mt-9 flex flex-col items-center gap-3.5">
              <Botao onClick={() => abrir("hero")} />
              <span className="text-[13px] text-muted">R$ 8.000 · <strong className="font-semibold text-green-2">em até 12x</strong> · vagas limitadas{faltam ? ` · ${faltam.toLowerCase()}` : ""}</span>
            </Revela>
          </div>
        </section>

        {/* faixa de números rolando (ticker do portfólio) */}
        <section className="im-ticker relative overflow-hidden border-y border-black/[.08] bg-white/45 py-8">
          <Feixe />
          <div className="im-ticker-trilho flex w-max gap-14">
            {[...FAIXA, ...FAIXA].map((f, i) => (
              <div key={i} aria-hidden={i >= FAIXA.length} className="flex flex-none items-baseline gap-3.5">
                <span className="text-[40px] font-semibold leading-none tracking-[-0.05em] text-graphite">{f.v}</span>
                <span className="whitespace-nowrap font-mono text-[10.5px] uppercase tracking-[.14em] text-muted">{f.t}</span>
                <span className="ml-10 h-1 w-1 self-center rounded-full bg-green-2/60" />
              </div>
            ))}
          </div>
        </section>

        {/* 01 · por que agora */}
        <section className="mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-32">
          <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
            <div>
              <Revela><Rotulo n="01" t="Por que agora" /></Revela>
              <Revela d={60}>
                <p className="mt-6 text-[28px] font-medium leading-[1.3] tracking-[-0.025em] text-graphite sm:text-[32px]"><span className="text-green-2">A IA saiu do chat e entrou na operação.</span> Agora ela lê os dados, cruza os sistemas e prepara a decisão, e quem sabe implantar isso vira peça central da empresa.</p>
              </Revela>
              <Revela d={120}>
                <p className="mt-6 max-w-[52ch] text-[15.5px] leading-[1.7] text-text">Nesta imersão você acompanha, ao vivo, a construção de <strong className="font-semibold text-graphite">um agente real para a operação de uma indústria</strong>: do processo escolhido até o agente rodando, com o raciocínio de cada decisão. <span className="text-green-2">Sem teoria solta.</span></p>
              </Revela>
            </div>
            <div className="flex flex-col">
              {POR_QUE.map((p, i) => (
                <Revela key={p.t} d={i * 70}>
                  <div className={`im-spot -mx-4 flex gap-5 rounded-[18px] px-4 py-7 transition-colors duration-300 hover:bg-white/60 ${i > 0 ? "border-t border-black/[.08]" : ""}`}>
                    <Icone n={p.ic} />
                    <div>
                      <h3 className="text-[17px] font-semibold tracking-[-0.02em] text-graphite">{p.t}</h3>
                      <p className="mt-2 text-[14.5px] leading-[1.65] text-text">{p.d}</p>
                    </div>
                  </div>
                </Revela>
              ))}
            </div>
          </div>
        </section>

        {/* 02 · o que você vai construir: faixa escura de ponta a ponta */}
        <section className="relative overflow-hidden bg-[#0b2e24] text-white">
          <div aria-hidden className="pointer-events-none absolute inset-0 [background-image:linear-gradient(rgba(255,255,255,.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.035)_1px,transparent_1px)] [background-size:64px_64px]" />
          <div aria-hidden className="im-orbe im-orbe-1" />
          <div aria-hidden className="im-orbe im-orbe-2" />
          <div className="relative mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-32">
            <div className="text-center">
              <Revela><Rotulo n="02" t="O que você vai construir" escuro centro /></Revela>
              <Revela d={60}><h2 className="mx-auto mt-6 max-w-[18ch] text-[36px] font-semibold leading-[1.05] tracking-[-0.045em] sm:text-[52px]">Um agente que prepara a decisão. Uma pessoa aprova.</h2></Revela>
              <Revela d={120}><p className="mx-auto mt-6 max-w-[54ch] text-[16px] leading-[1.65] text-white/65">O mesmo desenho que uso nos produtos que entrego: dados da operação entram, o agente trabalha, os sistemas da empresa são atualizados e a decisão final fica com uma pessoa.</p></Revela>
            </div>
            <Revela d={160} className="mx-auto mt-14 max-w-3xl"><Inclina><Console /></Inclina></Revela>
            <div className="relative mt-16 grid overflow-hidden border-y border-white/10 sm:grid-cols-2 lg:grid-cols-4">
              <Feixe escuro />
              {CONSTROI.map((c, i) => (
                <Revela key={c.t} d={i * 70} className={`im-spot im-spot-d border-white/10 px-6 py-9 transition-[background] duration-500 hover:bg-[linear-gradient(180deg,rgba(126,226,184,.06),transparent_75%)] ${i > 0 ? "border-t sm:border-t-0" : ""} ${i % 2 === 1 ? "sm:border-l" : ""} ${i === 2 ? "sm:border-t lg:border-t-0" : ""} ${i === 3 ? "sm:border-t lg:border-t-0" : ""} ${i > 0 ? "lg:border-l" : ""}`}>
                  <div className="flex items-start justify-between">
                    <span className="bg-gradient-to-b from-white/95 to-white/[.06] bg-clip-text text-[64px] font-light leading-[.9] tracking-[-0.05em] text-transparent">{String(i + 1).padStart(2, "0")}</span>
                    <Icone n={c.ic} escuro />
                  </div>
                  <h3 className="mt-8 text-[17px] font-semibold tracking-[-0.02em]">{c.t}</h3>
                  <p className="mt-2.5 text-[14px] leading-[1.65] text-white/55">{c.d}</p>
                </Revela>
              ))}
            </div>
          </div>
        </section>

        {/* 03 · programa */}
        <section id="programa" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-24 md:px-8 md:py-32">
          <Revela><Rotulo n="03" t="Programa" /></Revela>
          <Revela d={60}><h2 className={`${H} mt-6 max-w-[18ch] text-[36px] leading-[1.05] sm:text-[52px]`}>Duas turmas, um projeto do início ao fim.</h2></Revela>
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {TURMAS.map((t, i) => (
              <Revela key={t.n} d={i * 70}>
                <div className="im-spot im-card relative overflow-hidden rounded-[22px] border border-black/[.08] bg-white/70 p-7">
                  <span className="font-mono text-[10.5px] uppercase tracking-[.18em] text-green-2">{t.n} · ao vivo no Zoom</span>
                  <span className="mt-3 block text-[26px] font-semibold leading-[1.15] tracking-[-0.04em] text-graphite sm:text-[30px]">{t.dias}</span>
                  <span className="mt-2 block text-[14px] text-muted">Você escolhe a turma no formulário.</span>
                </div>
              </Revela>
            ))}
          </div>
          <div className="relative mt-14 overflow-hidden border-t border-black/[.1]">
            <Feixe />
            {PROGRAMA.map((p, i) => (
              <Revela key={p.d} d={i * 70}>
                <div className="im-spot group grid gap-5 border-b border-black/[.1] px-2 py-9 transition-colors duration-300 hover:bg-white/55 md:grid-cols-[180px_1fr_1.1fr] md:gap-10 md:px-4">
                  <div>
                    <span className="block text-[28px] font-semibold leading-none tracking-[-0.04em] text-green-2 transition-transform duration-500 group-hover:translate-x-1">{p.d}</span>
                    <span className="mt-2.5 block font-mono text-[10.5px] uppercase tracking-[.16em] text-muted">Ao vivo · Zoom</span>
                  </div>
                  <h3 className="text-[22px] font-semibold leading-[1.25] tracking-[-0.03em] text-graphite">{p.t}</h3>
                  <ul className="flex flex-col gap-2.5">
                    {p.i.map((x) => <li key={x} className="flex gap-3 text-[15px] leading-[1.5] text-text"><span className="mt-[9px] h-px w-3 flex-none bg-green-2" />{x}</li>)}
                  </ul>
                </div>
              </Revela>
            ))}
          </div>
          <Revela className="mt-6"><p className="text-[14px] text-muted">Certificado de 40 horas emitido pela Veriddan AI Studio, somando os encontros ao vivo e o material de apoio.</p></Revela>
        </section>

        {/* 04 · casos reais (portfólio) */}
        <section className="border-t border-black/[.08] bg-white/40">
          <div className="mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-32">
            <Revela><Rotulo n="04" t="Na prática" /></Revela>
            <Revela d={60}><h2 className={`${H} mt-6 max-w-[20ch] text-[36px] leading-[1.05] sm:text-[52px]`}>Agentes que já estão em produção.</h2></Revela>
            <Revela d={120}><p className="mt-5 max-w-[52ch] text-[16px] leading-[1.65] text-text">O que você vai ver na imersão é o mesmo método destes produtos. Usuários reais, operação real.</p></Revela>
            <div className="mt-14 flex flex-col gap-5">
              {CASOS.map((c, i) => (
                <Revela key={c.nome} d={60}>
                  <article className="im-spot im-card group relative grid items-center gap-8 overflow-hidden rounded-[24px] border border-black/[.07] bg-white p-4 md:grid-cols-2 md:gap-10 md:p-5">
                    <Feixe />
                    <div className={`overflow-hidden rounded-[16px] border border-black/[.08] bg-[#eceae3] ${i % 2 === 1 ? "md:order-2" : ""}`}>
                      <div className="flex gap-1.5 border-b border-black/[.06] px-3 py-2.5"><span className="h-2 w-2 rounded-full bg-black/15" /><span className="h-2 w-2 rounded-full bg-black/15" /><span className="h-2 w-2 rounded-full bg-black/15" /></div>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={c.img} alt={c.nome} loading="lazy" className="block aspect-[16/10] w-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.035]" />
                    </div>
                    <div className="px-2 pb-4 md:px-4 md:pb-0">
                      <span className="flex items-center gap-3 font-mono text-[10.5px] uppercase tracking-[.18em] text-green-2">{String(i + 1).padStart(2, "0")}<span className="h-px w-6 bg-green-2/50" />{c.selo}</span>
                      <h3 className="mt-4 text-[30px] font-semibold leading-[1.1] tracking-[-0.04em] text-graphite">{c.nome}</h3>
                      <p className="mt-4 text-[15px] leading-[1.65] text-text">{c.d}</p>
                      <div className="mt-6 flex gap-8 border-t border-black/[.07] pt-6">
                        {c.m.map((m) => <div key={m.t}><span className="block text-[24px] font-semibold leading-none tracking-[-0.04em] text-graphite"><Conta v={m.v} /></span><span className="mt-1.5 block font-mono text-[10px] uppercase tracking-[.14em] text-muted">{m.t}</span></div>)}
                      </div>
                      <div className="mt-6 flex flex-wrap gap-2">
                        {c.tags.map((t) => <span key={t} className="rounded-full border border-black/[.08] px-3 py-1 text-[12px] text-text">{t}</span>)}
                      </div>
                    </div>
                  </article>
                </Revela>
              ))}
            </div>
            <Revela className="mt-8"><a href="https://portfolio.4profitai.com" target="_blank" rel="noopener" className="inline-flex items-center gap-2 text-[15px] font-medium text-green underline decoration-green/30 underline-offset-[6px] hover:decoration-green">Ver todos os produtos no portfólio <Seta /></a></Revela>
          </div>
        </section>

        {/* 05 · para quem é */}
        <section className="relative overflow-hidden bg-[#0b2e24] text-white">
          <div aria-hidden className="im-orbe im-orbe-1" />
          <div className="relative mx-auto grid max-w-6xl gap-12 px-5 py-24 md:grid-cols-[.9fr_1.1fr] md:px-8 md:py-28">
            <div>
              <Revela><Rotulo n="05" t="Para quem é" escuro /></Revela>
              <Revela d={60}><h2 className="mt-6 text-[34px] font-semibold leading-[1.05] tracking-[-0.045em] sm:text-[46px]">Para quem vai levar IA para dentro da operação.</h2></Revela>
            </div>
            <ul className="flex flex-col border-t border-white/10">
              {PARA.map((p, i) => (
                <Revela key={p} d={i * 60}>
                  <li className="im-spot im-spot-d group flex items-center gap-5 border-b border-white/10 px-2 py-6 text-[16.5px] text-white/85 transition-colors duration-300 hover:text-white">
                    <span className="font-mono text-[11px] text-[#7ee2b8]">{String(i + 1).padStart(2, "0")}</span>{p}
                    <span className="ml-auto text-white/25 transition-[transform,color] duration-300 group-hover:translate-x-1 group-hover:text-[#7ee2b8]"><Seta /></span>
                  </li>
                </Revela>
              ))}
            </ul>
          </div>
        </section>

        {/* 06 · quem conduz (padrão "O construtor" do portfólio) */}
        <section id="quem" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-24 md:px-8 md:py-32">
          <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
            <div>
              <Revela><Rotulo n="06" t="Quem conduz" /></Revela>
              <Revela d={60}><h2 className={`${H} mt-6 text-[40px] leading-[1] sm:text-[54px]`}>Leandro M. Mallet</h2></Revela>
              <Revela d={100}><p className="mt-3 font-mono text-[10.5px] uppercase tracking-[.16em] text-muted">Arquiteto de IA aplicada · Fundador da Veriddan AI Studio</p></Revela>
              <Revela d={140}>
                <p className="mt-8 text-[24px] font-medium leading-[1.35] tracking-[-0.025em] text-graphite"><span className="text-green-2">Não comecei em tecnologia.</span> Comecei em engenharia de energia, gerenciando portfólios de R$200M+ e liderando organizações com 180 pessoas. Diretor aos 33. CFO aos 34.</p>
              </Revela>
              <Revela d={180}>
                <p className="mt-6 max-w-[54ch] text-[15.5px] leading-[1.7] text-text">Então descobri que <strong className="font-semibold text-graphite">a IA podia assumir departamentos inteiros</strong>, não na teoria, na prática. Hoje lidero a <strong className="font-semibold text-graphite">4Profit AI LLC</strong> (Delaware, EUA) e a <strong className="font-semibold text-graphite">Veriddan AI Studio</strong>, e cada produto que entrego resolve <span className="text-green-2">um problema real de um negócio real</span>.</p>
              </Revela>
              <Revela d={220}><a href="https://portfolio.4profitai.com" target="_blank" rel="noopener" className="mt-7 inline-flex items-center gap-2 text-[15px] font-medium text-green underline decoration-green/30 underline-offset-[6px] hover:decoration-green">Ver o portfólio <Seta /></a></Revela>
            </div>
            <div className="flex flex-col lg:pt-12">
              {TRAJETORIA.map((p, i) => (
                <Revela key={p.t} d={i * 60}>
                  <div className={`im-spot -mx-4 flex gap-5 rounded-[18px] px-4 py-7 transition-colors duration-300 hover:bg-white/60 ${i > 0 ? "border-t border-black/[.08]" : ""}`}>
                    <Icone n={p.ic} />
                    <div>
                      <h3 className="text-[17px] font-semibold tracking-[-0.02em] text-graphite">{p.t}</h3>
                      <p className="mt-2 text-[14.5px] leading-[1.65] text-text">{p.d}</p>
                    </div>
                  </div>
                </Revela>
              ))}
            </div>
          </div>
        </section>

        {/* 07 · investimento: certificado + preço + garantia */}
        <section id="investimento" className="relative scroll-mt-24 overflow-hidden border-t border-black/[.08] bg-white/40">
          <div className="relative mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-32">
            <div className="text-center">
              <Revela><Rotulo n="07" t="Investimento" centro /></Revela>
              <Revela d={60}><h2 className={`${H} mx-auto mt-6 max-w-[18ch] text-[36px] leading-[1.05] sm:text-[52px]`}>Um projeto real que vira 40 horas de certificado.</h2></Revela>
            </div>
            <div className="mt-16 grid items-center gap-12 lg:grid-cols-[1.15fr_.85fr] lg:gap-14">
              <Revela d={80}>
                <Inclina><Certificado /></Inclina>
                <p className="mt-5 text-center font-mono text-[10.5px] uppercase tracking-[.16em] text-muted">Certificado de 40 horas · emitido pela Veriddan AI Studio</p>
              </Revela>
              <Revela d={140}>
                <div className="im-spot im-card relative overflow-hidden rounded-[28px] border border-black/[.08] bg-white p-8 sm:p-10">
                  <Feixe />
                  <span className="font-mono text-[10.5px] uppercase tracking-[.18em] text-green-2">Vaga na turma que você escolher</span>
                  <div className="mt-5 flex items-baseline gap-2">
                    <span className="text-[22px] font-semibold tracking-[-0.03em] text-graphite">R$</span>
                    <span className="text-[68px] font-semibold leading-none tracking-[-0.06em] text-graphite"><Desce de={25000} para={8000} /></span>
                  </div>
                  <span className="mt-2 block text-[14px] text-muted">por vaga · vagas limitadas</span>
                  <span className="mt-5 inline-flex items-center gap-2.5 rounded-full border border-green-2/25 bg-green-2/[.08] px-4 py-2 text-[15px] font-semibold tracking-[-0.01em] text-green-2">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="5" width="20" height="14" rx="2" /><path d="M2 10h20" /></svg>
                    Pagamento em até 12x
                  </span>
                  <ul className="mt-8 flex flex-col gap-3.5 border-t border-black/[.07] pt-7">
                    {INCLUI.map((x) => (
                      <li key={x} className="flex gap-3.5 text-[15px] leading-[1.5] text-graphite">
                        <span className="mt-0.5 flex h-5 w-5 flex-none items-center justify-center rounded-full bg-green-2/10 text-green-2">
                          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg>
                        </span>{x}
                      </li>
                    ))}
                  </ul>
                  <Botao onClick={() => abrir("preco")} className="mt-9 w-full" />
                  <div className="mt-6 flex gap-4 rounded-[18px] border border-green-2/15 bg-green-2/[.05] p-5">
                    <Icone n="escudo" />
                    <div>
                      <span className="block text-[15px] font-semibold tracking-[-0.02em] text-graphite">Satisfação garantida ou o seu dinheiro de volta</span>
                      <span className="mt-1 block text-[13.5px] leading-[1.55] text-text">Não era o que você esperava? Devolvemos o valor. Basta pedir antes da emissão do certificado.</span>
                    </div>
                  </div>
                </div>
              </Revela>
            </div>
          </div>
        </section>

        {/* perguntas */}
        <section id="perguntas" className="mx-auto max-w-3xl scroll-mt-24 px-5 pb-24 md:pb-32">
          <Revela><Rotulo n="08" t="Perguntas frequentes" /></Revela>
          <Revela d={60}><h2 className={`${H} mt-6 text-[34px] leading-[1.05] sm:text-[44px]`}>Antes de registrar seu interesse.</h2></Revela>
          <div className="mt-10 border-t border-black/[.08]">
            {FAQ.map((f) => <Pergunta key={f.q} q={f.q} a={f.a} />)}
          </div>
        </section>

        {/* chamada final */}
        <section className="px-3 pb-28 md:px-5">
          <div className="relative mx-auto max-w-[1400px] overflow-hidden rounded-[32px] bg-[#0b2e24] px-6 py-20 text-center text-white md:py-28">
            <div aria-hidden className="im-anel" />
            <div aria-hidden className="im-anel im-anel-2" />
            <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(126,226,184,.14),transparent)]" />
            <span className="relative font-mono text-[11px] uppercase tracking-[.2em] text-[#7ee2b8]">Turma 1: 7 a 9 · Turma 2: 28 a 30 de janeiro · Zoom</span>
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
        .im-rv{opacity:0;transform:translateY(26px);filter:blur(6px);transition:opacity .9s cubic-bezier(.22,1,.36,1),transform .9s cubic-bezier(.22,1,.36,1),filter .9s cubic-bezier(.22,1,.36,1)}
        .im-rv.im-on{opacity:1;transform:none;filter:none}
        .im-progresso{position:fixed;top:0;left:0;right:0;height:2px;z-index:60;pointer-events:none;transform-origin:0 50%;transform:scaleX(var(--p,0));background:linear-gradient(90deg,#0b4a37,#0f6b4f,#3ee0a6);box-shadow:0 0 12px rgba(62,224,166,.7)}
        .im-grao{position:fixed;inset:-50%;width:200%;height:200%;z-index:55;pointer-events:none;opacity:.05;mix-blend-mode:multiply;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");animation:im-grao 8s steps(8) infinite}
        @keyframes im-grao{0%,100%{transform:translate(0,0)}25%{transform:translate(-2%,1%)}50%{transform:translate(1%,-2%)}75%{transform:translate(-1%,2%)}}
        .im-nav a.im-ativo{background:#0b2e24;color:#fff}
        .im-ticker{mask-image:linear-gradient(90deg,transparent,#000 10%,#000 90%,transparent);-webkit-mask-image:linear-gradient(90deg,transparent,#000 10%,#000 90%,transparent)}
        .im-ticker-trilho{animation:im-ticker 45s linear infinite}
        .im-ticker:hover .im-ticker-trilho{animation-play-state:paused}
        @keyframes im-ticker{to{transform:translateX(-50%)}}
        .im-beam{position:absolute;top:-1px;left:0;z-index:2;width:28%;height:1px;pointer-events:none;background:linear-gradient(90deg,transparent,rgba(15,107,79,.85),transparent);animation:im-beam 7s cubic-bezier(.22,1,.36,1) infinite}
        .im-beam-d{background:linear-gradient(90deg,transparent,rgba(126,226,184,.9),transparent)}
        @keyframes im-beam{0%{transform:translateX(-110%)}60%,100%{transform:translateX(380%)}}
        .im-spot{position:relative}
        .im-spot::after{content:'';position:absolute;inset:0;border-radius:inherit;pointer-events:none;opacity:0;transition:opacity .4s;background:radial-gradient(420px circle at var(--mx,50%) var(--my,0%),rgba(15,107,79,.09),transparent 45%)}
        .im-spot-d::after{background:radial-gradient(420px circle at var(--mx,50%) var(--my,0%),rgba(126,226,184,.10),transparent 45%)}
        .im-spot:hover::after{opacity:1}
        .im-card{transition:transform .5s cubic-bezier(.22,1,.36,1),box-shadow .5s cubic-bezier(.22,1,.36,1)}
        .im-card:hover{transform:translateY(-4px);box-shadow:0 34px 70px -36px rgba(11,74,55,.45),0 0 44px -20px rgba(62,224,166,.45)}
        .im-tilt{transform:rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg));transition:transform .6s cubic-bezier(.22,1,.36,1);transform-style:preserve-3d;will-change:transform}
        .im-orbe{position:absolute;border-radius:50%;pointer-events:none;filter:blur(40px)}
        .im-orbe-1{top:-25%;right:-12%;width:820px;height:820px;background:radial-gradient(circle,rgba(34,211,197,.18) 0%,rgba(62,224,166,.07) 35%,transparent 65%);animation:im-drift 18s cubic-bezier(.22,1,.36,1) infinite alternate}
        .im-orbe-2{bottom:-30%;left:-15%;width:720px;height:720px;background:radial-gradient(circle,rgba(62,224,166,.10) 0%,rgba(34,211,197,.05) 40%,transparent 70%);filter:blur(50px);animation:im-drift 22s cubic-bezier(.22,1,.36,1) infinite alternate-reverse}
        @keyframes im-drift{from{transform:translate(0,0) scale(1)}to{transform:translate(-40px,30px) scale(1.08)}}
        .im-anel{position:absolute;top:50%;left:50%;width:min(760px,130vw);aspect-ratio:1;transform:translate(-50%,-50%);border-radius:50%;pointer-events:none;opacity:.8;background:conic-gradient(from 0deg,transparent 0deg,rgba(62,224,166,.55) 60deg,transparent 120deg,rgba(34,211,197,.35) 220deg,transparent 280deg);-webkit-mask:radial-gradient(circle,transparent 69.5%,#000 70%,#000 70.4%,transparent 71%);mask:radial-gradient(circle,transparent 69.5%,#000 70%,#000 70.4%,transparent 71%);animation:im-anel 22s linear infinite}
        .im-anel-2{width:min(1060px,180vw);opacity:.45;animation-duration:34s;animation-direction:reverse}
        .im-selo{animation:im-selo 30s linear infinite;transform-origin:50% 50%}
        @keyframes im-selo{to{transform:rotate(360deg)}}
        @keyframes im-anel{to{transform:translate(-50%,-50%) rotate(360deg)}}
        @media (prefers-reduced-motion: reduce){html{scroll-behavior:auto}.im-rv{opacity:1;transform:none;filter:none;transition:none}.im-dot,.im-glow,.im-linha,.im-cursor,.im-grao,.im-ticker-trilho,.im-beam,.im-orbe,.im-anel,.im-selo{animation:none}.im-tilt{transform:none}}
      `}</style>
    </div>
  );
}
