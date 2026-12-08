"use client";

import { useEffect, useRef, useState } from "react";
import { SERVICOS, rotulo, servicoDe, type Servico } from "@/lib/links";
import { whatsappUrl } from "@/lib/i18n";

/* Página de links da Veriddan. Cada serviço abre uma qualificação curta
 * (uma pergunta por tela, contato no fim) que cria o lead no Vortex.
 * "Empreenda com IA" leva ao funil próprio. Cada passo é contado no Vortex. */

const LOGO = "https://heqrvpoebkmliwnslxpi.supabase.co/storage/v1/object/public/brand-assets/workspaces/veridian/logo.png";

export const btn =
  "relative w-full overflow-hidden rounded-full bg-green-3 px-6 py-[17px] text-[15px] font-medium tracking-[0.01em] text-white shadow-[inset_0_1px_0_rgba(255,255,255,.18),0_18px_40px_-18px_rgba(11,74,55,.85)] transition-[transform,background-color,opacity] duration-300 hover:bg-green active:scale-[.985] disabled:cursor-not-allowed disabled:opacity-35 disabled:shadow-none";
// Páginas próprias (ex.: Imersão) usam uma cor de destaque só no botão principal.
const btnDestaque = btn.replace("bg-green-3", "bg-[#6d28ff]").replace("hover:bg-green", "hover:bg-[#5b1ee0]").replace("shadow-[inset_0_1px_0_rgba(255,255,255,.18),0_18px_40px_-18px_rgba(11,74,55,.85)]", "shadow-[inset_0_1px_0_rgba(255,255,255,.18),0_0_26px_rgba(124,58,255,.45),0_14px_34px_-12px_rgba(109,40,255,.7)]");
const campoCls =
  "block w-full rounded-2xl border border-line bg-white/80 px-5 py-4 text-[16px] text-graphite outline-none backdrop-blur transition-[border-color,box-shadow] duration-300 placeholder:text-muted/60 focus:border-green focus:shadow-[0_0_0_5px_rgba(15,93,69,.08)]";

export function lerUtm(): Record<string, string> {
  const q = new URLSearchParams(window.location.search);
  const utm: Record<string, string> = {};
  for (const k of ["utm_source", "utm_medium", "utm_campaign", "utm_content"]) { const v = q.get(k); if (v) utm[k] = v.slice(0, 120); }
  return utm;
}

export function registrar(evento: string, utm: Record<string, string>, pagina = "/pt/links") {
  try {
    const prefixo = pagina.split("/").filter(Boolean).pop() || "links";
    fetch("https://vortex.4profitai.com/api/capture/page-event", {
      method: "POST", keepalive: true, headers: { "Content-Type": "text/plain" },
      body: JSON.stringify({ event: (prefixo + ":" + evento).slice(0, 60), company: "veridian-ai-studio", page_path: pagina, referrer: document.referrer || undefined, ...utm }),
    }).catch(() => {});
  } catch {}
}

export function Seta() {
  return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>;
}

export function Em({ children, i = 0, className = "" }: { children: React.ReactNode; i?: number; className?: string }) {
  return <div className={`lk-em ${className}`} style={{ animationDelay: `${120 + i * 70}ms` }}>{children}</div>;
}

const SANS = "font-sans font-semibold tracking-[-0.035em]";
const tituloCls = (sv?: Servico) => (sv?.pagina ? SANS : "font-cormorant tracking-[-0.012em]");

