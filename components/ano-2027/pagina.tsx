"use client";

import { useEffect, useState } from "react";
import { ANO_2027 } from "@/lib/links";
import { Formulario, lerUtm, registrar } from "@/components/links/pagina";

/* Página do post "2027": a pessoa escolhe entre aplicar agentes na empresa ou
 * se capacitar, deixa nome, WhatsApp e e-mail (lead no Vortex) e segue para
 * /pt/ia-integrada ou /pt/imersao. */
export function Pagina2027() {
  const [utm, setUtm] = useState<Record<string, string> | null>(null);
  useEffect(() => {
    const u = lerUtm();
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setUtm(u);
    registrar("view", u, ANO_2027.pagina);
  }, []);
  if (!utm) return null;
  return <Formulario s={ANO_2027} utm={utm} onSair={() => { window.location.href = "/pt"; }} />;
}
