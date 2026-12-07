/* Rastreio dos e-mails da Veriddan: abertura (pixel) e clique (redirecionamento).
 * Grava em `vortex_page_events` (Growth Project "Veriddan AI Studio") com o lead
 * e o número do e-mail em `props`, para o Painel do Vortex. */

const limpa = (v: string | null, max: number) => (v || "").replace(/[^\w:.-]/g, "").slice(0, max);

export function dadosDoEmail(url: URL) {
  return {
    lead: limpa(url.searchParams.get("l"), 40),
    campanha: limpa(url.searchParams.get("c"), 40) || "email",
    email: limpa(url.searchParams.get("e"), 10),
  };
}

export async function registrarEmail(evento: "email:abertura" | "email:clique", d: ReturnType<typeof dadosDoEmail>, request: Request, pagina = "") {
  const url = process.env.LEADS_SUPABASE_URL;
  const key = process.env.LEADS_SUPABASE_SERVICE_KEY;
  if (!url || !key) return;
  try {
    await fetch(`${url}/rest/v1/vortex_page_events`, {
      method: "POST",
      headers: { apikey: key, Authorization: `Bearer ${key}`, "Content-Type": "application/json", Prefer: "return=minimal" },
      body: JSON.stringify({
        event: evento, page_path: pagina || null,
        utm_source: "email", utm_medium: "email", utm_campaign: `${d.campanha}-${d.email}`,
        props: { company: "veridian-ai-studio", lead_id: d.lead || null, email: d.email || null, campanha: d.campanha, ua: (request.headers.get("user-agent") || "").slice(0, 160) },
      }),
      signal: AbortSignal.timeout(3000),
    });
  } catch {}
}