export function Moldura({ children, servico, onVoltar }: { children: React.ReactNode; servico?: Servico; onVoltar?: () => void }) {
  return (
    <div className="relative flex min-h-[100svh] flex-col bg-studio">
      <div aria-hidden className="pointer-events-none fixed inset-0 bg-[radial-gradient(1100px_520px_at_88%_-12%,rgba(15,93,69,.10),transparent_60%),radial-gradient(820px_460px_at_-6%_108%,rgba(184,146,90,.13),transparent_60%)]" />
      {servico && (
        <header className="relative z-10 mx-auto flex w-full max-w-xl items-center justify-between px-5 pb-4 pt-5">
          <button type="button" onClick={onVoltar} className="flex items-center gap-2.5" aria-label="Voltar">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={LOGO} alt="Veriddan" className="h-7 w-7 rounded-md object-contain" />
            <span className={servico.pagina ? "text-[15px] font-semibold tracking-[-0.02em] text-graphite" : "font-cormorant text-[19px] text-graphite"}>Veriddan</span>
          </button>
          <span className={servico.pagina ? "max-w-[55%] truncate text-right font-mono text-[10.5px] uppercase tracking-[0.16em] text-green" : "max-w-[55%] truncate text-right font-cormorant text-[16px] italic text-green"}>{servico.titulo}</span>
        </header>
      )}
      <div className="relative z-10 flex flex-1 flex-col">{children}</div>
      <style>{`
        .lk-em{animation:lk-em .7s cubic-bezier(.22,1,.36,1) both}
        @keyframes lk-em{from{opacity:0;transform:translateY(14px);filter:blur(4px)}to{opacity:1;transform:none;filter:none}}
        .lk-brilho{animation:lk-brilho 6.5s cubic-bezier(.4,0,.2,1) infinite}
        @keyframes lk-brilho{0%{transform:translateX(0) skewX(-18deg)}22%,100%{transform:translateX(420%) skewX(-18deg)}}
        .lk-pulso{animation:lk-pulso 2.4s ease-in-out infinite}
        @keyframes lk-pulso{0%,100%{opacity:1;box-shadow:0 0 0 0 rgba(212,184,134,.55)}50%{opacity:.7;box-shadow:0 0 0 5px rgba(212,184,134,0)}}
        .lk-seta{animation:lk-seta 2.8s ease-in-out infinite}
        @keyframes lk-seta{0%,70%,100%{transform:none}80%{transform:translateX(4px)}90%{transform:translateX(0)}}
        @media (prefers-reduced-motion: reduce){.lk-em,.lk-brilho,.lk-pulso,.lk-seta{animation:none}}
      `}</style>
    </div>
  );
}

function Progresso({ idx, total, onVoltar, verde }: { idx: number; total: number; onVoltar: () => void; verde?: boolean }) {
  const pct = Math.round((idx / total) * 100);
  return (
    <div className="mx-auto flex w-full max-w-xl items-center gap-4 px-5">
      <button type="button" onClick={onVoltar} aria-label="Voltar" className="-ml-2 rounded-full p-2 text-muted transition-colors hover:text-green">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M15 18l-6-6 6-6" /></svg>
      </button>
      <div className="relative h-[2px] flex-1 rounded-full bg-line">
        <div className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-green-3 to-green transition-[width] duration-700 ease-[cubic-bezier(.22,1,.36,1)]" style={{ width: `${pct}%` }} />
        <span className={`absolute top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full ${verde ? "bg-green shadow-[0_0_0_4px_rgba(15,93,69,.15)]" : "bg-gold shadow-[0_0_0_4px_rgba(184,146,90,.18)]"} transition-[left] duration-700 ease-[cubic-bezier(.22,1,.36,1)]`} style={{ left: `${pct}%` }} />
      </div>
      <span className="w-6" />
    </div>
  );
}

/* --------------------------------- links -------------------------------- */

const CURTO: Record<string, string> = {
  mentoria: "Mentoria de IA para Negócios",
  "in-company": "Treinamentos in company",
  "departamento-ia": "Departamento de IA",
  "crm-erp": "CRM/ERP sob medida",
  aceleracao: "Aceleração de Startups",
  empreenda: "Empreenda com IA",
};

