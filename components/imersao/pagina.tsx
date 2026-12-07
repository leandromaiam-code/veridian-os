"use client";

import { useEffect, useState } from "react";
import { IMERSAO } from "@/lib/links";
import { Em, Formulario, Moldura, Seta, btn, lerUtm, registrar } from "@/components/links/pagina";

/* Imersão de janeiro (/pt/imersao): registro de interesse na turma.
 * O formulário é o mesmo da página de links; o lead entra no Vortex com a tag
 * "Imersão · AI Agent na indústria" e o Leandro é avisado no WhatsApp. */

const LOGO = "https://heqrvpoebkmliwnslxpi.supabase.co/storage/v1/object/public/brand-assets/workspaces/veridian/logo.png";
const PAGINA = "/pt/imersao";

const ITENS = [
  { t: "3 dias ao vivo", d: "7, 8 e 9 de janeiro, no Zoom." },
  { t: "Projeto real", d: "Um agente de IA aplicado na indústria, construído do início ao fim." },
  { t: "Com Leandro Maia", d: "Veriddan AI Studio." },
  { t: "Certificado", d: "Validado por instituição americana." },
];

export function PaginaImersao() {
  const [utm, setUtm] = useState<Record<string, string> | null>(null);
  const [aberto, setAberto] = useState(false);

  useEffect(() => {
    const u = lerUtm();
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setUtm(u);
    registrar("view", u, PAGINA);
  }, []);

  if (!utm) return <div className="min-h-[100svh] bg-studio" />;
  if (aberto) return <Formulario s={IMERSAO} utm={utm} onSair={() => { setAberto(false); window.scrollTo({ top: 0 }); }} />;

  const abrir = () => { registrar("clique:interesse", utm, PAGINA); setAberto(true); };

  return (
    <Moldura>
      <main className="mx-auto flex w-full max-w-md flex-1 flex-col px-5 pb-10 pt-10">
        <Em i={0} className="flex items-center justify-center gap-2.5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={LOGO} alt="Veriddan" className="h-8 w-8 rounded-lg bg-white object-contain p-1 ring-1 ring-line" />
          <span className="font-cormorant text-[20px] text-graphite">Veriddan</span>
          <span className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-green">AI Studio</span>
        </Em>

        <Em i={1}>
          <div className="relative mt-8 overflow-hidden rounded-[28px] bg-gradient-to-br from-[#0a3d2e] via-green-3 to-green px-6 pb-7 pt-6 text-white shadow-[0_34px_70px_-30px_rgba(11,74,55,.95)] ring-1 ring-gold/55">
            <span aria-hidden className="lk-brilho pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 bg-gradient-to-r from-transparent via-white/[.13] to-transparent" style={{ animationDelay: "1.2s" }} />
            <span aria-hidden className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(212,184,134,.25),transparent_65%)]" />
            <span className="relative flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.18em] text-gold-soft">
              <span className="lk-pulso h-1.5 w-1.5 rounded-full bg-gold-soft" />Imersão · 7, 8 e 9 de janeiro
            </span>
            <h1 className="relative mt-4 font-cormorant text-[38px] leading-[1.04] tracking-[-0.012em]">Projeto real de AI Agent na indústria</h1>
            <p className="relative mt-4 text-[16px] leading-[1.5] text-white/80">Comece o ano preparado para essa nova era.</p>
          </div>
        </Em>

        <ul className="mt-7 flex flex-col gap-3">
          {ITENS.map((it, i) => (
            <Em key={it.t} i={i + 2}>
              <li className="flex gap-4 rounded-2xl border border-line bg-white/80 px-5 py-4 backdrop-blur">
                <span className="mt-[7px] h-2 w-2 flex-none rounded-full bg-gold shadow-[0_0_0_4px_rgba(184,146,90,.16)]" />
                <span>
                  <span className="block text-[15.5px] font-medium text-graphite">{it.t}</span>
                  <span className="mt-0.5 block text-[14.5px] leading-[1.5] text-text">{it.d}</span>
                </span>
              </li>
            </Em>
          ))}
        </ul>

        <Em i={7}><p className="mt-6 text-center text-[13px] leading-[1.55] text-muted">Registro de interesse na turma. O Leandro fala com você pelo WhatsApp com os detalhes.</p></Em>
      </main>
      <div className="sticky bottom-0 mt-auto w-full px-5 pb-5 pt-6 [background:linear-gradient(to_top,var(--color-studio)_55%,transparent)]">
        <div className="mx-auto max-w-md">
          <button type="button" onClick={abrir} className={`${btn} flex items-center justify-center gap-3`}>
            Quero ser contatado no WhatsApp <span className="lk-seta"><Seta /></span>
          </button>
        </div>
      </div>
    </Moldura>
  );
}
