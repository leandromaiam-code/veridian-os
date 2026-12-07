"use client";

import { useEffect, useState } from "react";
import { ANO_2027, ANO_2027_EN } from "@/lib/links";
import { Formulario, lerUtm, registrar } from "@/components/links/pagina";

/* Página do post "2027": a pessoa escolhe entre aplicar agentes na empresa ou
 * se capacitar, deixa nome, WhatsApp e e-mail (lead no Vortex) e segue para
 * /pt/ia-integrada ou /pt/imersao. */
export function Pagina2027({ en = false }: { en?: boolean }) {
  const s = en ? ANO_2027_EN : ANO_2027;
  const [utm, setUtm] = useState<Record<string, string> | null>(null);
  useEffect(() => {
    const u = lerUtm();
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setUtm(u);
    registrar("view", u, s.pagina);
  }, [s]);
  if (!utm) return null;
  return <Formulario s={s} utm={utm} onSair={() => { window.location.href = en ? "/" : "/pt"; }} />;
}