/* Luz que segue o ponteiro (mouse ou dedo) e onda no clique/toque. */
function Efeitos() {
  const luz = useRef<HTMLDivElement>(null);
  const anel = useRef<HTMLDivElement>(null);
  const ondas = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let x = window.innerWidth / 2, y = window.innerHeight * 0.35, lx = x, ly = y, ax = x, ay = y, raf = 0, ativo = false;
    const fino = window.matchMedia("(pointer: fine)").matches;
    const loop = () => {
      lx += (x - lx) * 0.08; ly += (y - ly) * 0.08;
      ax += (x - ax) * 0.22; ay += (y - ay) * 0.22;
      if (luz.current) luz.current.style.transform = `translate3d(${lx - 260}px,${ly - 260}px,0)`;
      if (anel.current) anel.current.style.transform = `translate3d(${ax - 18}px,${ay - 18}px,0)`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    const mover = (e: PointerEvent) => {
      x = e.clientX; y = e.clientY;
      if (!ativo) { ativo = true; luz.current?.classList.add("on"); if (fino) anel.current?.classList.add("on"); }
      const card = (e.target as HTMLElement).closest<HTMLElement>(".lk-btn");
      if (card) { const r = card.getBoundingClientRect(); card.style.setProperty("--x", `${e.clientX - r.left}px`); card.style.setProperty("--y", `${e.clientY - r.top}px`); }
    };
    const tocar = (e: PointerEvent) => {
      mover(e);
      anel.current?.classList.add("down");
      const box = ondas.current; if (!box) return;
      for (let k = 0; k < 2; k++) {
        const o = document.createElement("span");
        o.className = "lk-onda"; o.style.left = `${e.clientX}px`; o.style.top = `${e.clientY}px`; o.style.animationDelay = `${k * 120}ms`;
        box.appendChild(o); setTimeout(() => o.remove(), 1100);
      }
    };
    const soltar = () => anel.current?.classList.remove("down");
    window.addEventListener("pointermove", mover, { passive: true });
    window.addEventListener("pointerdown", tocar, { passive: true });
    window.addEventListener("pointerup", soltar, { passive: true });
    return () => { cancelAnimationFrame(raf); window.removeEventListener("pointermove", mover); window.removeEventListener("pointerdown", tocar); window.removeEventListener("pointerup", soltar); };
  }, []);
  return (
    <>
      <div ref={luz} aria-hidden className="lk-luz" />
      <div ref={anel} aria-hidden className="lk-anel" />
      <div ref={ondas} aria-hidden className="pointer-events-none fixed inset-0 z-50" />
    </>
  );
}

function Links({ onEscolher, utm }: { onEscolher: (s: Servico) => void; utm: Record<string, string> }) {
  const qs = new URLSearchParams(utm).toString();
  return (
    <div className="lk-palco relative min-h-[100svh] overflow-hidden text-white">
      <div aria-hidden className="lk-aurora" />
      <div aria-hidden className="lk-grade" />
      <div aria-hidden className="lk-grao" />
      <Efeitos />
      <main className="relative z-10 mx-auto flex min-h-[100svh] w-full max-w-[420px] flex-col px-5 pb-8 pt-[clamp(28px,7vh,64px)]">
        <Em i={0} className="flex flex-col items-center text-center">
          <div className="lk-logo relative grid h-[84px] w-[84px] place-items-center">
            <span aria-hidden className="lk-halo absolute inset-0 rounded-full" />
            <span aria-hidden className="absolute inset-[3px] rounded-full bg-[#06261d] shadow-[inset_0_1px_0_rgba(255,255,255,.12),0_18px_50px_-10px_rgba(212,184,134,.35)]" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={LOGO} alt="Veriddan" className="relative h-[46px] w-[46px] object-contain drop-shadow-[0_4px_14px_rgba(212,184,134,.35)]" />
          </div>
          <h1 className="lk-titulo mt-5 font-cormorant text-[42px] leading-none tracking-[-0.01em]">Veriddan</h1>
          <p className="mt-3 flex items-center gap-3 font-mono text-[10.5px] uppercase tracking-[0.32em] text-gold-soft/90">
            <span className="h-px w-7 bg-gradient-to-r from-transparent to-gold-soft/60" />AI Studio<span className="h-px w-7 bg-gradient-to-l from-transparent to-gold-soft/60" />
          </p>
          <p className="mt-4 max-w-[32ch] text-[14px] leading-[1.55] text-white/60">IA aplicada a negócios, do dono da empresa à equipe.</p>
        </Em>
        <nav className="mt-[clamp(22px,4.5vh,40px)] flex flex-col gap-2.5">
          {SERVICOS.map((s, i) => {
            const destaque = !!s.href;
            const cls = `lk-btn group relative flex w-full items-center gap-4 overflow-hidden rounded-[18px] py-3 pl-4 pr-3 text-left ${destaque ? "lk-dest" : ""}`;
            const conteudo = (
              <>
                <span aria-hidden className="lk-spot" />
                <span className="relative w-6 flex-none font-mono text-[11px] tracking-[0.06em] text-gold-soft/70">{String(i + 1).padStart(2, "0")}</span>
                <span className="relative min-w-0 flex-1">
                  <span className="block truncate font-cormorant text-[20.5px] leading-[1.15] text-white">{CURTO[s.slug] ?? s.titulo}</span>
                  <span className="mt-0.5 block truncate font-mono text-[9.5px] uppercase tracking-[0.2em] text-white/45 transition-colors duration-300 group-hover:text-gold-soft/85">{s.chamada}</span>
                </span>
                <span className="lk-ir relative grid h-9 w-9 flex-none place-items-center rounded-full"><Seta /></span>
              </>
            );
            return (
              <Em key={s.slug} i={i + 1}>
                {s.href
                  ? <a href={qs ? `${s.href}?${qs}` : s.href} onClick={() => registrar(`clique:${s.slug}`, utm)} className={cls}>{conteudo}</a>
                  : <button type="button" onClick={() => onEscolher(s)} className={cls}>{conteudo}</button>}
              </Em>
            );
          })}
        </nav>
        <Em i={SERVICOS.length + 1} className="mt-auto pt-8"><p className="text-center font-mono text-[10px] uppercase tracking-[0.28em] text-white/30">studio.veriddan.com</p></Em>
      </main>
      <style>{`
        .lk-em{animation:lk-em .8s cubic-bezier(.22,1,.36,1) both}
        @keyframes lk-em{from{opacity:0;transform:translateY(16px);filter:blur(6px)}to{opacity:1;transform:none;filter:none}}
        .lk-palco{background:#041c16}
        .lk-aurora{position:fixed;inset:-20%;pointer-events:none;background:
          radial-gradient(40% 35% at 20% 15%,rgba(18,120,88,.55),transparent 70%),
          radial-gradient(35% 30% at 85% 30%,rgba(212,184,134,.16),transparent 70%),
          radial-gradient(45% 40% at 60% 95%,rgba(11,74,55,.8),transparent 70%);
          filter:blur(30px);animation:lk-aurora 18s ease-in-out infinite alternate}
        @keyframes lk-aurora{0%{transform:translate3d(0,0,0) rotate(0)}50%{transform:translate3d(3%,-2%,0) rotate(4deg)}100%{transform:translate3d(-3%,3%,0) rotate(-3deg)}}
        .lk-grade{position:fixed;inset:0;pointer-events:none;opacity:.5;background-image:linear-gradient(rgba(255,255,255,.035) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.035) 1px,transparent 1px);background-size:44px 44px;-webkit-mask-image:radial-gradient(70% 55% at 50% 30%,#000,transparent);mask-image:radial-gradient(70% 55% at 50% 30%,#000,transparent)}
        .lk-grao{position:fixed;inset:0;pointer-events:none;opacity:.07;mix-blend-mode:overlay;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")}
        .lk-luz{position:fixed;left:0;top:0;width:520px;height:520px;border-radius:50%;pointer-events:none;z-index:1;opacity:0;transition:opacity .8s;background:radial-gradient(circle,rgba(212,184,134,.16),rgba(18,120,88,.10) 40%,transparent 68%);mix-blend-mode:screen}
        .lk-luz.on{opacity:1}
        .lk-anel{position:fixed;left:0;top:0;width:36px;height:36px;border-radius:50%;pointer-events:none;z-index:60;opacity:0;border:1px solid rgba(233,217,188,.55);transition:opacity .4s,scale .25s cubic-bezier(.22,1,.36,1),background-color .25s}
        .lk-anel.on{opacity:1}
        .lk-anel.down{scale:.6;background:rgba(233,217,188,.18)}
        .lk-onda{position:absolute;width:12px;height:12px;margin:-6px 0 0 -6px;border-radius:50%;border:1.5px solid rgba(233,217,188,.75);animation:lk-onda .9s cubic-bezier(.22,1,.36,1) both}
        @keyframes lk-onda{from{transform:scale(1);opacity:1}to{transform:scale(11);opacity:0}}
        .lk-halo{background:conic-gradient(from 0deg,rgba(233,217,188,0),rgba(233,217,188,.9),rgba(18,120,88,.6),rgba(233,217,188,0) 70%);animation:lk-gira 7s linear infinite}
        .lk-logo::after{content:"";position:absolute;inset:-22px;border-radius:50%;background:radial-gradient(circle,rgba(212,184,134,.22),transparent 65%);animation:lk-respira 4.5s ease-in-out infinite;pointer-events:none}
        @keyframes lk-gira{to{transform:rotate(360deg)}}
        @keyframes lk-respira{0%,100%{opacity:.55;transform:scale(.94)}50%{opacity:1;transform:scale(1.06)}}
        .lk-titulo{background:linear-gradient(100deg,#fff 30%,#e9d9bc 50%,#fff 70%);background-size:250% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:lk-reflexo 7s ease-in-out infinite}
        @keyframes lk-reflexo{0%,60%{background-position:100% 0}100%{background-position:-50% 0}}
        .lk-btn{background:linear-gradient(180deg,rgba(255,255,255,.065),rgba(255,255,255,.025));box-shadow:inset 0 1px 0 rgba(255,255,255,.08),0 14px 34px -22px rgba(0,0,0,.8);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);transition:transform .45s cubic-bezier(.22,1,.36,1),box-shadow .45s;isolation:isolate}
        .lk-btn::before{content:"";position:absolute;inset:0;border-radius:inherit;padding:1px;pointer-events:none;background:linear-gradient(135deg,rgba(255,255,255,.18),rgba(255,255,255,.04) 40%,rgba(255,255,255,.04) 60%,rgba(233,217,188,.22));-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude;transition:background .45s}
        .lk-btn:hover{transform:translateY(-2px);box-shadow:inset 0 1px 0 rgba(255,255,255,.12),0 22px 44px -20px rgba(0,0,0,.9),0 0 0 1px rgba(233,217,188,.08)}
        .lk-btn:hover::before{background:linear-gradient(135deg,rgba(233,217,188,.75),rgba(233,217,188,.12) 45%,rgba(18,120,88,.25) 70%,rgba(233,217,188,.55))}
        .lk-btn:active{transform:scale(.982)}
        .lk-spot{position:absolute;inset:0;border-radius:inherit;pointer-events:none;opacity:0;transition:opacity .4s;background:radial-gradient(220px circle at var(--x,50%) var(--y,50%),rgba(233,217,188,.16),transparent 60%)}
        .lk-btn:hover .lk-spot{opacity:1}
        .lk-ir{color:#e9d9bc;background:rgba(255,255,255,.06);box-shadow:inset 0 0 0 1px rgba(233,217,188,.25);transition:transform .45s cubic-bezier(.22,1,.36,1),background-color .35s,color .35s}
        .lk-btn:hover .lk-ir{transform:translateX(3px);background:#e9d9bc;color:#0b4a37}
        .lk-dest{background:linear-gradient(120deg,rgba(212,184,134,.2),rgba(18,120,88,.28) 55%,rgba(255,255,255,.04))}
        .lk-dest::before{background:linear-gradient(120deg,rgba(233,217,188,.85),rgba(233,217,188,.15) 40%,rgba(233,217,188,.15) 60%,rgba(233,217,188,.7))}
        .lk-dest .lk-ir{background:#e9d9bc;color:#0b4a37}
        .lk-dest::after{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;background:linear-gradient(105deg,transparent 35%,rgba(255,255,255,.14) 50%,transparent 65%);background-size:250% 100%;animation:lk-reflexo 5s ease-in-out infinite}
        @media (prefers-reduced-motion: reduce){.lk-em,.lk-aurora,.lk-halo,.lk-logo::after,.lk-titulo,.lk-dest::after{animation:none}}
      `}</style>
    </div>
  );
}

/* ------------------------------ qualificação ----------------------------- */

export function Formulario({ s, utm, onSair }: { s: Servico; utm: Record<string, string> ; onSair: () => void }) {
  const [passo, setPasso] = useState(0);
  const [r, setR] = useState<Record<string, string>>({});
  const [nome, setNome] = useState("");
  const [whats, setWhats] = useState("");
  const [email, setEmail] = useState("");
  const [enviando, setEnviando] = useState(false);
  const [erro, setErro] = useState("");
  const [feito, setFeito] = useState(false);
  const total = s.perguntas.length + 1;
  const tx = (pt: string, en: string) => (s.en ? en : pt);
  const visto = useRef("");

  useEffect(() => {
    const chave = feito ? "fim" : passo < s.perguntas.length ? `q:${s.perguntas[passo].campo}` : "contato";
    if (visto.current === chave) return;
    visto.current = chave;
    registrar(`${s.slug}:${chave}`, utm, s.pagina);
    window.scrollTo({ top: 0 });
  }, [passo, feito, s, utm]);

  const voltar = () => (passo === 0 ? onSair() : setPasso(passo - 1));
  const digitos = whats.replace(/\D/g, "");
  const valido = nome.trim().length >= 2 && digitos.length >= 10 && digitos.length <= 13 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

  const resumo = s.perguntas.filter((p) => r[p.campo]).map((p) => `*${p.curto ?? p.titulo}:* ${rotulo(s, p.campo, r[p.campo])}`).join("\n");
  const msg = `Olá, Leandro! Sou ${nome.trim()} e quero saber mais sobre *${s.titulo}*.\n\n${resumo}${email.trim() ? `\n*E-mail:* ${email.trim()}` : ""}`;

  async function enviar(ev: React.FormEvent) {
    ev.preventDefault();
    if (!valido || enviando) return;
    setEnviando(true); setErro("");
    const res = await fetch("/api/servicos", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ servico: s.slug, respostas: r, nome: nome.trim(), whatsapp: whats, email: email.trim(), utm, website: (ev.currentTarget as HTMLFormElement).website?.value || "" }),
    }).then((x) => x.json().catch(() => ({ ok: false }))).catch(() => ({ ok: false }));
    setEnviando(false);
    if (res.ok) {
      setFeito(true);
      const alvo = s.destino && s.destino.urls[r[s.destino.campo]];
      if (alvo) {
        registrar(`${s.slug}:destino:${r[s.destino!.campo]}`, utm, s.pagina);
        const q = new URLSearchParams({ ...utm, utm_campaign: utm.utm_campaign || `post-${s.slug}` }).toString();
        setTimeout(() => { window.location.href = `${alvo}?${q}`; }, 1200);
        return;
      }
      if (!s.pagina) {
        registrar(`${s.slug}:whatsapp-auto`, utm, s.pagina);
        setTimeout(() => { window.location.href = whatsappUrl(msg); }, 1400);
      }
    }
    else setErro(tx("Não conseguimos salvar agora. Toque abaixo para falar com a gente pelo WhatsApp.", "We couldn't save it right now. Tap below to reach us on WhatsApp."));
  }

  const primeiro = nome.trim().split(" ")[0];

  if (feito) {
    return (
      <Moldura servico={s} onVoltar={onSair}>
        <main className="mx-auto flex w-full max-w-xl flex-1 flex-col justify-center px-5 pb-16 text-center">
          <Em i={0}><span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-mint text-green">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg>
          </span></Em>
          <Em i={1}><h1 className={`mt-6 ${tituloCls(s)} text-[38px] leading-[1.08] text-graphite`}>{primeiro ? tx(`Recebemos, ${primeiro}.`, `Thanks, ${primeiro}.`) : tx("Recebemos.", "Thanks.")}</h1></Em>
          <Em i={2}><p className="mx-auto mt-4 max-w-[32ch] text-[15.5px] leading-[1.6] text-text">{s.destino ? tx("Abrindo a próxima página…", "Opening the next page…") : s.pagina ? "O Leandro vai te chamar no WhatsApp com os detalhes da turma." : "Abrindo o WhatsApp para você falar direto com o Leandro…"}</p></Em>
        </main>
        <div className="sticky bottom-0 mt-auto w-full px-5 pb-5 pt-6"><div className="mx-auto max-w-xl">
          <a href={whatsappUrl(msg)} target="_blank" rel="noopener" onClick={() => registrar(`${s.slug}:whatsapp`, utm, s.pagina)} className={`${s.pagina ? btnDestaque : btn} flex items-center justify-center`}>{tx("Falar agora no WhatsApp", "Talk to us on WhatsApp")}</a>
          <button type="button" onClick={onSair} className="mt-3 w-full py-2 text-[14px] text-muted hover:text-green">{s.pagina ? tx("Voltar", "Back") : "Voltar aos links"}</button>
        </div></div>
      </Moldura>
    );
  }

  if (passo < s.perguntas.length) {
    const p = s.perguntas[passo];
    return (
      <Moldura servico={s} onVoltar={onSair}>
        <Progresso idx={passo} total={total} onVoltar={voltar} verde={!!s.pagina} />
        <main key={p.campo} className="mx-auto flex w-full max-w-xl flex-1 flex-col px-5 pb-16 pt-10">
          <Em i={0}><h1 className={`text-center ${tituloCls(s)} text-[31px] leading-[1.1] text-graphite sm:text-[38px]`}>{p.titulo}</h1></Em>
          {p.nota && <Em i={1}><p className="mx-auto mt-4 max-w-[36ch] text-center text-[14.5px] leading-[1.55] text-text">{p.nota}</p></Em>}
          <div className="mt-8 flex flex-col gap-3">
            {p.opcoes.map((o, i) => {
              const marcado = r[p.campo] === o.v;
              return (
                <Em key={o.v} i={i + 2}>
                  <button type="button"
                    onClick={() => { setR({ ...r, [p.campo]: o.v }); setTimeout(() => setPasso(passo + 1), 220); }}
                    className={`w-full rounded-2xl border px-5 py-4 text-left text-[15.5px] transition-[border-color,background-color,box-shadow] duration-300 ${
                      marcado ? "border-green bg-mint text-graphite shadow-[0_0_0_4px_rgba(15,93,69,.08)]" : "border-line bg-white/85 text-graphite hover:border-green/40"
                    }`}>{o.t}</button>
                </Em>
              );
            })}
          </div>
        </main>
      </Moldura>
    );
  }

  return (
    <Moldura servico={s} onVoltar={onSair}>
      <Progresso idx={passo} total={total} onVoltar={voltar} verde={!!s.pagina} />
      <main className="mx-auto flex w-full max-w-xl flex-1 flex-col px-5 pb-10 pt-10">
        <form id="lk-contato" onSubmit={enviar} className="flex flex-col gap-3">
          <Em i={0}><h1 className={`mb-5 text-center ${tituloCls(s)} text-[31px] leading-[1.1] text-graphite sm:text-[38px]`}>{s.contato ?? "Para onde enviamos a proposta?"}</h1></Em>
          <Em i={1}><input className={campoCls} placeholder={tx("Seu nome", "Your name")} autoComplete="name" value={nome} onChange={(e) => setNome(e.target.value)} /></Em>
          <Em i={2}><input className={campoCls} placeholder={tx("WhatsApp com DDD", "WhatsApp with country code")} inputMode="tel" autoComplete="tel" value={whats} onChange={(e) => setWhats(e.target.value)} /></Em>
          <Em i={3}><input className={campoCls} placeholder={tx("Seu e-mail", "Your email")} type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} /></Em>
          <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
          <Em i={4}><p className="mt-1 text-center text-[12.5px] text-muted">{tx("Seus dados ficam só com a Veriddan e são usados apenas para este contato.", "Your details stay with Veriddan and are only used for this contact.")}</p></Em>
          {erro && <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {erro} <a className="underline" href={whatsappUrl(msg)} target="_blank" rel="noopener">{tx("Abrir WhatsApp", "Open WhatsApp")}</a>
          </div>}
        </form>
      </main>
      <div className="sticky bottom-0 mt-auto w-full px-5 pb-5 pt-6 [background:linear-gradient(to_top,var(--color-studio)_55%,transparent)]">
        <div className="mx-auto max-w-xl"><button type="submit" form="lk-contato" className={s.pagina ? btnDestaque : btn} disabled={!valido || enviando}>{enviando ? tx("Enviando…", "Sending…") : tx("Enviar", "Send")}</button></div>
      </div>
    </Moldura>
  );
}

/* -------------------------------- principal ------------------------------- */

export function PaginaLinks() {
  const [utm, setUtm] = useState<Record<string, string> | null>(null);
  const [aberto, setAberto] = useState<Servico | null>(null);

  useEffect(() => {
    const u = lerUtm();
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setUtm(u);
    const s = servicoDe(new URLSearchParams(window.location.search).get("s") || "");
    if (s) setAberto(s);
    registrar(s ? `abriu:${s.slug}` : "view", u);
    const onPop = () => setAberto(servicoDe(new URLSearchParams(window.location.search).get("s") || "") || null);
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  if (!utm) return <div className="min-h-[100svh] bg-studio" />;

  const abrir = (s: Servico) => {
    registrar(`clique:${s.slug}`, utm);
    const q = new URLSearchParams(window.location.search); q.set("s", s.slug);
    window.history.pushState(null, "", `?${q.toString()}`);
    setAberto(s);
  };
  const fechar = () => {
    const q = new URLSearchParams(window.location.search); q.delete("s");
    const qs = q.toString();
    window.history.pushState(null, "", qs ? `?${qs}` : window.location.pathname);
    setAberto(null);
    window.scrollTo({ top: 0 });
  };

  return aberto ? <Formulario key={aberto.slug} s={aberto} utm={utm} onSair={fechar} /> : <Links onEscolher={abrir} utm={utm} />;
}
